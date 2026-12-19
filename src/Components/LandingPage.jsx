import React from 'react';
import { Link } from 'react-router-dom';
import { useChatModal } from '../lib/chatModalContext.js';
import { getProvider } from '../config/aiProviders.js';
import '../Styles/LandingPage.css';

const POPULAR_MODELS = [
  {
    providerId: 'openai',
    model: 'gpt-4o-mini',
    name: 'GPT-4o mini',
    desc: 'Fast, affordable and great at everyday reasoning, writing and code.',
    tag: 'Best all-rounder',
  },
  {
    providerId: 'anthropic',
    model: 'claude-3-5-sonnet-latest',
    name: 'Claude 3.5 Sonnet',
    desc: 'Thoughtful long-form writing, careful analysis and clean code.',
    tag: 'Best for writing',
  },
  {
    providerId: 'google',
    model: 'gemini-2.0-flash',
    name: 'Gemini 2.0 Flash',
    desc: 'Low-latency multimodal answers with a huge context window.',
    tag: 'Fastest multimodal',
  },
  {
    providerId: 'groq',
    model: 'llama-3.3-70b-versatile',
    name: 'Llama 3.3 70B',
    desc: 'Open-weight power served at ultra-low latency on Groq.',
    tag: 'Best open model',
  },
];

const HOW_STEPS = [
  {
    num: '01',
    title: 'Add your API key',
    desc: 'Pick a provider and paste your key. It lives in this tab\u2019s memory only — never saved, never sent to us.',
  },
  {
    num: '02',
    title: 'Chat in the modal',
    desc: 'Ask anything. Requests go straight from your browser to the model provider, with the conversation kept in the window.',
  },
  {
    num: '03',
    title: 'Close. Everything resets.',
    desc: 'Messages are wiped the moment you close the modal or start a new chat. No history, no accounts, no trace.',
  },
];

const HIGHLIGHTS = [
  'Bring your own API key — OpenAI, Anthropic, Gemini, Groq, Mistral, OpenRouter or any compatible endpoint',
  'Direct browser-to-provider requests: no OpenRent server sits in the middle',
  'No accounts, no cookies, no localStorage for keys or conversations',
  'OpenRent\u2019s own hosted provider is on the roadmap — the modal is built for it',
];

