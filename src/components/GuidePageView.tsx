import React, { useState } from 'react';
import { TITLE_WORD_LOOKUP } from '../data/guides';
import { GuidePageData } from '../data/types';
import { ConverterWorkspace } from './ConverterWorkspace';
import { SectionIllustration } from './illustrations/SectionIllustration';

export interface GuidePageViewProps {
  guide: GuidePageData;
}

export const GuidePageView: React.FC<GuidePageViewProps> = ({ guide }) => {
  const [wordFilter, setWordFilter] = useState('');

  const filteredWords = TITLE_WORD_LOOKUP.filter(
    (entry) =>
      entry.word.toLowerCase().includes(wordFilter.toLowerCase()) ||
      entry.partOfSpeech.toLowerCase().includes(wordFilter.toLowerCase())
  );

  return (
    <>
      <section id="hero-tool" className="hero-section pattern-graph-bg">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <a href="/">Case Converted</a>
            <span aria-hidden="true">›</span>
            <a href="/sitemap/#platform-guides">Platform Guides</a>
            <span aria-hidden="true">›</span>
            <span aria-current="page">{guide.name}</span>
          </nav>

          <div className="hero-header-grid">
            <div>
              <div className="hero-eyebrow">
                <span className="hero-badge-dot" aria-hidden="true" />
                <span>Verified Stylebook &amp; Formula Reference</span>
              </div>
              <h1 className="hero-h1">{guide.h1}</h1>
              <p className="hero-summary">{guide.heroSubtitle}</p>
            </div>
          </div>

          <ConverterWorkspace defaultMode={guide.defaultMode} compact />
        </div>
      </section>

      <section id="examples" className="content-section">
        <div className="container section-grid">
          <div>
            <h2>Quick Answer &amp; Reference Summary</h2>
            <p className="answer-capsule">{guide.answerCapsule}</p>

            {guide.tables.map((tbl, idx) => (
              <div key={idx} className="table-wrap">
                <table className="data-table">
                  <caption className="sr-only">{tbl.caption}</caption>
                  <thead>
                    <tr>
                      {tbl.headers.map((h) => (
                        <th key={h}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {tbl.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td key={cIdx}>
                            {cIdx === 1 && cell.startsWith('=') ? <code>{cell}</code> : cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}
          </div>

          <SectionIllustration
            src={`/assets/img/flow-${guide.slug}.svg`}
            alt={`Before and after diagram for ${guide.name}`}
            caption={`Visual workflow: ${guide.beforeSample} converted cleanly to ${guide.afterSample}.`}
            width={640}
            height={320}
          />
        </div>
      </section>

      {guide.includeTitleLookup && (
        <section id="title-lookup" className="content-section">
          <div className="container">
            <h2>Interactive Tricky Title Words Lookup Table</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
              Filter by word ("on", "for", "with", "is") or part of speech to verify AP, APA, MLA,
              and Chicago capitalization instantly.
            </p>
            <div style={{ marginBottom: '0.85rem', maxWidth: '400px' }}>
              <label htmlFor="title-word-filter" className="sr-only">
                Filter tricky title words
              </label>
              <input
                id="title-word-filter"
                type="search"
                value={wordFilter}
                onChange={(e) => setWordFilter(e.target.value)}
                placeholder="Search a word (e.g. with, on, for, is)..."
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
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Word(s)</th>
                    <th>Part of Speech</th>
                    <th>AP &amp; APA</th>
                    <th>MLA &amp; Chicago</th>
                    <th>Rule Note</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredWords.map((item) => (
                    <tr key={item.word}>
                      <td><strong>{item.word}</strong></td>
                      <td>{item.partOfSpeech}</td>
                      <td>{item.apApa}</td>
                      <td>{item.mlaChicago}</td>
                      <td>{item.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      <section id="how-to" className="content-section">
        <div className="container section-grid">
          <div>
            <h2>Step-by-Step Workflow</h2>
            <ol className="steps-list prose-limit">
              {guide.howToSteps.map((s, i) => (
                <li key={i}>
                  <strong>{s.name}:</strong> {s.text}
                </li>
              ))}
            </ol>

            <h2 style={{ marginTop: '2rem' }}>Common Use Cases</h2>
            <div className="cards-grid">
              {guide.useCases.map((uc, i) => (
                <article key={i} className="info-card">
                  <h3>{uc.persona}</h3>
                  <p style={{ margin: 0, color: 'var(--text-secondary)' }}>{uc.description}</p>
                </article>
              ))}
            </div>
          </div>

          <SectionIllustration
            src={`/assets/img/steps-${guide.slug}.svg`}
            alt={`3-step illustrated guide for ${guide.name}`}
            caption={`Step-by-step visual guide for ${guide.name}.`}
            width={640}
            height={320}
          />
        </div>
      </section>

      <section id="faq" className="content-section">
        <div className="container section-grid">
          <div>
            <h2>Frequently Asked Questions</h2>
            <div className="faq-list">
              {guide.faqs.map((f, i) => (
                <details key={i} className="faq-item" open={i === 0}>
                  <summary>
                    <h3>{f.question}</h3>
                  </summary>
                  <p>{f.answer}</p>
                </details>
              ))}
            </div>
          </div>

          <SectionIllustration
            src={`/assets/img/faq-${guide.slug}.svg`}
            alt={`Frequently asked questions illustration for ${guide.name}`}
            caption={`Answers structured for Google AI Overviews and FAQPage JSON-LD.`}
            width={640}
            height={320}
          />
        </div>
      </section>

      <section id="related-tools" className="content-section">
        <div className="container">
          <h2>Related Converters &amp; In-Depth Blog Guides</h2>
          <div className="cards-grid cols-3">
            {guide.relatedToolPaths.map((t) => (
              <a key={t.path} href={t.path} className="info-card">
                <h3>{t.title}</h3>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
                  Open dedicated Case Converted tool →
                </span>
              </a>
            ))}
            {guide.relatedBlogPaths.map((b) => (
              <a key={b.path} href={b.path} className="info-card">
                <h3>{b.title}</h3>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
                  Read illustrated tutorial →
                </span>
              </a>
            ))}
          </div>

          <div className="contact-cta-box" style={{ marginTop: '1.75rem' }}>
            <div>
              <h3 style={{ margin: '0 0 0.25rem' }}>Get in Touch or Contribute a Guide</h3>
              <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                Questions or guest post pitches? Email{' '}
                <a href="mailto:mnumanbodla786@gmail.com">mnumanbodla786@gmail.com</a> or visit{' '}
                <a href="/write-for-us/">Write for Us</a>.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
              <a href="/write-for-us/" className="cta-btn">Write for Us →</a>
              <a href="/sitemap/" className="btn-secondary">HTML Sitemap</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
