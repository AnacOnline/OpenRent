import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../Styles/Careers.css';

const JOBS = [
  {
    id: 'j1',
    title: 'Senior Frontend Engineer (React)',
    dept: 'Engineering',
    location: 'Remote (Worldwide)',
    type: 'Full-time',
    experience: '4+ years',
    desc: 'Own the ephemeral chat modal, the model catalog and the design system. You care about accessibility, clean state lifecycles and making a small client feel instant.',
  },
  {
    id: 'j2',
    title: 'AI Platform Engineer — Provider Adapters',
    dept: 'Engineering',
    location: 'Remote (Worldwide)',
    type: 'Full-time',
    experience: '4+ years',
    desc: 'Build and maintain provider integrations (OpenAI, Anthropic, Gemini and beyond), add streaming support and help shape the upcoming OpenRent hosted provider.',
  },
  {
    id: 'j3',
    title: 'Security & Privacy Engineer',
    dept: 'Security',
    location: 'Remote (Worldwide)',
    type: 'Full-time',
    experience: '5+ years',
    desc: 'Threat-model browser-side secrets, harden content security policy and design the safety model for future crypto payments and hosted keys.',
  },
  {
    id: 'j4',
    title: 'Payments & Crypto Partnerships',
    dept: 'Payments',
    location: 'Remote (Worldwide)',
    type: 'Full-time',
    experience: '3+ years',
    desc: 'Help design the Crypto Rental Pass, evaluate settlement rails — Hedera (HBAR), BTC, ETH and stablecoins — and line up launch partners before anything goes on sale.',
  },
  {
    id: 'j5',
    title: 'Developer Advocate & Technical Writer',
    dept: 'Growth',
    location: 'Remote (Worldwide)',
    type: 'Part-time or Full-time',
    experience: '2+ years',
    desc: 'Turn our code and roadmap into clear guides, articles and demos, and grow a community that wants to rent AI without lock-in.',
  },
];

const DEPTS = ['all', 'Engineering', 'Security', 'Payments', 'Growth'];

const PERKS = [
  {
    icon: '🌍',
    title: 'Remote-first',
    desc: 'Work from anywhere with flexible hours and an async-by-default rhythm.',
  },
  {
    icon: '🛠',
    title: 'Model & hardware budget',
    desc: 'A yearly stipend for the AI subscriptions, API credits and gear you prefer.',
  },
  {
    icon: '📚',
    title: 'Learning budget',
    desc: '$2,000 per year for courses, conferences and books — no approval maze.',
  },
  {
    icon: '↺',
    title: 'Ephemeral culture',
    desc: 'No standing meetings, no surveillance software, no bureaucracy for its own sake.',
  },
];

export default function Careers() {
  const [selectedDept, setSelectedDept] = useState('all');

  const filteredJobs =
    selectedDept === 'all' ? JOBS : JOBS.filter((job) => job.dept === selectedDept);

  return (
    <div className="careers-page-root">
      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <span className="badge badge-lime">Careers</span>
          <h1>Help rent the world&apos;s best AI models, without the lock-in.</h1>
          <p>
            We are a small remote team building a calm, private way to talk to frontier models.
            If you like small surfaces and sharp details, we would love to hear from you.
          </p>

          <div className="careers-filter" role="group" aria-label="Filter roles by team">
            {DEPTS.map((dept) => (
              <button
                key={dept}
                type="button"
                className={`filter-pill ${selectedDept === dept ? 'active' : ''}`}
                onClick={() => setSelectedDept(dept)}
                aria-pressed={selectedDept === dept}
              >
                {dept === 'all' ? 'All roles' : dept}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Openings */}
      <section className="section openings-section">
        <div className="container">
          {filteredJobs.length === 0 ? (
            <div className="card careers-empty">
              <h3>No open roles in this team right now</h3>
              <p>We still welcome speculative applications — tell us what you would build.</p>
            </div>
          ) : (
            <div className="openings-list">
              {filteredJobs.map((job) => (
                <article key={job.id} className="card job-card">
                  <div className="job-head">
                    <div>
                      <h3 className="job-title">{job.title}</h3>
                      <div className="job-meta">
                        <span className="job-chip is-dept">{job.dept}</span>
                        <span className="job-chip">📍 {job.location}</span>
                        <span className="job-chip">⏱ {job.type}</span>
                        <span className="job-chip">🎓 {job.experience}</span>
                      </div>
                    </div>
                    <Link to="/contact" className="btn btn-lime btn-sm job-apply">
                      Apply now ↗
                    </Link>
                  </div>
                  <p className="job-desc">{job.desc}</p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Perks */}
      <section className="section perks-section">
        <div className="container">
          <div className="section-header">
            <span className="badge badge-outline">Culture &amp; benefits</span>
            <h2>Why build with OpenRent AI</h2>
            <p>We value autonomy, craftsmanship and asynchronous collaboration.</p>
          </div>

          <div className="grid-4 perks-grid">
            {PERKS.map((perk) => (
              <article key={perk.title} className="card perk-card">
                <span className="perk-icon" aria-hidden="true">
                  {perk.icon}
                </span>
                <h3>{perk.title}</h3>
                <p>{perk.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
