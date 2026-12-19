import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { PROVIDERS, DEFAULT_PROVIDER_ID, getProvider } from '../config/aiProviders.js';
import { sendChatMessage } from '../lib/aiClient.js';
import { ChatModalContext } from '../lib/chatModalContext.js';
import '../Styles/ChatModal.css';

/**
 * Holds the chat modal open state and the in-memory provider session.
 * Nothing is persisted: no localStorage, no cookies, no backend.
 * The API key lives in React state only and is gone on refresh.
 * The conversation lives inside <ChatModal>, which unmounts on close — so
 * every conversation resets when the modal is closed.
 */
export function ChatModalProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [session, setSession] = useState(null); // { providerId, apiKey, model, baseUrl }
  const [prefill, setPrefill] = useState(null); // { providerId, model }

  const openChat = useCallback((options = {}) => {
    const isDiscoveryLink = Boolean(options.providerId);
    if (isDiscoveryLink) {
      // Links from the model catalog / popular models want that provider + model.
      // Keys are provider-specific, so switching provider drops the old session;
      // switching model at the same provider keeps the in-memory key.
      setSession((prev) => {
        if (!prev) return prev;
        if (prev.providerId !== options.providerId) return null;
        return options.model && options.model !== prev.model
          ? { ...prev, model: options.model }
          : prev;
      });
    }
    setPrefill({
      providerId: options.providerId || null,
      model: options.model || null,
    });
    setIsOpen(true);
  }, []);

  const closeChat = useCallback(() => {
    setIsOpen(false);
    setPrefill(null);
  }, []);

  const value = useMemo(() => ({ isOpen, openChat, closeChat }), [isOpen, openChat, closeChat]);

  return (
    <ChatModalContext.Provider value={value}>
      {children}
      {isOpen &&
        createPortal(
          <ChatModal
            session={session}
            onSessionChange={setSession}
            prefill={prefill}
            onClose={closeChat}
          />,
          document.body,
        )}
    </ChatModalContext.Provider>
  );
}

const SUGGESTIONS = [
  'Explain how large language models work in simple terms',
  'Write a clean React hook that debounces a value',
  'Draft a friendly cold email to a potential design client',
  'Compare REST and GraphQL with a short example',
];

