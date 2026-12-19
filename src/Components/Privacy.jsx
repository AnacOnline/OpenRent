import React from 'react';
import '../Styles/Privacy.css';

export default function Privacy() {
  return (
    <div className="legal-page-root privacy-page-root">
      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <span className="badge badge-lime">Privacy policy</span>
          <h1>Privacy Policy</h1>
          <p>Last updated: December 2026 • A chat client that keeps nothing.</p>
        </div>
      </section>

      {/* Content */}
      <section className="section legal-content-section">
        <div className="container legal-container">
          <div className="card legal-card">
            <div className="legal-highlight">
              <strong>The short version:</strong> OpenRent AI has no accounts, no cookies and no
              server-side chat storage. Your API key and messages stay in your browser tab&apos;s
              memory, and requests go straight from your browser to the AI provider you choose.
            </div>

            <h2>1. Who we are &amp; what this policy covers</h2>
            <p>
              OpenRent AI (the “Service”) is a static, client-side web application for chatting
              with AI models using your own API key. This policy explains what happens to
              information when you browse the site, use the chat modal, or contact us.
            </p>

            <h2>2. API keys</h2>
            <p>
              When you enter an API key, it is held only in React state in your browser&apos;s
              memory for the lifetime of the tab. It is never transmitted to OpenRent, never written
              to <code>localStorage</code>, <code>sessionStorage</code> or cookies, and it
              disappears when you refresh or close the tab. You can also remove it at any time
              with “Forget saved key” or “Key settings” in the chat modal.
            </p>

            <h2>3. Conversations and messages</h2>
            <p>
              Messages you send and replies you receive exist only in the chat modal&apos;s
              in-memory state. They are cleared when you close the modal, press “New chat”, or
              refresh or close the tab. We do not operate a database, queue or logging pipeline for
              conversations, and the Service does not use browser storage to remember chats.
            </p>

            <h2>4. Requests to AI providers</h2>
            <p>
              When you send a message, your browser makes a request directly to the provider you
              selected — for example OpenAI, Anthropic, Google, Groq, Mistral, OpenRouter or a
              custom endpoint you entered — using your API key. That provider receives your prompt
              and conversation context and handles it under its own terms and privacy policy.
              OpenRent is not an intermediary in that request and does not receive a copy.
            </p>

            <h2>5. Local storage, cookies and analytics</h2>
            <p>
              The Service does not set cookies, does not use <code>localStorage</code> or{' '}
              <code>sessionStorage</code> for keys or conversations, and does not load third-party
              analytics, advertising pixels or trackers. Like any static website, our hosting
              provider (GitHub Pages) may record basic technical information such as IP address,
              browser type and requested files in standard access logs; we do not use that data to
              identify you.
            </p>

            <h2>6. Forms, waitlists and email</h2>
            <p>
              The contact and newsletter forms run entirely in your browser and do not transmit or
              store submissions. If you email us — for example to join the Crypto Rental Pass
              waitlist — we receive your email address and message and use them only to reply and
              manage the waitlist. We do not sell or share that information.
            </p>

            <h2>7. Crypto payments (future)</h2>
            <p>
              The Crypto Rental Pass is currently an advertising preview and no payments are
              collected. If crypto rental packages launch (with Hedera (HBAR), BTC, ETH, USDT, USDC
              or other assets), we will update this policy before any payment is taken to describe
              what payment data or public wallet addresses are processed, by whom and for how
              long.
            </p>

            <h2>8. Your choices &amp; contact</h2>
            <p>
              You can clear your key and conversation at any time by closing the modal, refreshing
              the tab or deleting site data in your browser. For privacy questions or requests,
              email <a href="mailto:privacy@openrent.network">privacy@openrent.network</a>.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
