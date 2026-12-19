import React from 'react';
import { Link } from 'react-router-dom';
import { useChatModal } from '../lib/chatModalContext.js';
import '../Styles/Security.css';

const PILLARS = [
  {
    icon: '🔑',
    title: 'Keys live in memory only',
    desc: 'Your API key is held in React state inside the chat modal and sent only to the provider you selected. It is never written to cookies, localStorage or sessionStorage — refresh or close the tab and it is gone.',
  },
  {
    icon: '↺',
    title: 'Conversations reset on close',
    desc: 'Messages exist only in the chat modal component’s state. Closing the window unmounts the component and wipes the thread; “New chat” clears it immediately. There is no OpenRent database that could store them.',
  },
  {
    icon: '⇄',
    title: 'No OpenRent backend',
    desc: 'OpenRent AI is a static site built with React and Vite. Chat requests travel directly from your browser to your provider over HTTPS — they never pass through an OpenRent server, so there is nothing for us to log or leak.',
  },
  {
    icon: '🛡',
    title: 'Straight to the provider',
    desc: 'Each request goes over TLS to the endpoint of the provider you chose — OpenAI, Anthropic, Google, Groq, Mistral, OpenRouter or a custom URL you enter. No proxies, no middleboxes, no hidden hops.',
  },
];

const LIMITS = [
  {
    kind: 'tip',
    text: 'Use restricted or spend-limited API keys — most providers let you cap usage per key. That limits the blast radius if a key is ever exposed.',
  },
  {
    kind: 'note',
    text: 'While you are chatting, your key is present in this tab’s memory. Avoid using shared or public computers for keys you care about.',
  },
  {
    kind: 'note',
    text: 'Requests go directly to your provider, so their logging, retention and usage policies apply to prompts you send them.',
  },
  {
    kind: 'check',
    text: 'OpenRent AI never asks you to connect a wallet, share a seed phrase or send crypto. The Crypto Rental Pass is an advertisement preview only.',
  },
  {
    kind: 'check',
    text: 'No analytics scripts, advertising pixels or third-party trackers are loaded on this site.',
  },
];

const NEVER = [
  { label: 'localStorage keys', value: '0' },
  { label: 'Cookies set by us', value: '0' },
  { label: 'Analytics scripts', value: '0' },
  { label: 'Wallet prompts', value: '0' },
];

export default function Security() {
  const { openChat } = useChatModal();

  return (
    <div className="security-page-root">
      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <span className="badge badge-lime">Security &amp; privacy</span>
          <h1>Your key. Your browser. Your business.</h1>
          <p>
            OpenRent AI is a static chat client, so there is very little that could go wrong. Here
            is exactly what stays on your device — and where the honest limits are.
          </p>
        </div>
      </section>

      {/* Pillars */}
      <section className="section security-pillars-section">
        <div className="container">
          <div className="grid-2 security-grid">
            {PILLARS.map((pillar) => (
              <article key={pillar.title} className="card security-pillar">
                <span className="security-icon" aria-hidden="true">
                  {pillar.icon}
                </span>
                <div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Limits */}
      <section className="section security-limits-section">
        <div className="container">
          <div className="security-limits-card">
            <div className="limits-copy">
              <span className="badge badge-amber">Good to know</span>
              <h2>What a browser-only client can — and cannot — protect.</h2>
              <p>
                Being static is a security feature, not magic. We would rather spell out the
                boundary than hide it in a footnote.
              </p>
              <div className="limits-actions">
                <button type="button" className="btn btn-lime" onClick={() => openChat()}>
                  Launch ephemeral chat
                </button>
                <Link to="/privacy" className="btn btn-dark-outline">
                  Privacy policy
                </Link>
              </div>
            </div>

            <ul className="limits-list">
              {LIMITS.map((item) => (
                <li key={item.text} className={`limit-item is-${item.kind}`}>
                  <span className="limit-mark" aria-hidden="true">
                    {item.kind === 'note' ? '!' : '✓'}
                  </span>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Never */}
      <section className="section security-never-section">
        <div className="container">
          <div className="section-header">
            <span className="badge badge-outline">By the numbers</span>
            <h2>What this site never collects</h2>
            <p>No trackers, no wallet prompts, no stored history — by construction.</p>
          </div>

          <div className="never-grid">
            {NEVER.map((item) => (
              <div key={item.label} className="card never-item">
                <span className="never-value font-mono">{item.value}</span>
                <span className="never-label">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
