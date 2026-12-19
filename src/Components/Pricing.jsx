import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useChatModal } from '../lib/chatModalContext.js';
import '../Styles/Pricing.css';

const FAQS = [
  {
    q: 'Is OpenRent AI really free to use?',
    a: 'Yes. The chat client is free. With Bring Your Own Key you pay your AI provider directly at their standard rates — OpenRent does not add a markup and never sees your key or your messages. The Crypto Rental Pass is our planned paid option for people who do not want to manage API keys.',
  },
  {
    q: 'What happens to my conversations when I close the modal?',
    a: 'They are discarded. Messages live in React state inside the chat modal only — there is no localStorage, no cookie and no OpenRent server. Closing the modal, pressing “New chat” or refreshing the tab clears the thread.',
  },
  {
    q: 'Is the Crypto Rental Pass available now?',
    a: 'No. It is shown for advertising preview only — no payments are collected and the site never asks you to connect a wallet. When it launches, Hedera (HBAR) will be a supported payment option alongside Bitcoin, Ethereum, USDT and USDC.',
  },
  {
    q: 'How will the Crypto Rental Pass work?',
    a: 'The planned pass gives you pooled access to frontier models without your own API key: pick a pass duration, pay in crypto, and chat in the same ephemeral modal. Conversations still reset every time you close the window. Prices shown here are indicative previews.',
  },
  {
    q: 'Can I use local or self-hosted models?',
    a: 'Yes. Choose the “Custom endpoint” provider in the chat modal and enter any OpenAI-compatible base URL — Ollama, LM Studio, vLLM, LiteLLM, Together, Fireworks or your own gateway — plus the model name and an API key if your endpoint needs one.',
  },
  {
    q: 'What is the OpenRent hosted provider?',
    a: 'It is our own upcoming hosted gateway so you can chat without a third-party API key. It is on the roadmap and will plug into the same chat modal and provider registry as every other provider. Join the waitlist through the contact page to hear when it opens.',
  },
];

