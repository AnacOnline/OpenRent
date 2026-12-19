// Minimal browser-side AI client. Requests go straight from the user's browser
// to the selected provider using the user's own API key (no OpenRent backend).

const JSON_HEADERS = { 'Content-Type': 'application/json' };

export class AIRequestError extends Error {
  constructor(message, status = 0) {
    super(message);
    this.name = 'AIRequestError';
    this.status = status;
  }
}

function joinUrl(base, path) {
  return `${String(base || '').replace(/\/+$/, '')}/${String(path || '').replace(/^\/+/, '')}`;
}

function extractErrorMessage(data, fallback) {
  if (!data) return fallback;
  if (typeof data === 'string') return data.slice(0, 300) || fallback;
  if (typeof data.error === 'string') return data.error;
  if (Array.isArray(data.error)) {
    const joined = data.error.map((e) => e?.message || e).filter(Boolean).join(' ');
    if (joined) return joined;
  }
  const candidates = [data.error?.message, data.message, data.detail];
  const found = candidates.find((c) => typeof c === 'string' && c.trim());
  return found || fallback;
}

async function requestJSON(url, options) {
  let response;
  try {
    response = await fetch(url, options);
  } catch (err) {
    if (err?.name === 'AbortError') throw err;
    throw new AIRequestError(
      'Network error: the request was blocked or the provider is unreachable. Check your connection, API key, model name and CORS settings.',
      0,
    );
  }

  const raw = await response.text();
  let data = null;
  if (raw) {
    try {
      data = JSON.parse(raw);
    } catch {
      data = raw;
    }
  }

  if (!response.ok) {
    const detail = extractErrorMessage(data, response.statusText || 'Request failed');
    let friendly = `Provider error (${response.status}): ${detail}`;
    if (response.status === 401 || response.status === 403) {
      friendly = `Invalid API key or access denied (${response.status}). ${detail}`;
    } else if (response.status === 404) {
      friendly = `Model or endpoint not found (404). Check the model name and base URL. ${detail}`;
    } else if (response.status === 429) {
      friendly = `Rate limit or quota reached (429). ${detail}`;
    }
    throw new AIRequestError(friendly, response.status);
  }

  return data;
}

function normalizeMessages(messages) {
  return (messages || [])
    .filter((m) => (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
    .map((m) => ({ role: m.role, content: m.content }));
}

async function callOpenAICompatible({ baseUrl, apiKey, model, messages, extraHeaders = {}, signal }) {
  const url = joinUrl(baseUrl, 'chat/completions');
  const data = await requestJSON(url, {
    method: 'POST',
    headers: {
      ...JSON_HEADERS,
      ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {}),
      ...extraHeaders,
    },
    body: JSON.stringify({ model, messages }),
    signal,
  });

  const content = data?.choices?.[0]?.message?.content;
  const text = Array.isArray(content)
    ? content.map((part) => part?.text || '').join('')
    : content;

  if (!text || !String(text).trim()) {
    throw new AIRequestError('The model returned an empty response. Try again or pick another model.', 0);
  }
  return String(text).trim();
}

async function callAnthropic({ apiKey, model, messages, signal }) {
  const data = await requestJSON('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      ...JSON_HEADERS,
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({ model, max_tokens: 1024, messages }),
    signal,
  });

  const text = (data?.content || [])
    .filter((block) => block?.type === 'text')
    .map((block) => block.text)
    .join('\n')
    .trim();

  if (!text) {
    throw new AIRequestError('The model returned an empty response. Try again or pick another model.', 0);
  }
  return text;
}

async function callGemini({ apiKey, model, messages, signal }) {
  // Gemini expects alternating user/model turns — merge consecutive same-role messages.
  const contents = [];
  for (const msg of messages) {
    const role = msg.role === 'assistant' ? 'model' : 'user';
    const last = contents[contents.length - 1];
    if (last && last.role === role) {
      last.parts[0].text += `\n\n${msg.content}`;
    } else {
      contents.push({ role, parts: [{ text: msg.content }] });
    }
  }

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const data = await requestJSON(url, {
    method: 'POST',
    headers: JSON_HEADERS,
    body: JSON.stringify({ contents }),
    signal,
  });

  const parts = data?.candidates?.[0]?.content?.parts || [];
  const text = parts.map((part) => part?.text || '').join('').trim();
  if (!text) {
    const blockReason = data?.promptFeedback?.blockReason;
    throw new AIRequestError(
      blockReason
        ? `The model declined to answer (${blockReason}). Try rephrasing your message.`
        : 'The model returned an empty response. Try again or pick another model.',
      0,
    );
  }
  return text;
}

/**
 * Send a chat completion request directly to the selected provider.
 * @param {object} params
 * @param {object} params.provider  Provider preset from config/aiProviders.js
 * @param {string} params.apiKey    User's API key (kept in memory only)
 * @param {string} params.model     Model ID
 * @param {string} [params.baseUrl] Base URL override (required for custom endpoints)
 * @param {Array<{role: 'user'|'assistant', content: string}>} params.messages
 * @param {AbortSignal} [params.signal]
 * @returns {Promise<string>} Assistant reply text
 */
export async function sendChatMessage({ provider, apiKey, model, baseUrl, messages, signal }) {
  if (!provider) throw new AIRequestError('Unknown provider.', 0);
  if (provider.comingSoon) {
    throw new AIRequestError(`${provider.name} is coming soon. Pick another provider for now.`, 0);
  }
  const cleanMessages = normalizeMessages(messages);
  if (!cleanMessages.length) throw new AIRequestError('Write a message first.', 0);
  const key = typeof apiKey === 'string' ? apiKey.trim() : '';
  if (!key && !provider.requiresBaseUrl) throw new AIRequestError('Missing API key.', 0);
  if (!model || !model.trim()) throw new AIRequestError('Missing model name.', 0);

  const modelId = model.trim();

  switch (provider.apiStyle) {
    case 'anthropic':
      return callAnthropic({ apiKey: key, model: modelId, messages: cleanMessages, signal });

    case 'gemini':
      return callGemini({ apiKey: key, model: modelId, messages: cleanMessages, signal });

    case 'openai': {
      const resolvedBase = (baseUrl || provider.baseUrl || '').trim();
      if (!resolvedBase) {
        throw new AIRequestError('This provider needs a base URL (for example https://api.example.com/v1).', 0);
      }
      const extraHeaders =
        provider.id === 'openrouter'
          ? { 'HTTP-Referer': window.location.origin, 'X-Title': 'OpenRent AI' }
          : {};
      return callOpenAICompatible({
        baseUrl: resolvedBase,
        apiKey: key,
        model: modelId,
        messages: cleanMessages,
        extraHeaders,
        signal,
      });
    }

    default:
      throw new AIRequestError('This provider is not supported yet.', 0);
  }
}
