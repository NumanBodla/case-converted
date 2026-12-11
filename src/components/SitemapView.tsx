import React, { useState } from 'react';
import { ALL_BLOG_POSTS } from '../data/blogs';
import { ALL_GUIDES } from '../data/guides';
import { SILO1_TOOLS, SILO2_TOOLS, SILO3_TOOLS, SILO4_TOOLS } from '../data/tools';

export const SitemapView: React.FC = () => {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();

  const matches = (label: string, path: string) =>
    !q || label.toLowerCase().includes(q) || path.toLowerCase().includes(q);

  return (
    <>
      <section id="hero-tool" className="hero-section pattern-graph-bg">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <a href="/">Case Converted</a>
            <span aria-hidden="true">›</span>
            <span aria-current="page">HTML Sitemap</span>
          </nav>

          <div className="hero-header-grid">
            <div>
              <h1 className="hero-h1">
                Case Converted HTML Sitemap — All Tools, Guides &amp; XML Sitemap
              </h1>
              <p className="hero-summary">
                Complete human-readable directory of every text case converter, developer naming
                utility, platform guide, 22 illustrated blog posts, and live XML sitemaps.
              </p>
            </div>
          </div>

          <div style={{ maxWidth: '480px', marginTop: '0.75rem' }}>
            <label htmlFor="sitemap-filter" className="sr-only">
              Filter sitemap URLs
            </label>
            <input
              id="sitemap-filter"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter tools, guides, or blog posts..."
              style={{
                width: '100%',
                minHeight: '44px',
                padding: '0.5rem 0.9rem',
                fontSize: '16px',
                borderRadius: '8px',
                border: '1px solid var(--border-strong)',
                background: 'var(--bg-surface)',
                color: 'var(--text-primary)',
              }}
            />
          </div>

          {/* Embedded XML Sitemap & AI Specs Banner (Chapter 10 Requirement) */}
          <aside className="xml-sitemap-callout" aria-label="XML Sitemap Directory">
            <h2 style={{ marginTop: 0 }}>Machine-Readable XML Sitemaps &amp; AI Specs</h2>
            <p>
              Search engines and automated crawlers can access our live XML sitemap index and LLM
              documentation directly:
            </p>
            <ul>
              <li>
                <a href="/sitemap.xml">Primary XML Sitemap Index (/sitemap.xml)</a>
              </li>
              <li>
                <a href="/sitemap-tools.xml">Case Converted Tool Pages XML (/sitemap-tools.xml)</a>
              </li>
              <li>
                <a href="/sitemap-guides.xml">Platform Guides XML (/sitemap-guides.xml)</a>
              </li>
              <li>
                <a href="/sitemap-blogs.xml">Blog Articles XML (/sitemap-blogs.xml)</a>
              </li>
              <li>
                <a href="/llms.txt">AI &amp; LLM Navigation File (/llms.txt)</a>
              </li>
              <li>
                <a href="/llms-full.txt">Full LLM Documentation Reference (/llms-full.txt)</a>
              </li>
              <li>
                <a href="/robots.txt">Robots Crawl Directives (/robots.txt)</a>
              </li>
            </ul>
          </aside>
        </div>
      </section>

      <section id="core-tools" className="content-section">
        <div className="container">
          <h2>1. Core Text Case Converters (Silo 1)</h2>
          <div className="cards-grid cols-4">
            <a href="/" className="info-card">
              <h3>Case Converted Homepage</h3>
              <span>/</span>
            </a>
            {SILO1_TOOLS.filter((t) => matches(t.name, t.canonicalPath)).map((t) => (
              <a key={t.canonicalPath} href={t.canonicalPath} className="info-card">
                <h3>{t.name}</h3>
                <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                  {t.canonicalPath}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="dev-cases" className="content-section">
        <div className="container">
          <h2>2. Developer Naming Converters (Silo 2)</h2>
          <div className="cards-grid cols-3">
            {SILO2_TOOLS.filter((t) => matches(t.name, t.canonicalPath)).map((t) => (
              <a key={t.canonicalPath} href={t.canonicalPath} className="info-card">
                <h3>{t.name}</h3>
                <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                  {t.canonicalPath}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="clean-code" className="content-section">
        <div className="container">
          <h2>3. Text Cleaning &amp; Code Translators (Silo 3)</h2>
          <div className="cards-grid cols-4">
            {SILO3_TOOLS.filter((t) => matches(t.name, t.canonicalPath)).map((t) => (
              <a key={t.canonicalPath} href={t.canonicalPath} className="info-card">
                <h3>{t.name}</h3>
                <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                  {t.canonicalPath}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="unicode-fun" className="content-section">
        <div className="container">
          <h2>4. Unicode &amp; Social Generators (Silo 4)</h2>
          <div className="cards-grid cols-4">
            {SILO4_TOOLS.filter((t) => matches(t.name, t.canonicalPath)).map((t) => (
              <a key={t.canonicalPath} href={t.canonicalPath} className="info-card">
                <h3>{t.name}</h3>
                <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                  {t.canonicalPath}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="platform-guides" className="content-section">
        <div className="container">
          <h2>5. Platform &amp; Capitalization Guides (Silo 5)</h2>
          <div className="cards-grid cols-3">
            {ALL_GUIDES.filter((g) => matches(g.name, g.canonicalPath)).map((g) => (
              <a key={g.canonicalPath} href={g.canonicalPath} className="info-card">
                <h3>{g.name}</h3>
                <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                  {g.canonicalPath}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="blog-articles" className="content-section">
        <div className="container">
          <h2>6. All 22 Illustrated Blog Guides (Silo 6)</h2>
          <div className="cards-grid cols-3">
            {ALL_BLOG_POSTS.filter((b) => matches(b.h1, b.canonicalPath)).map((b) => (
              <a key={b.canonicalPath} href={b.canonicalPath} className="info-card">
                <h3>{b.h1}</h3>
                <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                  {b.canonicalPath}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="company-pages" className="content-section">
        <div className="container">
          <h2>7. Editorial, Contributor &amp; Machine Spec Pages</h2>
          <div className="cards-grid cols-3">
            <a href="/write-for-us/" className="info-card">
              <h3>Write for Us</h3>
              <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                /write-for-us/ — mnumanbodla786@gmail.com
              </span>
            </a>
            <a href="/about/" className="info-card">
              <h3>About &amp; Editorial Standards</h3>
              <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                /about/
              </span>
            </a>
            <a href="/sitemap.xml" className="info-card">
              <h3>XML Sitemap Index</h3>
              <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                /sitemap.xml
              </span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
};
