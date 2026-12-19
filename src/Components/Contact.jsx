import React, { useState } from 'react';
import '../Styles/Contact.css';

const EMPTY_FORM = {
  name: '',
  email: '',
  category: 'general',
  subject: '',
  message: '',
};

const CHANNELS = [
  {
    icon: '✉',
    title: 'Email us',
    desc: 'General questions, press and partnerships. We usually reply within two working days.',
    linkText: 'hello@openrent.network',
    href: 'mailto:hello@openrent.network',
  },
  {
    icon: '◈',
    title: 'Crypto Rental Pass waitlist',
    desc: 'The pass is not on sale yet. Pick “Crypto Rental Pass waitlist” in the form and tell us which coins you would pay with — Hedera (HBAR) included.',
    linkText: 'Use the form →',
    href: '#contact-form',
  },
  {
    icon: '⌘',
    title: 'GitHub',
    desc: 'Read the source, open an issue or suggest a new provider for the registry.',
    linkText: 'github.com/AnacOnline/OpenRent ↗',
    href: 'https://github.com/AnacOnline/OpenRent',
    external: true,
  },
  {
    icon: '✦',
    title: 'Security reports',
    desc: 'Found a flaw in the client or a provider request flow? Report it privately — please do not open a public issue.',
    linkText: 'security@openrent.network',
    href: 'mailto:security@openrent.network',
  },
];

export default function Contact() {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [submitted, setSubmitted] = useState(false);

  const updateField = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData(EMPTY_FORM);
    window.setTimeout(() => setSubmitted(false), 8000);
  };

  return (
    <div className="contact-page-root">
      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <span className="badge badge-lime">Contact</span>
          <h1>Talk to OpenRent AI</h1>
          <p>
            Questions about the chat modal, the Crypto Rental Pass waitlist or partnerships? Send a
            note — or reach us directly through one of the channels below.
          </p>
        </div>
      </section>

      {/* Main */}
      <section className="section contact-main-section">
        <div className="container">
          <div className="contact-grid">
            {/* Channels */}
            <div className="card contact-channels-card">
              <h2>Direct channels</h2>
              <p>Pick whichever route suits you best.</p>

              <div className="channel-list">
                {CHANNELS.map((channel) => (
                  <div key={channel.title} className="channel-item">
                    <span className="channel-icon" aria-hidden="true">
                      {channel.icon}
                    </span>
                    <div>
                      <h3>{channel.title}</h3>
                      <p>{channel.desc}</p>
                      <a
                        href={channel.href}
                        className="channel-link font-mono"
                        {...(channel.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                      >
                        {channel.linkText}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Form */}
            <div className="card contact-form-card" id="contact-form">
              <h2>Send a message</h2>
              <p>
                Tell us what you need. This form runs entirely in your browser — nothing is sent
                until a form backend is connected.
              </p>

              {submitted && (
                <div className="alert-banner alert-success animate-fade-in" role="status">
                  <span aria-hidden="true">✓</span>
                  <div>
                    <strong>Your message checks out.</strong>
                    <p>
                      This static demo does not transmit form data yet. To reach a human, email{' '}
                      <a href="mailto:hello@openrent.network">hello@openrent.network</a>.
                    </p>
                  </div>
                </div>
              )}

              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="contact-name">
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="e.g. Ada Lovelace"
                      value={formData.name}
                      onChange={updateField('name')}
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="contact-email">
                      Email address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={updateField('email')}
                      className="form-input"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="contact-category">
                    What is it about?
                  </label>
                  <select
                    id="contact-category"
                    value={formData.category}
                    onChange={updateField('category')}
                    className="form-select"
                  >
                    <option value="general">General question</option>
                    <option value="waitlist">Crypto Rental Pass waitlist</option>
                    <option value="hosted">OpenRent hosted provider early access</option>
                    <option value="provider">Suggest a provider or model</option>
                    <option value="bug">Bug report or feature request</option>
                    <option value="partnership">Partnership or press</option>
                    <option value="security">Security report</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="contact-subject">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    placeholder="A short summary"
                    value={formData.subject}
                    onChange={updateField('subject')}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="contact-message">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    placeholder="Tell us what you are trying to do, which models or coins you care about, or anything else…"
                    value={formData.message}
                    onChange={updateField('message')}
                    className="form-textarea"
                  />
                </div>

                <button type="submit" className="btn btn-lime btn-lg full-width">
                  Send message
                </button>
                <p className="contact-form-note">
                  Prefer email? Write to{' '}
                  <a href="mailto:hello@openrent.network">hello@openrent.network</a>.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
