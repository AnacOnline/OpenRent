import React, { useState } from 'react';
import '../Styles/Blog.css';

const ARTICLES = [
  {
    id: 1,
    title: 'Why we rebuilt OpenRent around your API key',
    tag: 'Product',
    date: 'Dec 12, 2026',
    readTime: '6 min read',
    author: 'Alex Vance',
    snippet:
      'We removed the wallet, the smart contracts and the sign-up wall. Here is what is left — and why a chat client should not need an account.',
  },
  {
    id: 2,
    title: 'Ephemeral by default: designing a chat that forgets you',
    tag: 'Privacy',
    date: 'Nov 28, 2026',
    readTime: '5 min read',
    author: 'Marcus Chen',
    snippet:
      'Every message in OpenRent AI lives in component state inside one modal. What happens on close, refresh and New chat — and why nothing touches a database.',
  },
  {
    id: 3,
    title: 'One modal, seven providers: notes from building aiClient.js',
    tag: 'Engineering',
    date: 'Nov 14, 2026',
    readTime: '8 min read',
    author: 'Dr. Elena Rostova',
    snippet:
      'OpenAI-compatible, Anthropic Messages and Gemini generateContent all speak different dialects. A single small client translates between them.',
  },
  {
    id: 4,
    title: 'Bring your own key: a practical guide to API key hygiene',
    tag: 'Guides',
    date: 'Oct 30, 2026',
    readTime: '7 min read',
    author: 'Marcus Chen',
    snippet:
      'Use restricted keys, set spend limits, never reuse a key across apps, and understand what a browser-only client can and cannot protect.',
  },
  {
    id: 5,
    title: 'Crypto Rental Pass: paying for pooled AI access with HBAR, BTC and stablecoins',
    tag: 'Crypto & Payments',
    date: 'Oct 16, 2026',
    readTime: '6 min read',
    author: 'Alex Vance',
    snippet:
      'The pass is not on sale yet. Here is the design we are exploring, why Hedera (HBAR) is a supported payment option, and what ships before any payment is collected.',
  },
  {
    id: 6,
    title: 'Prompting frontier models without overpaying',
    tag: 'Guides',
    date: 'Sep 25, 2026',
    readTime: '5 min read',
    author: 'Sarah Jenkins',
    snippet:
      'When to reach for a mini model, when to pay for reasoning, and how to compare real cost per finished task instead of price per million tokens.',
  },
];

const TAGS = ['all', 'Product', 'Privacy', 'Engineering', 'Guides', 'Crypto & Payments'];

const TAG_CLASS = {
  Product: 'badge-lime',
  Privacy: 'badge-cyan',
  Engineering: 'badge-indigo',
  Guides: 'badge-emerald',
  'Crypto & Payments': 'badge-amber',
};

export default function Blog() {
  const [selectedTag, setSelectedTag] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const query = searchQuery.trim().toLowerCase();

  const filteredArticles = ARTICLES.filter((article) => {
    const matchesTag = selectedTag === 'all' || article.tag === selectedTag;
    const matchesSearch =
      !query ||
      article.title.toLowerCase().includes(query) ||
      article.snippet.toLowerCase().includes(query) ||
      article.author.toLowerCase().includes(query) ||
      article.tag.toLowerCase().includes(query);
    return matchesTag && matchesSearch;
  });

  return (
    <div className="blog-page-root">
      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <span className="badge badge-lime">Journal</span>
          <h1>Notes on renting AI in the open</h1>
          <p>
            Product updates, privacy deep-dives and practical guides on using frontier models
            without subscriptions or stored history.
          </p>

          <div className="blog-search-wrap">
            <label htmlFor="blog-search" className="sr-only">
              Search articles
            </label>
            <input
              id="blog-search"
              type="search"
              placeholder="Search articles, topics or authors…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="form-input blog-search-input"
            />
          </div>

          <div className="blog-tags-row" role="group" aria-label="Filter articles by topic">
            {TAGS.map((tag) => (
              <button
                key={tag}
                type="button"
                className={`tag-btn ${selectedTag === tag ? 'active' : ''}`}
                onClick={() => setSelectedTag(tag)}
                aria-pressed={selectedTag === tag}
              >
                {tag === 'all' ? 'All articles' : tag}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Articles */}
      <section className="section blog-grid-section">
        <div className="container">
          {filteredArticles.length === 0 ? (
            <div className="card blog-empty">
              <h3>No articles match that search</h3>
              <p>Try a different keyword or clear the topic filter.</p>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedTag('all');
                }}
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid-3 blog-cards-grid">
              {filteredArticles.map((article) => (
                <article key={article.id} className="card blog-card">
                  <div className="blog-meta">
                    <span className={`badge ${TAG_CLASS[article.tag] || 'badge-outline'}`}>
                      {article.tag}
                    </span>
                    <span className="blog-readtime font-mono">{article.readTime}</span>
                  </div>
                  <h2 className="blog-title">{article.title}</h2>
                  <p className="blog-snippet">{article.snippet}</p>
                  <div className="blog-footer">
                    <span className="blog-author">By {article.author}</span>
                    <span className="blog-date font-mono">{article.date}</span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
