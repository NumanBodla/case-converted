import React from 'react';
import { SectionIllustration } from './illustrations/SectionIllustration';

export const WriteForUsView: React.FC = () => {
  return (
    <>
      <section id="hero-tool" className="hero-section pattern-graph-bg">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <a href="/">Case Converted</a>
            <span aria-hidden="true">›</span>
            <span aria-current="page">Write for Us</span>
          </nav>

          <div className="hero-header-grid">
            <div>
              <div className="hero-eyebrow">
                <span className="hero-badge-dot" aria-hidden="true" />
                <span>Guest Contributors • Developers • Typography Editors</span>
              </div>
              <h1 className="hero-h1">Write for Us — Contribute to Case Converted</h1>
              <p className="hero-summary">
                Share practical tutorials on text formatting, AP/MLA/Chicago capitalization rules,
                Excel/Word productivity, or string manipulation in Python, JavaScript, SQL, and
                Java. Pitch us directly at{' '}
                <a href="mailto:mnumanbodla786@gmail.com">mnumanbodla786@gmail.com</a>.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="overview" className="content-section">
        <div className="container section-grid">
          <div className="prose-limit">
            <h2>Editorial Guidelines &amp; Accepted Topics</h2>
            <p className="answer-capsule">
              Case Converted publishes actionable, verified guides covering digital letter casing,
              typography stylebooks, spreadsheet formulas, Unicode text processing, and developer
              naming conventions. Send your article outline or finished draft to{' '}
              <a href="mailto:mnumanbodla786@gmail.com">mnumanbodla786@gmail.com</a> with 2–3 sample
              links and a brief author bio.
            </p>
            <div className="cards-grid">
              <article className="info-card">
                <h3>Office &amp; Spreadsheet Guides</h3>
                <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
                  Excel, Google Sheets, Microsoft Word, PowerPoint, and Canva text cleanup workflows.
                </p>
              </article>
              <article className="info-card">
                <h3>Developer String Guides</h3>
                <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
                  Locale-safe casing, regex, and naming standards across Python, JS, SQL, Java, and C++.
                </p>
              </article>
              <article className="info-card">
                <h3>Editorial &amp; Style Rules</h3>
                <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
                  AP, MLA, Chicago, APA, resume capitalization, and accessibility comparisons.
                </p>
              </article>
              <article className="info-card">
                <h3>Strict Topic Focus</h3>
                <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
                  Articles must relate strictly to text letter casing, formatting, or developer typography.
                </p>
              </article>
            </div>
          </div>

          <SectionIllustration
            src="/assets/img/privacy-shield.svg"
            alt="Case Converted editorial quality and privacy standards illustration"
            caption="All guest contributions are reviewed for accuracy against Unicode and stylebook standards."
            width={640}
            height={320}
          />
        </div>
      </section>

      <section id="get-in-touch" className="content-section">
        <div className="container">
          <div className="contact-cta-box">
            <div>
              <h2 style={{ margin: '0 0 0.35rem' }}>Pitch Your Article or Get in Touch</h2>
              <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
                Email your topic idea, outline, or partnership inquiry directly to{' '}
                <strong>
                  <a href="mailto:mnumanbodla786@gmail.com">mnumanbodla786@gmail.com</a>
                </strong>
                .
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
              <a
                href="mailto:mnumanbodla786@gmail.com?subject=Write%20for%20Case%20Converted%20Pitch"
                className="cta-btn"
              >
                Email mnumanbodla786@gmail.com →
              </a>
              <a href="/blog/" className="btn-secondary">
                Browse Existing 22 Guides
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
