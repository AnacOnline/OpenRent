import React from 'react';
import '../Styles/Privacy.css';

export default function Privacy() {
  return (
    <div className="legal-page-root privacy-page-root">

      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <span className="badge badge-lime">Privacy & Legal Protection</span>
          <h1>Privacy Policy</h1>
          <p>Last updated: December 2026 • Educational platform • Privacy first.</p>
        </div>
      </section>

      {/* Content */}
      <section className="section legal-content-section">
        <div className="container legal-container">
          <div className="card legal-card">

            <div className="legal-highlight">
              <strong>The short version:</strong> OpenRent AI is an educational,
              client-side AI demonstration platform. We do not operate user
              accounts, intentionally store conversations on our servers, or
              collect cryptocurrency payments. Your API key and chat messages
              are held in browser memory and requests are sent directly to the
              AI provider you select. Third-party providers and hosting
              infrastructure may independently process technical information.
            </div>

            <h2>1. Who we are &amp; what this policy covers</h2>
            <p>
              OpenRent AI (the "Service") is an educational, client-side web
              application that demonstrates interactions with AI models using
              user-provided API keys.
            </p>
            <p>
              This Privacy Policy explains how information may be processed
              when you visit the website, use its features, interact with
              demonstrations, or contact us.
            </p>
            <p>
              The Service is not intended to provide regulated financial,
              investment, cryptocurrency exchange, custody, payment processing,
              or financial advisory services.
            </p>

            <h2>2. API keys</h2>
            <p>
              When you enter an API key, it is held in React state in your
              browser's memory for the lifetime of the relevant application
              session. It is not intentionally transmitted to OpenRent AI
              servers or written to localStorage, sessionStorage, or cookies
              by the application.
            </p>
            <p>
              The key is used by your browser to communicate with the AI
              provider you select. It may be removed by refreshing or closing
              the tab, or by using the available key-removal controls.
            </p>
            <p>
              You are responsible for protecting your API keys and must not
              share them publicly or provide keys belonging to another person
              without authorization.
            </p>

            <h2>3. Conversations and messages</h2>
            <p>
              Messages and AI responses are maintained in the chat interface's
              in-memory state. They are cleared when the relevant session is
              reset, the modal is closed, or the page is refreshed or closed,
              subject to any independent processing performed by third-party
              providers.
            </p>
            <p>
              OpenRent AI does not intentionally operate a database or
              server-side conversation storage system for chat history.
            </p>
            <p>
              Users should avoid submitting passwords, payment credentials,
              confidential business information, sensitive personal
              information, or other information they do not wish to disclose
              to their selected AI provider.
            </p>

            <h2>4. Requests to third-party AI providers</h2>
            <p>
              When you send a message, your browser communicates directly
              with the AI provider you selected, such as OpenAI, Anthropic,
              Google, Groq, Mistral, OpenRouter, or a custom endpoint.
            </p>
            <p>
              The selected provider may receive your prompts, conversation
              context, technical request information, and API credentials
              required to authenticate the request.
            </p>
            <p>
              Such providers process information under their own terms,
              security practices, and privacy policies. OpenRent AI does not
              control their independent data-processing practices.
            </p>
            <p>
              Users should review the applicable provider's privacy policy
              before using its services.
            </p>

            <h2>5. Cookies, local storage and analytics</h2>
            <p>
              The application is designed not to set cookies or use
              localStorage or sessionStorage to retain API keys or
              conversations. It does not intentionally load third-party
              advertising pixels or analytics trackers.
            </p>
            <p>
              Our hosting infrastructure, including GitHub Pages, and other
              technical service providers may independently process or record
              technical information such as IP addresses, browser details,
              timestamps, and requested resources in standard server logs.
            </p>
            <p>
              Such information may be processed for website delivery,
              infrastructure security, troubleshooting, and prevention of
              abuse, subject to the applicable provider's practices and
              retention policies.
            </p>

            <h2>6. Contact forms, emails and waitlists</h2>
            <p>
              Contact and newsletter forms are intended to operate entirely
              in the browser unless a separate submission or email service is
              explicitly integrated.
            </p>
            <p>
              If you independently contact us by email, we may receive your
              email address and the information contained in your message.
              This information is used to respond to your request and manage
              the relevant communication.
            </p>
            <p>
              If an educational-product waitlist is introduced, its collection
              and processing practices will be disclosed before information
              is collected.
            </p>
            <p>
              We do not sell personal information or use contact details for
              unrelated marketing without an appropriate legal basis.
            </p>

            <h2>7. Crypto Rental Pass – educational demonstration only</h2>
            <p>
              The Crypto Rental Pass and all crypto rental packages displayed
              on this website are strictly educational and informational
              previews.
            </p>
            <p>
              They demonstrate hypothetical cryptocurrency rental concepts,
              digital asset pricing models, and potential blockchain-related
              use cases for educational purposes only.
            </p>
            <p>
              These demonstrations are not currently products or services
              offered for sale. No purchases or payments are accepted, no
              cryptocurrency transactions are conducted, and no wallet
              connection is requested or required.
            </p>
            <p>
              All displayed prices, rental packages, and supported digital
              assets, including Hedera (HBAR), BTC, ETH, USDT and USDC, are
              illustrative, indicative, and subject to change.
            </p>
            <p>
              Nothing displayed constitutes an offer to sell, a financial
              product, an investment opportunity, a promise of returns,
              financial advice, or an invitation to conduct cryptocurrency
              transactions.
            </p>
            <p>
              No cryptocurrency custody, exchange, brokerage, transfer,
              lending, or payment-processing service is provided through
              these educational previews.
            </p>

            <h2>8. Acceptable use and prohibited activities</h2>
            <p>
              Users must access and use OpenRent AI only for lawful purposes
              and in accordance with applicable laws and regulations.
            </p>
            <p>Users must not use the Service to:</p>
            <ul>
              <li>
                Commit, facilitate, or promote fraud, scams, phishing, or
                financial deception.
              </li>
              <li>
                Facilitate money laundering, terrorist financing, sanctions
                evasion, or other financial crimes.
              </li>
              <li>
                Conduct unauthorized access, cyberattacks, or attempts to
                compromise systems, accounts, or infrastructure.
              </li>
              <li>
                Impersonate individuals, organizations, financial institutions,
                or government authorities.
              </li>
              <li>
                Distribute malware, malicious code, or harmful content.
              </li>
              <li>
                Violate intellectual property, privacy, or other legal rights.
              </li>
              <li>
                Misrepresent educational demonstrations as real investment,
                rental, payment, or cryptocurrency services.
              </li>
              <li>
                Attempt to exploit, disrupt, overload, or interfere with
                the website or its infrastructure.
              </li>
            </ul>
            <p>
              We reserve the right to restrict access, discontinue features,
              or take reasonable action in response to suspected misuse,
              unlawful activity, or security threats, where technically
              possible and legally appropriate.
            </p>

            <h2>9. Security and abuse prevention</h2>
            <p>
              We aim to use reasonable technical and organizational measures
              to protect the website and the information processed through
              its infrastructure.
            </p>
            <p>
              No website, application, internet connection, or third-party
              service can be guaranteed to be completely secure.
            </p>
            <p>
              We may cooperate with competent authorities where legally
              required and may preserve or disclose information where
              necessary to comply with applicable legal obligations,
              valid legal requests, or protect the rights and security
              of the Service and others.
            </p>
            <p>
              We do not promise to identify, investigate, or prevent every
              form of misuse, particularly where information is processed
              exclusively by third-party providers.
            </p>

            <h2>10. International data processing</h2>
            <p>
              Because OpenRent AI uses third-party infrastructure and
              AI providers, technical information or information submitted
              directly to those providers may be processed in countries
              outside your country of residence.
            </p>
            <p>
              Such processing is subject to the relevant provider's
              privacy practices and applicable legal requirements.
            </p>
            <p>
              Where applicable, we will take the required steps concerning
              international transfers and personal data processing under
              relevant data protection laws.
            </p>

            <h2>11. Your privacy rights</h2>
            <p>
              Depending on applicable law, you may have rights to access,
              correct, or object to the processing of your personal
              information.
            </p>
            <p>
              If you are located in Morocco, personal data processing may
              be subject to Law No. 09-08 concerning the protection of
              individuals with regard to the processing of personal data
              and the applicable requirements of the CNDP.
            </p>
            <p>
              Where applicable, the relevant data-processing declarations,
              authorizations, and international transfer formalities must
              be completed.
            </p>
            <p>
              To submit a privacy request, contact:
              {' '}
              <a href="mailto:privacy@openrent.network">
                privacy@openrent.network
              </a>.
            </p>

            <h2>12. Changes to this Privacy Policy</h2>
            <p>
              We may update this Privacy Policy when the Service changes,
              when new features are introduced, or when legal or regulatory
              requirements evolve.
            </p>
            <p>
              Any updated version will be published on this page with
              a revised update date.
            </p>

            <h2>13. Contact information</h2>
            <p>
              For privacy questions, legal notices, or concerns about
              suspected misuse of the Service, contact:
            </p>
            <p>
              <strong>OpenRent AI</strong>
              <br />
              Privacy and legal enquiries:
              {' '}
              <a href="mailto:privacy@openrent.network">
                privacy@openrent.network
              </a>
            </p>

            <div className="legal-highlight">
              <strong>Important educational notice:</strong>
              <p>
                OpenRent AI is an educational technology demonstration.
                The Crypto Rental Pass is not an active commercial rental
                product. No cryptocurrency payments, wallet connections,
                or financial transactions are available through the
                educational demonstration.
              </p>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
