import React from 'react';
import { BlogPostData } from '../data/types';
import { SectionIllustration } from './illustrations/SectionIllustration';

export interface BlogPostViewProps {
  post: BlogPostData;
}

export const BlogPostView: React.FC<BlogPostViewProps> = ({ post }) => {
  return (
    <article>
      <section id="hero-tool" className="hero-section pattern-graph-bg">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <a href="/">Case Converted</a>
            <span aria-hidden="true">›</span>
            <a href="/blog/">Blog</a>
            <span aria-hidden="true">›</span>
            <span aria-current="page">{post.category}</span>
          </nav>

          <h1 className="hero-h1">{post.h1}</h1>
          <p className="hero-summary">{post.heroSubtitle}</p>

          <div className="eeat-meta">
            <span className="eeat-pill">
              Reviewed by <a href="/about/#editorial-team">{post.authorName}</a>
            </span>
            <span className="eeat-pill">Updated: {post.dateModified}</span>
            <a href="/" className="btn-primary" style={{ textDecoration: 'none' }}>
              Try Live Case Converted Tool →
            </a>
          </div>

          <div style={{ marginTop: '1.25rem' }}>
            <SectionIllustration
              src={post.featuredImage}
              alt={post.featuredAlt}
              caption={`${post.h1} — Illustrated visual summary (${post.beforeSample} → ${post.afterSample}).`}
              width={1200}
              height={630}
              eager
            />
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="container prose-limit">
          <h2>Quick Answer Summary</h2>
          <p className="answer-capsule">{post.openingCapsule}</p>
        </div>
      </section>

      {post.sections.map((sec, idx) => (
        <section key={idx} className="content-section">
          <div className={idx === 0 ? 'container section-grid' : 'container prose-limit'}>
            <div className={idx === 0 ? 'prose-limit' : undefined}>
              <h2>{sec.h2}</h2>
              {sec.answerCapsule && <p className="answer-capsule">{sec.answerCapsule}</p>}
              {sec.paragraphs.map((p, pIdx) => (
                <p key={pIdx}>{p}</p>
              ))}
              {sec.listItems && (
                <ol className="steps-list">
                  {sec.listItems.map((li, lIdx) => (
                    <li key={lIdx}>{li}</li>
                  ))}
                </ol>
              )}
              {sec.codeSnippet && (
                <figure className="code-snippet-figure">
                  <pre className="code-block" data-language={sec.codeSnippet.language}>
                    <code>{sec.codeSnippet.code}</code>
                  </pre>
                  {sec.codeSnippet.caption && (
                    <figcaption className="text-muted text-sm">{sec.codeSnippet.caption}</figcaption>
                  )}
                </figure>
              )}
              {sec.table && (
                <div className="table-wrap">
                  <table className="data-table">
                    <caption className="sr-only">{sec.table.caption}</caption>
                    <thead>
                      <tr>
                        {sec.table.headers.map((h) => (
                          <th key={h}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {sec.table.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td key={cIdx}>{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {idx === 0 && (
              <SectionIllustration
                src={`/assets/img/flow-${post.slug}.svg`}
                alt={`Diagram illustrating ${post.h1}`}
                caption={`Example flow: ${post.beforeSample} → ${post.afterSample}.`}
                width={640}
                height={320}
              />
            )}
          </div>
        </section>
      ))}

      <section id="faq" className="content-section">
        <div className="container prose-limit">
          <h2>Frequently Asked Questions</h2>
          <div className="faq-list">
            {post.faqs.map((f, i) => (
              <details key={i} className="faq-item" open={i === 0}>
                <summary>
                  <h3>{f.question}</h3>
                </summary>
                <p>{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="related-tools" className="content-section">
        <div className="container">
          <h2>Recommended Case Converted Tools &amp; Next Steps</h2>
          <div className="cards-grid cols-3">
            {post.internalLinks.map((lnk) => (
              <a key={lnk.path} href={lnk.path} className="info-card">
                <h3>{lnk.label}</h3>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  {lnk.description}
                </span>
              </a>
            ))}
            <a href="/blog/" className="info-card">
              <h3>All 22 Illustrated Blog Guides</h3>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                Browse the complete Case Converted editorial library.
              </span>
            </a>
            <a href="/sitemap/" className="info-card">
              <h3>HTML &amp; XML Sitemap Directory</h3>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                Explore all 60+ Case Converted tools and guides.
              </span>
            </a>
          </div>

          <div className="contact-cta-box" style={{ marginTop: '1.75rem' }}>
            <div>
              <h3 style={{ margin: '0 0 0.25rem' }}>Get in Touch or Pitch an Article</h3>
              <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                Questions or guest contributions? Email{' '}
                <a href="mailto:mnumanbodla786@gmail.com">mnumanbodla786@gmail.com</a> or visit{' '}
                <a href="/write-for-us/">Write for Us</a>.
              </p>
            </div>
            <a href="/write-for-us/" className="cta-btn">Write for Us →</a>
          </div>
        </div>
      </section>
    </article>
  );
};
