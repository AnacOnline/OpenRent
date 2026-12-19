import React from 'react';
import { Link } from 'react-router-dom';
import { useChatModal } from '../lib/chatModalContext.js';
import '../Styles/Features.css';

const FEATURES = [
  {
    icon: '🔑',
    tag: 'Bring your own key',
    tagClass: 'badge-lime',
    title: 'Use the keys you already pay for',
    desc: 'No new subscription, no reseller markup. Paste an API key from OpenAI, Anthropic, Google, Groq, Mistral or OpenRouter and keep your existing billing relationship.',
  },
  {
    icon: '↺',
    tag: 'Ephemeral by default',
    tagClass: 'badge-cyan',
    title: 'Conversations that forget you',
    desc: 'Messages live in React state inside the chat modal. Close the window, hit New chat or refresh the tab and the whole thread is gone — nothing is written to disk.',
  },
  {
    icon: '✦',
    tag: 'One modal',
    tagClass: 'badge-indigo',
    title: 'Many providers, one interface',
    desc: 'Switch between GPT-4o, Claude, Gemini, Llama and Mistral-family models without learning six different playgrounds. The modal adapts each request to the provider format.',
  },
  {
    icon: '⇄',
    tag: 'Direct requests',
    tagClass: 'badge-emerald',
    title: 'Browser to provider. No middleman.',
    desc: 'OpenRent AI is a static client. Chat requests travel straight from your browser to your provider over HTTPS — there is no OpenRent server sitting in the path.',
  },
  {
    icon: '{}',
    tag: 'Custom endpoints',
    tagClass: 'badge-cyan',
    title: 'Any OpenAI-compatible API',
    desc: 'Point the modal at Ollama, LM Studio, vLLM, LiteLLM, Together, Fireworks or your own gateway. Enter a base URL and model name and start chatting locally or remotely.',
  },
  {
    icon: '◈',
    tag: 'Coming soon',
    tagClass: 'badge-amber',
    title: 'Crypto Rental Pass',
    desc: 'No API key? Our upcoming pass will rent pooled access to frontier models and settle in crypto — with Hedera (HBAR) as a supported payment option. Preview only for now.',
  },
];

const PROMISES = [
  { label: 'Accounts to create', value: '0' },
  { label: 'Keys written to disk', value: '0' },
  { label: 'Prompts stored on a server', value: '0' },
  { label: 'Middlemen reading your chats', value: '0' },
];

export default function Features() {
  const { openChat } = useChatModal();

  return (
    <div className="features-page-root">
      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <span className="badge badge-lime">Why OpenRent AI</span>
          <h1>Built for answers, not accounts.</h1>
          <p>
            A deliberately small chat client with a big idea: renting AI capacity should not cost
            you your inbox, your privacy or your freedom to switch models.
          </p>
          <div className="btn-row">
            <button type="button" className="btn btn-lime" onClick={() => openChat()}>
              Launch ephemeral chat
            </button>
            <Link to="/models" className="btn btn-outline">
              Browse models
            </Link>
          </div>
        </div>
      </section>

      {/* Feature grid */}
      <section className="section features-grid-section">
        <div className="container">
          <div className="grid-3 features-card-grid">
            {FEATURES.map((feat) => (
              <article key={feat.title} className="card feature-card">
                <div className="feature-card-top">
                  <span className="feature-icon" aria-hidden="true">
                    {feat.icon}
                  </span>
                  <span className={`badge ${feat.tagClass}`}>{feat.tag}</span>
                </div>
                <h3>{feat.title}</h3>
                <p>{feat.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Callout */}
      <section className="section feature-callout-section">
        <div className="container">
          <div className="feature-callout-card">
            <div className="callout-copy">
              <span className="badge badge-dark-lime">The OpenRent promise</span>
              <h2>Nothing follows you out of the tab.</h2>
              <p>
                Most AI chat products keep your history to keep you locked in. We think a rental
                should end when you close the window. OpenRent AI is designed so the default is
                forgetting — for your keys, your prompts and your output.
              </p>
              <div className="callout-actions">
                <button type="button" className="btn btn-lime" onClick={() => openChat()}>
                  Open the chat modal
                </button>
                <Link to="/security" className="btn btn-dark-outline">
                  Read the security model
                </Link>
              </div>
            </div>

            <div className="callout-panel">
              {PROMISES.map((item) => (
                <div key={item.label} className="callout-stat">
                  <span className="callout-stat-value font-mono">{item.value}</span>
                  <span className="callout-stat-label">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
