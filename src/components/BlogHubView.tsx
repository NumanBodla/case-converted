import React, { useState } from 'react';
import { ALL_BLOG_POSTS } from '../data/blogs';
import { BlogCategory } from '../data/types';
import { ConverterWorkspace } from './ConverterWorkspace';

const CATEGORIES: Array<'All' | BlogCategory> = [
  'All',
  'Office & Productivity',
  'Developer & Code',
  'Style & Grammar',
  'Social & Unicode',
  'SEO & AI',
];

export const BlogHubView: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | BlogCategory>('All');
  const [query, setQuery] = useState('');

  const filteredPosts = ALL_BLOG_POSTS.filter((post) => {
    const matchesCat = selectedCategory === 'All' || post.category === selectedCategory;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      post.h1.toLowerCase().includes(q) ||
      post.heroSubtitle.toLowerCase().includes(q) ||
      post.targetKeywords.some((k) => k.toLowerCase().includes(q));
    return matchesCat && matchesQuery;
  });

  return (
    <>
      <section id="hero-tool" className="hero-section pattern-graph-bg">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <a href="/">Case Converted</a>
            <span aria-hidden="true">›</span>
            <span aria-current="page">Blog</span>
          </nav>

          <div className="hero-header-grid">
            <div>
              <h1 className="hero-h1">
                Case Converted Blog — Text Formatting, Code &amp; Writing Guides
              </h1>
              <p className="hero-summary">
                22 illustrated step-by-step tutorials covering Excel, Microsoft Word, Python,
                JavaScript, SQL, AP/MLA Title Case rules, Unicode accessibility, and SEO URL casing.
              </p>
            </div>
          </div>

          <ConverterWorkspace defaultMode="title_case" compact />
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <h2>Browse All 22 Illustrated Case Conversion Articles</h2>
          <p className="answer-capsule">
            Every Case Converted blog guide includes a custom 1200×630 vector diagram, a direct
            40–60 word Answer Capsule, copyable code or spreadsheet formulas, and links directly to
            our zero-upload browser converters.
          </p>

          <div className="chip-scroll-row" role="group" aria-label="Filter articles by category">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`mode-chip ${selectedCategory === cat ? 'is-active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div style={{ margin: '1rem 0 1.25rem', maxWidth: '420px' }}>
            <label htmlFor="blog-search" className="sr-only">
              Search 22 blog guides
            </label>
            <input
              id="blog-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search tutorials (Word, Excel, Python, SQL, Title Case)..."
              style={{
                width: '100%',
                minHeight: '44px',
                padding: '0.5rem 0.85rem',
                fontSize: '16px',
                borderRadius: '8px',
                border: '1px solid var(--border-strong)',
                background: 'var(--bg-surface)',
                color: 'var(--text-primary)',
              }}
            />
          </div>

          <div className="cards-grid cols-3">
            {filteredPosts.map((post) => (
              <article key={post.canonicalPath} className="info-card">
                <a href={post.canonicalPath}>
                  <img
                    src={post.featuredImage}
                    alt={post.featuredAlt}
                    width={1200}
                    height={630}
                    loading="lazy"
                    decoding="async"
                    style={{ width: '100%', height: 'auto', borderRadius: '8px' }}
                  />
                </a>
                <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--brand-accent)' }}>
                  {post.category}
                </span>
                <h3>
                  <a href={post.canonicalPath}>{post.h1}</a>
                </h3>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  {post.heroSubtitle}
                </p>
              </article>
            ))}
          </div>
          <div className="contact-cta-box" style={{ marginTop: '2rem' }}>
            <div>
              <h3 style={{ margin: '0 0 0.25rem' }}>Want to Write for Case Converted?</h3>
              <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                Share tutorials on typography, spreadsheets, or developer formatting. Contact{' '}
                <a href="mailto:mnumanbodla786@gmail.com">mnumanbodla786@gmail.com</a>.
              </p>
            </div>
            <a href="/write-for-us/" className="cta-btn">Write for Us →</a>
          </div>
        </div>
      </section>
    </>
  );
};