export default function LandingPage() {
  const { openChat } = useChatModal();

  return (
    <div className="landing-root">
      {/* ============================ HERO ============================ */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="badge badge-lime hero-badge">
              <span className="badge-dot" aria-hidden="true" />
              Rent frontier AI models · bring your own key
            </span>

            <h1 className="hero-title">
              Rent frontier <span className="marker">AI models.</span>
              <br />
              Chat in seconds.
            </h1>

            <p className="hero-subtitle">
              OpenRent AI gives you one clean chat modal for GPT-4o, Claude, Gemini, Llama and
              more. Add your own API key, talk to any model, and walk away — conversations reset
              every time you close the window.
            </p>

            <div className="hero-actions">
              <button type="button" className="btn btn-primary btn-lg" onClick={() => openChat()}>
                Launch ephemeral chat
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
              <Link to="/models" className="btn btn-outline btn-lg">
                Browse models
              </Link>
            </div>

            <ul className="hero-trust">
              <li>No sign-up</li>
              <li>Keys stay in memory</li>
              <li>Chats reset on close</li>
            </ul>
          </div>

          {/* Hero chat mock */}
          <div className="hero-visual" aria-hidden="true">
            <div className="hero-blob" />
            <div className="mock-window">
              <div className="mock-topbar">
                <div className="mock-dots">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="mock-title">openrent.ai / ephemeral chat</span>
                <span className="mock-live">
                  <span className="mock-live-dot" />
                  live
                </span>
              </div>

              <div className="mock-provider-row">
                <span className="mock-model-chip is-active">✳ GPT-4o mini</span>
                <span className="mock-model-chip">A Claude</span>
                <span className="mock-model-chip">G Gemini</span>
                <span className="mock-model-chip">⚡ Llama</span>
              </div>

              <div className="mock-thread">
                <div className="mock-msg mock-msg-user">
                  <span className="mock-avatar">You</span>
                  <p>Explain vector databases like I&apos;m five.</p>
                </div>
                <div className="mock-msg mock-msg-ai">
                  <span className="mock-avatar mock-avatar-ai">✦</span>
                  <p>
                    Imagine a giant library where books are shelved by <em>meaning</em> instead of
                    title — ask a question and the librarian hands you the closest matches.
                  </p>
                </div>
                <div className="mock-msg mock-msg-user">
                  <span className="mock-avatar">You</span>
                  <p>Now compare that to a normal database.</p>
                </div>
              </div>

              <div className="mock-composer">
                <span className="mock-placeholder">Message GPT-4o mini…</span>
                <span className="mock-send">↑</span>
              </div>
            </div>

            <div className="mock-float mock-float-key">
              <span className="mock-float-icon">🔑</span>
              <span>
                <strong>API key</strong>
                <small>in-memory only</small>
              </span>
            </div>
            <div className="mock-float mock-float-reset">
              <span className="mock-float-icon">↺</span>
              <span>
                <strong>Chats reset</strong>
                <small>on close</small>
              </span>
            </div>
          </div>
        </div>

        {/* Stats strip */}
        <div className="container">
          <div className="hero-stats">
            <div className="hero-stat">
              <span className="hero-stat-value">7+</span>
              <span className="hero-stat-label">Providers in one modal</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-value">0</span>
              <span className="hero-stat-label">Accounts or sign-ups</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-value">0</span>
              <span className="hero-stat-label">Messages ever stored</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-value">HBAR</span>
              <span className="hero-stat-label">Crypto rental pass · coming soon</span>
            </div>
          </div>
        </div>
      </section>

      {/* ============================ HOW IT WORKS ============================ */}
      <section className="section how-section">
        <div className="container">
          <div className="section-header">
            <span className="badge badge-outline">How it works</span>
            <h2>Three steps. Zero footprint.</h2>
            <p>
              No onboarding funnel, no billing wall, no saved history. Just your key, a model and a
              clean conversation.
            </p>
          </div>

          <div className="grid-3 how-grid">
            {HOW_STEPS.map((step) => (
              <article key={step.num} className="card how-card">
                <span className="how-num">{step.num}</span>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </article>
            ))}
          </div>

          <div className="how-cta">
            <button type="button" className="btn btn-lime" onClick={() => openChat()}>
              Try the chat modal now →
            </button>
            <span className="how-cta-note">Takes about 10 seconds — you only need an API key.</span>
          </div>
        </div>
      </section>

      {/* ============================ POPULAR MODELS ============================ */}
      <section className="section models-preview-section">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="badge badge-outline">Model catalog</span>
              <h2>Popular models, one chat window.</h2>
            </div>
            <Link to="/models" className="btn btn-outline">
              See all models
            </Link>
          </div>

          <div className="grid-4 model-preview-grid">
            {POPULAR_MODELS.map((item) => {
              const provider = getProvider(item.providerId);
              return (
                <article key={item.model} className="card model-preview-card">
                  <div className="model-preview-top">
                    <span
                      className="provider-mark"
                      style={{ backgroundColor: provider?.accent, color: provider?.textOnAccent }}
                    >
                      {provider?.mark}
                    </span>
                    <span className="model-preview-provider">{provider?.name}</span>
                  </div>
                  <h3>{item.name}</h3>
                  <p>{item.desc}</p>
                  <span className="model-preview-tag">{item.tag}</span>
                  <button
                    type="button"
                    className="model-preview-btn"
                    onClick={() => openChat({ providerId: item.providerId })}
                  >
                    Chat with {item.name}
                    <span aria-hidden="true">→</span>
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================ EPHEMERAL BY DESIGN (DARK) ============================ */}
      <section className="ephemeral-section">
        <div className="container ephemeral-grid">
          <div className="ephemeral-copy">
            <span className="badge badge-dark-lime">Private by architecture</span>
            <h2>
              Your keys and chats
              <br />
              never touch our servers.
            </h2>
            <p>
              OpenRent AI is a pure client-side workspace. The API key you add stays in React state
              for the lifetime of the tab, and each request travels directly from your browser to
              the model provider you chose.
            </p>
            <ul className="ephemeral-list">
              {HIGHLIGHTS.map((line) => (
                <li key={line}>
                  <span className="ephemeral-check" aria-hidden="true">✓</span>
                  {line}
                </li>
              ))}
            </ul>
            <div className="ephemeral-actions">
              <button type="button" className="btn btn-lime" onClick={() => openChat()}>
                Launch chat
              </button>
              <Link to="/security" className="btn btn-dark-outline">
                Read the security model
              </Link>
            </div>
          </div>

          <div className="ephemeral-terminal" aria-hidden="true">
            <div className="terminal-bar">
              <div className="mock-dots">
                <span />
                <span />
                <span />
              </div>
              <span className="terminal-title">openrent — ephemeral session</span>
            </div>
            <div className="terminal-body">
              <p><span className="t-prompt">$</span> openrent chat --provider=openai --model=gpt-4o-mini</p>
              <p className="t-ok">[KEY]    loaded into memory · never persisted ✓</p>
              <p className="t-info">[CHAT]   you: &quot;Summarize this spec…&quot; → 200 OK</p>
              <p className="t-dim">[STATE]  2 messages in memory · 0 written to disk</p>
              <p className="t-ok">[RESET]  modal closed → conversation cleared ✓</p>
              <p className="t-accent">[SOON]   OpenRent hosted provider · coming soon</p>
              <p className="t-prompt-line"><span className="t-prompt">$</span> <span className="terminal-cursor" /></p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================ CRYPTO RENTAL ADVERTISEMENT ============================ */}
      <section className="section crypto-section">
        <div className="container">
          <div className="crypto-ad-card">
            <div className="crypto-ad-copy">
              <span className="badge badge-ink">Advertisement · coming soon</span>
              <h2>Rent AI models with crypto.</h2>
              <p>
                No API key? Our <strong>Crypto Rental Pass</strong> will let you rent pooled access
                to frontier models and settle in crypto. <strong>Hedera (HBAR)</strong> is a
                supported payment option alongside Bitcoin, Ethereum, USDT and USDC.
              </p>

              <div className="crypto-coins">
                <span className="coin-chip coin-chip-hedera">
                  <span className="coin-dot coin-dot-hedera" aria-hidden="true" />
                  Hedera <strong>HBAR</strong>
                </span>
                <span className="coin-chip">Bitcoin BTC</span>
                <span className="coin-chip">Ethereum ETH</span>
                <span className="coin-chip">Tether USDT</span>
                <span className="coin-chip">USD Coin USDC</span>
              </div>

              <div className="crypto-ad-actions">
                <Link to="/pricing" className="btn btn-primary">
                  Preview the crypto pass
                </Link>
                <Link to="/contact" className="btn btn-outline">
                  Join the waitlist
                </Link>
              </div>
              <p className="crypto-ad-disclaimer">
                Shown for preview only — crypto rental packages are not on sale yet and no payments
                are collected.
              </p>
            </div>

            <div className="crypto-pass-visual" aria-hidden="true">
              <div className="crypto-pass-card">
                <div className="pass-top">
                  <span className="pass-brand">OpenRent AI</span>
                  <span className="pass-soon">Coming soon</span>
                </div>
                <div className="pass-chip-row">
                  <span className="pass-chip" />
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                    <path d="M6 8a8 8 0 0 1 12 0M8.5 11a4.5 4.5 0 0 1 7 0M12 14v.01" />
                  </svg>
                </div>
                <div className="pass-name">Crypto Rental Pass</div>
                <div className="pass-number">HBAR · BTC · ETH · USDT</div>
                <div className="pass-bottom">
                  <span>Rent AI models</span>
                  <span>2026</span>
                </div>
              </div>
              <span className="crypto-pass-glow" />
            </div>
          </div>
        </div>
      </section>

      {/* ============================ CTA ============================ */}
      <section className="section landing-cta-section">
        <div className="container">
          <div className="landing-cta">
            <div>
              <h2>Your next idea is one prompt away.</h2>
              <p>Paste a key, pick a model, and start a conversation that leaves no trace.</p>
            </div>
            <div className="landing-cta-actions">
              <button type="button" className="btn btn-lime btn-lg" onClick={() => openChat()}>
                Open the chat modal
              </button>
              <Link to="/pricing" className="btn btn-dark-outline btn-lg">
                See pricing
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
