import React from 'react';
import { Link } from 'react-router-dom';
import { useChatModal } from '../lib/chatModalContext.js';
import '../Styles/AboutUs.css';

const STATS = [
  { value: '0', label: 'Accounts to create' },
  { value: '0', label: 'Messages stored anywhere' },
  { value: '7', label: 'Provider presets in one modal' },
  { value: '1', label: 'Chat window that forgets you' },
];

const VALUES = [
  {
    icon: '↺',
    title: 'Ephemeral by default',
    desc: 'Conversations belong to the moment. We design every feature so that closing the tab leaves nothing behind — no history to leak, sell or subpoena.',
  },
  {
    icon: '🔑',
    title: 'Bring your own key',
    desc: 'You should not have to buy another subscription to talk to a model you already pay for. OpenRent AI works with the provider accounts you already own.',
  },
  {
    icon: '{}',
    title: 'Open by design',
    desc: 'Providers are plain objects in a registry. Adding a model, an endpoint or our own future hosted provider is a small, readable change — not a platform migration.',
  },
  {
    icon: '◈',
    title: 'Honest monetisation',
    desc: 'Our paid Crypto Rental Pass is advertised ahead of launch and clearly labelled as a preview. No dark patterns, no fake checkout, no wallet prompts before it exists.',
  },
];

const ROADMAP = [
  {
    when: 'Now · live',
    title: 'Ephemeral BYOK chat',
    desc: 'The OpenRent AI chat modal is live with OpenAI, Anthropic, Google, Groq, Mistral, OpenRouter and custom OpenAI-compatible endpoints.',
    live: true,
  },
  {
    when: 'Next',
    title: 'OpenRent hosted provider',
    desc: 'Our own gateway so you can chat without a third-party API key. It plugs into the same modal and provider registry as every other provider.',
    live: false,
  },
  {
    when: 'Next',
    title: 'Crypto Rental Pass',
    desc: 'Rent pooled access to frontier models and settle in crypto, with Hedera (HBAR) as a supported payment option alongside BTC, ETH, USDT and USDC.',
    live: false,
  },
  {
    when: 'Later',
    title: 'Teams & private gateways',
    desc: 'Shared spend caps, organisation policies and private hosted endpoints — still ephemeral for every individual conversation by default.',
    live: false,
  },
];

const TEAM = [
  {
    name: 'Alex Vance',
    role: 'Founder & Product Lead',
    bio: 'Product engineer who spent years building developer tools and billing systems before deciding AI chat needed fewer accounts, not more.',
  },
  {
    name: 'Dr. Elena Rostova',
    role: 'Head of AI Platform',
    bio: 'PhD in computer science focused on model evaluation, provider interoperability and keeping prompt pipelines fast and boring.',
  },
  {
    name: 'Marcus Chen',
    role: 'Security & Privacy Engineer',
    bio: 'Application-security specialist who threat-models browser-side secrets, content security policy and payment flows before they ship.',
  },
  {
    name: 'Sarah Jenkins',
    role: 'Developer Experience',
    bio: 'Technical writer and developer advocate making sure adding a provider or reading the code takes minutes, not a support ticket.',
  },
];

export default function AboutUs() {
  const { openChat } = useChatModal();

  return (
    <div className="about-page-root">
      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <span className="badge badge-lime">About OpenRent AI</span>
          <h1>Renting AI should feel like opening a tab, not signing a contract.</h1>
          <p>
            OpenRent AI is a small, independent team rebuilding how people access frontier AI
            models: one clean modal, your own key, and conversations that end when you close the
            window.
          </p>
        </div>
      </section>

      {/* Story + stats */}
      <section className="section about-story-section">
        <div className="container">
          <div className="about-story">
            <div className="about-story-copy">
              <span className="badge badge-outline">Why we exist</span>
              <h2>The chat window should not own your history.</h2>
              <p>
                OpenRent started as an experiment in renting AI and human capacity on-chain. As we
                built it we noticed something simpler: people did not want another account, another
                wallet or another subscription — they wanted to talk to the best model for the job
                and move on.
              </p>
              <p>
                So we stripped it back. OpenRent AI now does one thing well: it opens a chat modal,
                uses the API key you already have, and forgets the conversation when you close it.
                The crypto rental pass we are building next extends the same idea to people who
                would rather pay in crypto than manage API keys.
              </p>
              <div className="about-story-actions">
                <button type="button" className="btn btn-lime" onClick={() => openChat()}>
                  Try the chat modal
                </button>
                <Link to="/contact" className="btn btn-outline">
                  Get in touch
                </Link>
              </div>
            </div>

            <div className="about-stats">
              {STATS.map((stat) => (
                <div key={stat.label} className="card about-stat">
                  <span className="about-stat-value font-mono">{stat.value}</span>
                  <span className="about-stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section values-section">
        <div className="container">
          <div className="section-header">
            <span className="badge badge-outline">Guiding principles</span>
            <h2>What we optimise for</h2>
            <p>Four rules that shape every product decision we make.</p>
          </div>

          <div className="grid-4 values-grid">
            {VALUES.map((value) => (
              <article key={value.title} className="card value-card">
                <span className="value-icon" aria-hidden="true">
                  {value.icon}
                </span>
                <h3>{value.title}</h3>
                <p>{value.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="section roadmap-section">
        <div className="container">
          <div className="section-header">
            <span className="badge badge-outline">Roadmap</span>
            <h2>Where OpenRent AI is going</h2>
            <p>Shipped today, next on the bench, and later — clearly separated.</p>
          </div>

          <div className="grid-4 roadmap-grid">
            {ROADMAP.map((item) => (
              <article key={item.title} className={`card roadmap-card ${item.live ? 'is-live' : ''}`}>
                <span className="roadmap-when font-mono">{item.when}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section team-section">
        <div className="container">
          <div className="section-header">
            <span className="badge badge-outline">The team</span>
            <h2>Small team, small surface area</h2>
            <p>Four people who believe the best AI product is the one that gets out of your way.</p>
          </div>

          <div className="grid-4 team-grid">
            {TEAM.map((member) => (
              <article key={member.name} className="card team-card">
                <span className="team-avatar" aria-hidden="true">
                  {member.name
                    .split(' ')
                    .map((part) => part[0])
                    .slice(0, 2)
                    .join('')}
                </span>
                <h3>{member.name}</h3>
                <span className="team-role">{member.role}</span>
                <p>{member.bio}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