export default function Pricing() {
  const [billingCycle, setBillingCycle] = useState('monthly');
  const [openFaq, setOpenFaq] = useState(0);
  const { openChat } = useChatModal();

  const isAnnual = billingCycle === 'annual';
  const passPrice = isAnnual ? '$19' : '$24';

  return (
    <div className="pricing-page-root">
      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <span className="badge badge-lime">Pricing</span>
          <h1>Free client. Bring your key. Crypto pass coming soon.</h1>
          <p>
            OpenRent AI costs nothing to use with your own API key. Our planned Crypto Rental Pass
            — advertised here ahead of launch — will rent pooled model access in crypto.
          </p>

          <div className="pricing-toggle" role="group" aria-label="Crypto Rental Pass billing period">
            <button
              type="button"
              className={`toggle-btn ${!isAnnual ? 'active' : ''}`}
              onClick={() => setBillingCycle('monthly')}
              aria-pressed={!isAnnual}
            >
              Monthly
            </button>
            <button
              type="button"
              className={`toggle-btn ${isAnnual ? 'active' : ''}`}
              onClick={() => setBillingCycle('annual')}
              aria-pressed={isAnnual}
            >
              Annual <span className="discount-pill">save ~20%</span>
            </button>
          </div>
          <p className="pricing-toggle-note">
            Toggle applies to the Crypto Rental Pass preview pricing only. BYOK is always $0.
          </p>
        </div>
      </section>

      {/* Plans */}
      <section className="section pricing-cards-section">
        <div className="container">
          <div className="grid-3 pricing-plans-grid">
            {/* Plan 1 — BYOK */}
            <article className="card plan-card">
              <span className="plan-tag font-mono">Free client</span>
              <h2 className="plan-name">Bring Your Own Key</h2>
              <p className="plan-desc">
                Use OpenRent AI as the chat window for any provider account you already pay for.
              </p>
              <div className="plan-price">
                <span className="plan-price-value">$0</span>
                <span className="plan-price-freq">/ forever</span>
              </div>
              <p className="plan-price-note">You pay your provider directly at their rates</p>

              <ul className="plan-list">
                <li><span aria-hidden="true">✓</span> All supported providers and models</li>
                <li><span aria-hidden="true">✓</span> Custom OpenAI-compatible endpoints</li>
                <li><span aria-hidden="true">✓</span> Ephemeral chat modal — messages reset on close</li>
                <li><span aria-hidden="true">✓</span> No account, no email, no cookies</li>
                <li><span aria-hidden="true">✓</span> Keys stay in the tab&apos;s memory only</li>
              </ul>

              <button
                type="button"
                className="btn btn-outline full-width"
                onClick={() => openChat()}
              >
                Launch chat modal
              </button>
            </article>

            {/* Plan 2 — Crypto Rental Pass (advertisement preview) */}
            <article className="card plan-card is-featured">
              <span className="plan-flag font-mono">Advertisement · coming soon</span>
              <span className="plan-tag font-mono">Crypto Rental Pass</span>
              <h2 className="plan-name">Rental Pass</h2>
              <p className="plan-desc">
                Rent pooled access to frontier models without an API key — and settle in crypto.
              </p>
              <div className="plan-price">
                <span className="plan-price-value">{passPrice}</span>
                <span className="plan-price-freq">/ month</span>
              </div>
              <p className="plan-price-note">
                {isAnnual
                  ? 'Indicative preview · billed yearly ($228)'
                  : 'Indicative preview · billed monthly'}
              </p>

              <ul className="plan-list">
                <li><span aria-hidden="true">✓</span> No API key needed — model access is included</li>
                <li><span aria-hidden="true">✓</span> Pooled access to OpenAI, Anthropic and Google models</li>
                <li>
                  <span aria-hidden="true">✓</span>
                  <span>
                    Pay in crypto — <strong>Hedera (HBAR)</strong> is a supported option
                  </span>
                </li>
                <li><span aria-hidden="true">✓</span> Also planned: Bitcoin, Ethereum, USDT and USDC</li>
                <li><span aria-hidden="true">✓</span> Chats still reset when you close the modal</li>
              </ul>

              <Link to="/contact" className="btn btn-lime full-width">
                Join the waitlist →
              </Link>
              <p className="plan-fineprint">
                Not on sale yet. No payments are collected today.
              </p>
            </article>

            {/* Plan 3 — Hosted & Teams */}
            <article className="card plan-card">
              <span className="plan-tag font-mono">Teams &amp; hosted</span>
              <h2 className="plan-name">Hosted &amp; Teams</h2>
              <p className="plan-desc">
                A private hosted gateway or volume crypto billing for teams that need more than a
                modal.
              </p>
              <div className="plan-price">
                <span className="plan-price-value is-custom">Custom</span>
              </div>
              <p className="plan-price-note">Hosted provider roadmap · talk to us</p>

              <ul className="plan-list">
                <li><span aria-hidden="true">✓</span> Dedicated hosted endpoint (in development)</li>
                <li><span aria-hidden="true">✓</span> Volume pricing in crypto or fiat</li>
                <li><span aria-hidden="true">✓</span> Shared spend limits and policy controls</li>
                <li><span aria-hidden="true">✓</span> Priority support from the OpenRent team</li>
                <li><span aria-hidden="true">✓</span> Early access to new providers and features</li>
              </ul>

              <Link to="/contact" className="btn btn-outline full-width">
                Talk to us
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* Crypto advertisement band */}
      <section className="section pricing-crypto-section">
        <div className="container">
          <div className="pricing-crypto-band">
            <div className="pricing-crypto-copy">
              <span className="badge badge-ink">Advertisement · preview only</span>
              <h2>Rent AI models with crypto. No API key required.</h2>
              <p>
                The <strong>Crypto Rental Pass</strong> is our planned pay-as-you-go package for
                renting AI models. <strong>Hedera (HBAR)</strong> is a supported payment option
                alongside Bitcoin, Ethereum, USDT and USDC. Nothing is on sale yet — this section
                is an early look at the package.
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
              <p className="pricing-crypto-note">
                Preview only — crypto rental packages are not on sale yet and OpenRent AI does not
                request wallet connections or collect payments anywhere on this site.
              </p>
              <div className="pricing-crypto-actions">
                <Link to="/contact" className="btn btn-primary">
                  Join the Crypto Pass waitlist
                </Link>
                <Link to="/technology" className="btn btn-outline">
                  How OpenRent works
                </Link>
              </div>
            </div>

            <div className="crypto-asset-list" aria-label="Planned crypto payment options">
              <div className="crypto-asset-row is-primary">
                <span className="crypto-asset-dot" aria-hidden="true" />
                <span className="crypto-asset-name">Hedera</span>
                <span className="crypto-asset-ticker font-mono">HBAR</span>
                <span className="crypto-asset-status">Supported option</span>
              </div>
              <div className="crypto-asset-row">
                <span className="crypto-asset-dot" aria-hidden="true" />
                <span className="crypto-asset-name">Bitcoin</span>
                <span className="crypto-asset-ticker font-mono">BTC</span>
                <span className="crypto-asset-status">Planned</span>
              </div>
              <div className="crypto-asset-row">
                <span className="crypto-asset-dot" aria-hidden="true" />
                <span className="crypto-asset-name">Ethereum</span>
                <span className="crypto-asset-ticker font-mono">ETH</span>
                <span className="crypto-asset-status">Planned</span>
              </div>
              <div className="crypto-asset-row">
                <span className="crypto-asset-dot" aria-hidden="true" />
                <span className="crypto-asset-name">Tether</span>
                <span className="crypto-asset-ticker font-mono">USDT</span>
                <span className="crypto-asset-status">Planned</span>
              </div>
              <div className="crypto-asset-row">
                <span className="crypto-asset-dot" aria-hidden="true" />
                <span className="crypto-asset-name">USD Coin</span>
                <span className="crypto-asset-ticker font-mono">USDC</span>
                <span className="crypto-asset-status">Planned</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section pricing-faq-section">
        <div className="container">
          <div className="section-header">
            <span className="badge badge-outline">Questions</span>
            <h2>Frequently asked questions</h2>
            <p>Billing, privacy and what is actually live today.</p>
          </div>

          <div className="pricing-faq">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className={`faq-item ${isOpen ? 'open' : ''}`}>
                  <button
                    type="button"
                    className="faq-question"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                  >
                    <span>{faq.q}</span>
                    <span className="faq-icon" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="faq-answer animate-fade-in">
                      <p>{faq.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
