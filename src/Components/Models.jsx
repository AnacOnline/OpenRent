import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useChatModal } from '../lib/chatModalContext.js';
import { PROVIDERS } from '../config/aiProviders.js';
import '../Styles/Models.css';

const FILTERS = [
  { id: 'all', name: 'All providers' },
  ...PROVIDERS.map((p) => ({ id: p.id, name: p.comingSoon ? `${p.name} · soon` : p.name })),
];

export default function Models() {
  const [filter, setFilter] = useState('all');
  const { openChat } = useChatModal();

  const visibleProviders = filter === 'all' ? PROVIDERS : PROVIDERS.filter((p) => p.id === filter);

  return (
    <div className="models-page-root">
      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <span className="badge badge-lime">Model catalog</span>
          <h1>Every model. One ephemeral window.</h1>
          <p>
            Bring a key from OpenAI, Anthropic, Google, Groq, Mistral, OpenRouter or any
            OpenAI-compatible endpoint. Pick a model below and the chat modal opens ready for your
            key.
          </p>
        </div>
      </section>

      {/* Catalog */}
      <section className="section models-catalog-section">
        <div className="container">
          <div className="models-filter-row" role="group" aria-label="Filter models by provider">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                className={`filter-pill ${filter === f.id ? 'active' : ''}`}
                onClick={() => setFilter(f.id)}
                aria-pressed={filter === f.id}
              >
                {f.name}
              </button>
            ))}
          </div>

          <div className="models-list">
            {visibleProviders.map((provider) => {
              if (provider.comingSoon) {
                return (
                  <article key={provider.id} className="models-soon-card">
                    <div className="models-soon-left">
                      <span
                        className="provider-mark"
                        style={{ backgroundColor: provider.accent, color: provider.textOnAccent }}
                        aria-hidden="true"
                      >
                        {provider.mark}
                      </span>
                      <div>
                        <h3>{provider.name} — coming soon</h3>
                        <p>
                          {provider.tagline}. No API key needed once it launches — one pass, every
                          hosted model.
                        </p>
                      </div>
                    </div>
                    <Link to="/contact" className="btn btn-outline btn-sm">
                      Join the waitlist
                    </Link>
                  </article>
                );
              }

              return (
                <article key={provider.id} className="provider-block card">
                  <div className="provider-block-head">
                    <span
                      className="provider-mark"
                      style={{ backgroundColor: provider.accent, color: provider.textOnAccent }}
                      aria-hidden="true"
                    >
                      {provider.mark}
                    </span>
                    <div className="provider-block-title">
                      <h2>{provider.name}</h2>
                      <p>{provider.tagline}</p>
                    </div>
                    <button
                      type="button"
                      className="btn btn-lime btn-sm"
                      onClick={() => openChat({ providerId: provider.id })}
                    >
                      {provider.requiresBaseUrl ? 'Use custom endpoint' : `Open ${provider.name}`}
                    </button>
                  </div>

                  {provider.requiresBaseUrl ? (
                    <p className="provider-note">
                      Point OpenRent AI at any OpenAI-compatible API — Ollama, LM Studio, vLLM,
                      LiteLLM, Together, Fireworks or your own gateway. Enter the base URL (for
                      example <code>http://localhost:11434/v1</code>) and the model name in the
                      chat modal.
                    </p>
                  ) : (
                    <div className="model-chip-grid">
                      {provider.models.map((modelId) => (
                        <button
                          key={modelId}
                          type="button"
                          className="model-chip"
                          onClick={() => openChat({ providerId: provider.id, model: modelId })}
                          title={`Chat with ${modelId}`}
                        >
                          <span className="model-chip-name">{modelId}</span>
                          <span className="model-chip-cta">Chat →</span>
                        </button>
                      ))}
                    </div>
                  )}

                  {provider.docsUrl && (
                    <p className="provider-docs">
                      Need a key?{' '}
                      <a href={provider.docsUrl} target="_blank" rel="noreferrer">
                        Get one from {provider.name} ↗
                      </a>
                    </p>
                  )}
                </article>
              );
            })}
          </div>

          <p className="models-catalog-note">
            Model IDs are editable suggestions — type any model your API key has access to. More
            providers are added in <code>src/config/aiProviders.js</code>.
          </p>
        </div>
      </section>
    </div>
  );
}