function ChatModal({ session, onSessionChange, prefill, onClose }) {
  // 'setup' asks for an API key, 'chat' is the conversation view.
  const [view, setView] = useState(session ? 'chat' : 'setup');

  // --- Setup form state (initialised from the in-memory session or a prefilled provider) ---
  const prefillProvider = (() => {
    const candidate = getProvider(prefill?.providerId);
    return candidate && !candidate.comingSoon ? candidate : null;
  })();
  const initialProvider =
    getProvider(session?.providerId) ||
    prefillProvider ||
    getProvider(DEFAULT_PROVIDER_ID) ||
    PROVIDERS[0];

  const [providerId, setProviderId] = useState(initialProvider.id);
  const [apiKey, setApiKey] = useState(session?.apiKey || '');
  const [model, setModel] = useState(
    session?.model || (prefillProvider && prefill?.model) || initialProvider.defaultModel || '',
  );
  const [baseUrl, setBaseUrl] = useState(session?.baseUrl || '');
  const [showKey, setShowKey] = useState(false);
  const [formError, setFormError] = useState('');

  // --- Conversation state (dies with this component when the modal closes) ---
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [chatError, setChatError] = useState('');

  const keyInputRef = useRef(null);
  const textareaRef = useRef(null);
  const messagesBoxRef = useRef(null);
  const abortRef = useRef(null);

  const provider = getProvider(providerId) || PROVIDERS[0];

  // Escape closes the modal.
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  // Lock page scroll while the modal is open.
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  // Abort any in-flight request when the modal unmounts.
  useEffect(() => {
    return () => abortRef.current?.abort();
  }, []);

  // Focus the right control when switching views.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (view === 'chat') {
        textareaRef.current?.focus();
      } else if (!apiKey) {
        keyInputRef.current?.focus();
      }
    }, 60);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [view]);

  // Keep the newest message in view.
  useEffect(() => {
    const box = messagesBoxRef.current;
    if (box) box.scrollTop = box.scrollHeight;
  }, [messages, isSending]);

  const handleSelectProvider = (next) => {
    if (next.comingSoon || next.id === providerId) return;
    setProviderId(next.id);
    setApiKey('');
    setModel(next.defaultModel || '');
    setBaseUrl('');
    setShowKey(false);
    setFormError('');
  };

  const handleStartChat = (e) => {
    e.preventDefault();
    const trimmedKey = apiKey.trim();
    const trimmedModel = model.trim();
    const trimmedBase = baseUrl.trim();

    if (!trimmedKey && !provider.requiresBaseUrl) {
      setFormError('Please paste your API key to continue.');
      return;
    }
    if (!trimmedModel) {
      setFormError('Please enter a model name.');
      return;
    }
    if (provider.requiresBaseUrl && !/^https?:\/\/.+/i.test(trimmedBase)) {
      setFormError('Enter a valid base URL starting with http:// or https:// (e.g. https://api.example.com/v1).');
      return;
    }

    onSessionChange({
      providerId,
      apiKey: trimmedKey,
      model: trimmedModel,
      baseUrl: provider.requiresBaseUrl ? trimmedBase : '',
    });

    // A fresh conversation starts every time settings are confirmed.
    setMessages([]);
    setChatError('');
    setInput('');
    setFormError('');
    setView('chat');
  };

  const handleForgetKey = () => {
    onSessionChange(null);
    setApiKey('');
    setShowKey(false);
    setMessages([]);
    setChatError('');
    setView('setup');
  };

  const handleNewChat = () => {
    abortRef.current?.abort();
    setIsSending(false);
    setMessages([]);
    setChatError('');
    setInput('');
    textareaRef.current?.focus();
  };

  const handleSend = async (textOverride) => {
    const activeSession = session;
    if (!activeSession || isSending) return;

    const text = (textOverride ?? input).trim();
    if (!text) return;

    const userMessage = { role: 'user', content: text };
    const nextMessages = [...messages, userMessage];

    setMessages(nextMessages);
    setInput('');
    setChatError('');
    setIsSending(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const activeProvider = getProvider(activeSession.providerId);
      const reply = await sendChatMessage({
        provider: activeProvider,
        apiKey: activeSession.apiKey,
        model: activeSession.model,
        baseUrl: activeSession.baseUrl,
        messages: nextMessages,
        signal: controller.signal,
      });
      if (!controller.signal.aborted) {
        setMessages((prev) => [...prev, { role: 'assistant', content: reply }]);
        setIsSending(false);
        textareaRef.current?.focus();
      }
    } catch (err) {
      if (err?.name === 'AbortError' || controller.signal.aborted) return;
      setChatError(err?.message || 'Something went wrong while contacting the model. Please try again.');
      setIsSending(false);
      textareaRef.current?.focus();
    } finally {
      if (abortRef.current === controller) abortRef.current = null;
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleBackdrop = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  const activeSessionProvider = session ? getProvider(session.providerId) : null;

  return (
    <div className="chat-overlay" onMouseDown={handleBackdrop}>
      <div className="chat-modal" role="dialog" aria-modal="true" aria-label="OpenRent AI chat">
        {/* Header */}
        <header className="chat-header">
          <div className="chat-brand">
            <span className="chat-brand-mark" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
                <path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z" />
              </svg>
            </span>
            <span className="chat-brand-text">
              OpenRent <strong>AI</strong>
            </span>
            <span className="chat-ephemeral-badge">
              <span className="chat-ephemeral-dot" />
              Ephemeral chat
            </span>
          </div>

          <div className="chat-header-actions">
            {view === 'chat' && session && (
              <>
                <button type="button" className="chat-header-btn" onClick={handleNewChat}>
                  + New chat
                </button>
                <button
                  type="button"
                  className="chat-header-btn"
                  onClick={() => {
                    setView('setup');
                    setFormError('');
                  }}
                >
                  Key settings
                </button>
              </>
            )}
            <button type="button" className="chat-close-btn" onClick={onClose} aria-label="Close chat">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <line x1="6" y1="6" x2="18" y2="18" />
                <line x1="18" y1="6" x2="6" y2="18" />
              </svg>
            </button>
          </div>
        </header>

        {view === 'setup' ? (
          /* ============================ SETUP VIEW ============================ */
          <div className="chat-setup">
            <div className="chat-setup-intro">
              <span className="badge badge-lime">Bring your own key</span>
              <h2>Chat with frontier models in seconds.</h2>
              <p>
                Pick a provider, paste your API key and start talking. Nothing is stored — your key
                lives in this tab&apos;s memory only and disappears when you refresh.
              </p>
            </div>

            <div className="provider-grid" role="group" aria-label="Choose an AI provider">
              {PROVIDERS.map((p) => {
                const isActive = p.id === providerId;
                const isDisabled = !!p.comingSoon;
                return (
                  <button
                    key={p.id}
                    type="button"
                    className={`provider-card ${isActive ? 'active' : ''} ${isDisabled ? 'is-disabled' : ''}`}
                    onClick={() => handleSelectProvider(p)}
                    disabled={isDisabled}
                    aria-pressed={isActive}
                  >
                    <span
                      className="provider-mark"
                      style={{ backgroundColor: p.accent, color: p.textOnAccent }}
                      aria-hidden="true"
                    >
                      {p.mark}
                    </span>
                    <span className="provider-meta">
                      <span className="provider-name">{p.name}</span>
                      <span className="provider-tagline">{p.tagline}</span>
                    </span>
                    {isDisabled && <span className="provider-soon">Soon</span>}
                    {isActive && !isDisabled && (
                      <span className="provider-check" aria-hidden="true">
                        ✓
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <form className="chat-setup-form" onSubmit={handleStartChat} noValidate>
              <div className="chat-field">
                <div className="chat-field-label-row">
                  <label htmlFor="chat-api-key" className="chat-field-label">
                    {provider.requiresBaseUrl
                      ? 'API key (optional for local endpoints)'
                      : `${provider.name} API key`}
                  </label>
                  {provider.docsUrl && (
                    <a
                      href={provider.docsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="chat-field-link"
                    >
                      Get a key ↗
                    </a>
                  )}
                </div>
                <div className="chat-key-input-wrap">
                  <input
                    id="chat-api-key"
                    ref={keyInputRef}
                    type={showKey ? 'text' : 'password'}
                    className="chat-field-input"
                    placeholder={provider.keyPlaceholder || 'Paste your API key'}
                    value={apiKey}
                    onChange={(e) => {
                      setApiKey(e.target.value);
                      if (formError) setFormError('');
                    }}
                    autoComplete="off"
                    spellCheck="false"
                  />
                  <button
                    type="button"
                    className="chat-key-toggle"
                    onClick={() => setShowKey((v) => !v)}
                    aria-label={showKey ? 'Hide API key' : 'Show API key'}
                  >
                    {showKey ? 'Hide' : 'Show'}
                  </button>
                </div>
              </div>

              <div className="chat-field-row">
                <div className="chat-field">
                  <label htmlFor="chat-model" className="chat-field-label">
                    Model
                  </label>
                  <input
                    id="chat-model"
                    type="text"
                    className="chat-field-input"
                    placeholder={provider.requiresBaseUrl ? 'e.g. llama3.1:8b' : 'Model ID'}
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                    list="chat-model-suggestions"
                    autoComplete="off"
                    spellCheck="false"
                  />
                  <datalist id="chat-model-suggestions">
                    {provider.models.map((m) => (
                      <option key={m} value={m} />
                    ))}
                  </datalist>
                </div>

                {provider.requiresBaseUrl && (
                  <div className="chat-field">
                    <label htmlFor="chat-base-url" className="chat-field-label">
                      Base URL
                    </label>
                    <input
                      id="chat-base-url"
                      type="url"
                      className="chat-field-input"
                      placeholder="https://api.example.com/v1"
                      value={baseUrl}
                      onChange={(e) => setBaseUrl(e.target.value)}
                      autoComplete="off"
                      spellCheck="false"
                    />
                  </div>
                )}
              </div>

              {provider.requiresBaseUrl && (
                <p className="chat-field-hint">
                  Works with any OpenAI-compatible endpoint exposing <code>/chat/completions</code>{' '}
                  (Ollama, LM Studio, vLLM, LiteLLM, Together, Fireworks…).
                </p>
              )}

              {formError && (
                <div className="chat-form-error" role="alert">
                  {formError}
                </div>
              )}

              <div className="chat-setup-actions">
                <button type="submit" className="btn btn-lime chat-start-btn">
                  Start chatting
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </button>
                {session && (
                  <button type="button" className="chat-forget-btn" onClick={handleForgetKey}>
                    Forget saved key
                  </button>
                )}
              </div>
            </form>

            <div className="chat-privacy-note">
              <span aria-hidden="true">🔒</span>
              <span>
                <strong>Private by design.</strong> Requests go straight from your browser to the
                provider. OpenRent never sees your key or messages, and nothing is saved. Our own
                hosted provider is coming soon.
              </span>
            </div>
          </div>
        ) : (
          /* ============================ CHAT VIEW ============================ */
          <div className="chat-body">
            <div className="chat-context-bar">
              {activeSessionProvider && (
                <span className="chat-context-provider">
                  <span
                    className="chat-context-mark"
                    style={{
                      backgroundColor: activeSessionProvider.accent,
                      color: activeSessionProvider.textOnAccent,
                    }}
                    aria-hidden="true"
                  >
                    {activeSessionProvider.mark}
                  </span>
                  {activeSessionProvider.name}
                </span>
              )}
              <span className="chat-context-model">{session?.model}</span>
              <span className="chat-context-note">Resets when closed</span>
            </div>

            <div className="chat-messages" ref={messagesBoxRef} aria-live="polite">
              {messages.length === 0 && !isSending ? (
                <div className="chat-empty">
                  <div className="chat-empty-mark" aria-hidden="true">
                    ✦
                  </div>
                  <h3>What should we explore?</h3>
                  <p>
                    You&apos;re chatting with <strong>{activeSessionProvider?.name}</strong> ·{' '}
                    <span className="chat-empty-model">{session?.model}</span>. Messages stay in
                    this window and vanish when you close it.
                  </p>
                  <div className="chat-suggestions">
                    {SUGGESTIONS.map((s) => (
                      <button
                        key={s}
                        type="button"
                        className="chat-suggestion"
                        onClick={() => handleSend(s)}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="chat-thread">
                  {messages.map((m, i) => (
                    <div key={i} className={`chat-msg chat-msg-${m.role}`}>
                      <span className="chat-msg-avatar" aria-hidden="true">
                        {m.role === 'user' ? 'You' : '✦'}
                      </span>
                      <div className="chat-msg-bubble">
                        <p>{m.content}</p>
                      </div>
                    </div>
                  ))}
                  {isSending && (
                    <div className="chat-msg chat-msg-assistant">
                      <span className="chat-msg-avatar" aria-hidden="true">
                        ✦
                      </span>
                      <div className="chat-msg-bubble chat-typing" aria-label="Model is thinking">
                        <span />
                        <span />
                        <span />
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {chatError && (
              <div className="chat-error" role="alert">
                <span>{chatError}</span>
                <button
                  type="button"
                  onClick={() => setChatError('')}
                  aria-label="Dismiss error"
                >
                  ×
                </button>
              </div>
            )}

            <form
              className="chat-composer"
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
            >
              <textarea
                ref={textareaRef}
                className="chat-input"
                rows={1}
                placeholder={`Message ${activeSessionProvider?.name || 'model'}…`}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={isSending}
                aria-label="Message"
              />
              <button
                type="submit"
                className="btn btn-lime chat-send-btn"
                disabled={isSending || !input.trim()}
              >
                Send
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 19V5M5 12l7-7 7 7" />
                </svg>
              </button>
            </form>
            <p className="chat-reset-note">
              Conversations reset when this window closes · Enter to send, Shift+Enter for a new line
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
