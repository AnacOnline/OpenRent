import React from 'react';
import '../Styles/Terms.css';

export default function Terms() {
  return (
    <div className="legal-page-root terms-page-root">
      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <span className="badge badge-lime">Terms of service</span>
          <h1>Terms of Service</h1>
          <p>Last updated: December 2026 • Ground rules for using OpenRent AI.</p>
        </div>
      </section>

      {/* Content */}
      <section className="section legal-content-section">
        <div className="container legal-container">
          <div className="card legal-card">
            <div className="legal-highlight">
              <strong>The short version:</strong> use OpenRent AI lawfully with API keys you are
              allowed to use. The Service is provided as-is. The Crypto Rental Pass is an
              advertising preview — nothing is on sale and no payments are collected.
            </div>

            <h2>1. Acceptance of these terms</h2>
            <p>
              By accessing or using OpenRent AI (the “Service”), you agree to be bound by these
              Terms of Service. If you do not agree with any part of them, please do not use the
              Service.
            </p>

            <h2>2. What the Service is</h2>
            <p>
              OpenRent AI is a free, static, client-side chat interface that lets you send prompts
              to third-party AI models using API keys you supply. We do not host models, create
              accounts, store conversations or operate a chat backend.
            </p>

            <h2>3. Your API key and your provider</h2>
            <p>
              You are responsible for any API key you enter, for keeping it confidential and for
              all usage, fees and compliance obligations under your agreement with the AI provider.
              Do not use keys you are not authorised to use. Usage limits, model availability and
              provider-side logging are governed by your provider&apos;s terms.
            </p>

            <h2>4. Acceptable use</h2>
            <p>
              You agree not to use the Service to break any law, infringe the rights of others,
              bypass a provider&apos;s usage policies or security controls, or attempt to disrupt
              the Service or other users. Your use of any model is also subject to that
              provider&apos;s terms.
            </p>

            <h2>5. AI outputs</h2>
            <p>
              AI model outputs can be inaccurate, incomplete or offensive. You are responsible for
              reviewing and verifying outputs before relying on them, and for how you use them.
            </p>

            <h2>6. Crypto Rental Pass and crypto rental packages</h2>
            <p>
              The Crypto Rental Pass and any other crypto rental packages are shown for advertising
              and preview purposes only. They are not on sale, no payments are collected and no
              wallet connection is requested anywhere on the Service. Prices, included features
              and supported crypto assets — including Hedera (HBAR), Bitcoin (BTC), Ethereum (ETH),
              Tether (USDT) and USD Coin (USDC) — are indicative, non-binding and may change before
              launch. Nothing on the Service is an offer, solicitation or financial, legal or
              investment advice.
            </p>

            <h2>7. Third-party services</h2>
            <p>
              The Service links to and communicates with third-party websites and APIs, including
              AI providers and GitHub. We do not control those services and are not responsible for
              their content, availability, terms or privacy practices.
            </p>

            <h2>8. No warranties</h2>
            <p>
              The Service is provided on an “AS IS” and “AS AVAILABLE” basis, without warranties of
              any kind, express or implied, including availability, accuracy, fitness for a
              particular purpose or non-infringement.
            </p>

            <h2>9. Limitation of liability</h2>
            <p>
              To the maximum extent permitted by law, OpenRent AI and its contributors will not be
              liable for any indirect, incidental, special or consequential damages, or for any
              loss of data, profits or goodwill arising from your use of the Service.
            </p>

            <h2>10. Changes &amp; contact</h2>
            <p>
              We may update the Service and these Terms from time to time; the “Last updated” date
              above reflects the latest revision. Questions about these Terms can be sent to{' '}
              <a href="mailto:hello@openrent.network">hello@openrent.network</a>.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
