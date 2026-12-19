import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useChatModal } from '../lib/chatModalContext.js';
import '../Styles/Footer.css';

const PAYMENT_METHODS = [
  { name: 'Hedera', ticker: 'HBAR', highlight: true },
  { name: 'Bitcoin', ticker: 'BTC' },
  { name: 'Ethereum', ticker: 'ETH' },
  { name: 'Tether', ticker: 'USDT' },
  { name: 'USD Coin', ticker: 'USDC' },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const { openChat } = useChatModal();

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
    window.setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <footer className="site-footer">
      <div className="container">
        {/* Top: brand + newsletter */}
        <div className="footer-top">
          <div className="footer-brand-col">
            <Link to="/" className="footer-brand">
              <span className="footer-brand-mark" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
                  <path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z" />
                </svg>
              </span>
              <span className="footer-brand-name">
                OpenRent<span>AI</span>
              </span>
            </Link>
            <p className="footer-tagline">
              Rent frontier AI models without the subscription maze. Bring your own API key, chat in
              an ephemeral modal, and leave no trace behind.
            </p>
            <button type="button" className="btn btn-lime btn-sm footer-launch-btn" onClick={() => openChat()}>
              Launch ephemeral chat →
            </button>
          </div>

          <div className="footer-newsletter-col">
            <h3>Stay in the loop</h3>
            <p>
              Product updates, new providers and the crypto rental pass launch — straight to your
              inbox. No spam.
            </p>
            <form className="footer-newsletter-form" onSubmit={handleSubscribe}>
              <input
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="footer-newsletter-input"
                aria-label="Email address"
              />
              <button type="submit" className="btn btn-lime btn-sm">
                Notify me
              </button>
            </form>
            {subscribed && (
              <p className="footer-newsletter-success animate-fade-in" role="status">
                ✓ Demo only — this form isn&apos;t connected yet, so no email was sent or stored.
              </p>
            )}
          </div>
        </div>

        {/* Middle: link columns */}
        <div className="footer-links-grid">
          <div className="footer-col">
            <h4>Product</h4>
            <ul>
              <li><Link to="/models">Models</Link></li>
              <li><Link to="/features">Features</Link></li>
              <li><Link to="/pricing">Pricing &amp; crypto pass</Link></li>
              <li><Link to="/technology">How it works</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Platform</h4>
            <ul>
              <li><button type="button" className="footer-link-btn" onClick={() => openChat()}>Launch chat modal</button></li>
              <li><Link to="/security">Security &amp; privacy</Link></li>
              <li><Link to="/blog">Blog</Link></li>
              <li><Link to="/careers">Careers</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li><Link to="/about">About OpenRent AI</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/privacy">Privacy Policy</Link></li>
              <li><Link to="/terms">Terms of Service</Link></li>
            </ul>
          </div>

          <div className="footer-col footer-payments-col">
            <h4>Crypto rental payments</h4>
            <p className="footer-payments-desc">
              Rent AI models with crypto — Hedera (HBAR) is a supported option.
            </p>
            <div className="footer-payment-chips">
              {PAYMENT_METHODS.map((method) => (
                <span
                  key={method.ticker}
                  className={`payment-chip ${method.highlight ? 'is-highlight' : ''}`}
                  title={`${method.name} (${method.ticker})`}
                >
                  <span className="payment-chip-name">{method.name}</span>
                  <span className="payment-chip-ticker">{method.ticker}</span>
                </span>
              ))}
            </div>
            <p className="footer-ad-note">
              Advertisement preview — crypto rental packages are coming soon. Checkout is not live yet.
            </p>
          </div>
        </div>

        {/* Bottom */}
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} OpenRent AI. Ephemeral chats, zero stored keys.</p>
          <p className="footer-status">
            <span className="footer-status-dot" aria-hidden="true" />
            Client-side only · no accounts · no conversation history
          </p>
        </div>
      </div>
    </footer>
  );
}
