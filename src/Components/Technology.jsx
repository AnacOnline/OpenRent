import React from 'react';
import { Link } from 'react-router-dom';
import { useChatModal } from '../lib/chatModalContext.js';
import '../Styles/Technology.css';

const FLOW_STEPS = [
  {
    num: '01',
    title: 'Key stays in memory',
    desc: 'Your API key, provider and model choice are kept in React state inside the chat modal. No cookie, no localStorage, no sessionStorage.',
    file: 'src/Components/ChatModal.jsx',
  },
  {
    num: '02',
    title: 'Adapter shapes the request',
    desc: 'The AI client turns your conversation into the right format for the chosen provider — OpenAI-compatible, Anthropic Messages or Gemini generateContent.',
    file: 'src/lib/aiClient.js',
  },
  {
    num: '03',
    title: 'Browser calls provider directly',
    desc: 'Your browser sends an HTTPS request straight to the provider. The reply is rendered in the thread and held only until the modal closes.',
    file: 'src/config/aiProviders.js',
  },
];

const PILLARS = [
  {
    title: 'Provider registry',
    tag: 'Extensible by design',
    tagClass: 'badge-emerald',
    desc: 'Every provider is a plain object: id, API dialect, base URL, default model, suggested models and an accent mark. Adding one is a single edit.',
    points: [
      'apiStyle drives the request adapter (openai, anthropic, gemini)',
      'Custom endpoint preset covers any OpenAI-compatible API',
      'A slot for the future OpenRent hosted provider is already reserved',
      'Model lists are suggestions — any model ID can be typed in',
    ],
  },
  {
    title: 'Ephemeral state lifecycle',
    tag: 'Nothing persisted',
    tagClass: 'badge-cyan',
    desc: 'Conversation state lives inside the modal component. When the modal closes or unmounts, the component tree — and every message in it — is discarded.',
    points: [
      'Closing the modal unmounts the thread and wipes messages',
      '“New chat” clears the thread while keeping your session',
      'In-flight requests are aborted with AbortController',
      'No backend database or logging pipeline exists to store chats',
    ],
  },
  {
    title: 'Three API dialects, one UI',
    tag: 'Protocol adapters',
    tagClass: 'badge-indigo',
    desc: 'Different providers speak different HTTP dialects. The client hides those differences behind a single sendChatMessage() call.',
    points: [
      'OpenAI-compatible: POST /chat/completions with Bearer auth',
      'Anthropic: POST /v1/messages with x-api-key + browser header',
      'Gemini: generateContent with alternating user / model turns',
      'Friendly error messages for 401, 403, 404, 429 and network blocks',
    ],
  },
  {
    title: 'Static delivery',
    tag: 'Zero server surface',
    tagClass: 'badge-lime',
    desc: 'OpenRent AI is a Vite + React single-page app served as static files. There is no OpenRent API, no auth service and no secret to leak.',
    points: [
      'Hosted as static files — no server runtime to patch',
      'Provider requests are made from the browser on your behalf',
      'The crypto rental pass is advertised ahead of any payment code',
      'Extra providers plug into the same registry later',
    ],
  },
];

const CODE_SNIPPET = `// src/lib/aiClient.js — runs in your browser, not on our servers
const response = await fetch(\`\${baseUrl}/chat/completions\`, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    Authorization: \`Bearer \${apiKey}\`,
  },
  body: JSON.stringify({ model, messages }),
  signal, // aborted if the modal closes mid-request
});

const data = await response.json();
const reply = data.choices[0].message.content;

// The conversation lives in ChatModal state only.
// Close the modal → component unmounts → messages are gone.`;

export default function Technology() {
  const { openChat } = useChatModal();

  return (
    <div className="tech-page-root">
      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <span className="badge badge-lime">Under the hood</span>
          <h1>A thin client with nothing to leak.</h1>
          <p>
            OpenRent AI is a static React app that connects your browser straight to the AI
            provider you choose. Here is exactly how a message travels.
          </p>
        </div>
      </section>

      {/* Request flow */}
      <section className="section flow-section">
        <div className="container">
          <div className="flow-grid">
            {FLOW_STEPS.map((step) => (
              <article key={step.num} className="card flow-step">
                <span className="flow-num font-mono">{step.num}</span>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
                <code className="flow-file">{step.file}</code>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="section pillars-section">
        <div className="container">
          <div className="section-header">
            <span className="badge badge-outline">Architecture</span>
            <h2>Four moving parts. No backend.</h2>
            <p>
              Everything that makes OpenRent AI work fits in a handful of readable modules — which
              also means there is very little that can go wrong.
            </p>
          </div>

          <div className="grid-2 tech-pillars-grid">
            {PILLARS.map((pillar) => (
              <article key={pillar.title} className="card tech-pillar">
                <div className="pillar-head">
                  <h3>{pillar.title}</h3>
                  <span className={`badge ${pillar.tagClass}`}>{pillar.tag}</span>
                </div>
                <p className="pillar-desc">{pillar.desc}</p>
                <ul className="pillar-points">
                  {pillar.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Code */}
      <section className="section code-section">
        <div className="container">
          <div className="code-card">
            <div className="code-bar">
              <div className="code-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span className="code-title font-mono">src/lib/aiClient.js</span>
              <span className="badge badge-lime code-lang">Browser-side</span>
            </div>
            <pre className="code-block font-mono">
              <code>{CODE_SNIPPET}</code>
            </pre>
          </div>
          <p className="code-caption">
            The only network call OpenRent AI makes on your behalf is the one you trigger from the
            chat composer. See <Link to="/security">Security &amp; privacy</Link> for the limits of
            a browser-only client.
          </p>
          <div className="btn-row">
            <button type="button" className="btn btn-lime" onClick={() => openChat()}>
              See it in action
            </button>
            <Link to="/models" className="btn btn-outline">
              Browse supported models
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
