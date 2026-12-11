import React from 'react';
import { SectionIllustration } from './illustrations/SectionIllustration';

export const AboutView: React.FC = () => {
  return (
    <>
      <section id="hero-tool" className="hero-section pattern-graph-bg">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <a href="/">Case Converted</a>
            <span aria-hidden="true">›</span>
            <span aria-current="page">About &amp; Editorial Standards</span>
          </nav>

          <h1 className="hero-h1">About Case Converted &amp; Editorial Standards</h1>
          <p className="hero-summary">
            Case Converted is a 100% client-side text letter-casing software utility and typography
            reference built around Unicode SpecialCasing, AP Stylebook, MLA 9th Ed., and Chicago
            Manual of Style standards.
          </p>
        </div>
      </section>

      <section id="editorial-team" className="content-section">
        <div className="container section-grid">
          <div className="prose-limit">
            <h2>Verification Standards &amp; Zero-Upload Privacy Architecture</h2>
            <p className="answer-capsule">
              Every capitalization rule and programming guide published by the Case Converted
              Editorial Team is verified against the Unicode Standard (SpecialCasing.txt), AP
              Stylebook, MLA 9th Edition, APA 7th Edition, and the Chicago Manual of Style (18th
              Edition). All conversions execute locally in your browser with zero server logging.
            </p>
            <p>
              <strong>Entity Disambiguation:</strong> Case Converted operates strictly as digital
              text letter-casing software and developer formatting documentation. It has no
              affiliation with legal court docket systems.
            </p>
            <p>
              Want to contribute a guide or report an issue? Visit{' '}
              <a href="/write-for-us/">Write for Us</a> or email{' '}
              <a href="mailto:mnumanbodla786@gmail.com">mnumanbodla786@gmail.com</a>.
            </p>
          </div>

          <SectionIllustration
            src="/assets/img/privacy-shield.svg"
            alt="Case Converted local privacy and editorial verification illustration"
            caption="100% browser-local execution and verified typography standards."
            width={640}
            height={320}
          />
        </div>
      </section>
    </>
  );
};
