import React from 'react';
import { TOOL_BY_SLUG } from '../data/tools';
import { ToolPageData } from '../data/types';
import { ConverterWorkspace, QuickLinkPill } from './ConverterWorkspace';
import { SectionIllustration } from './illustrations/SectionIllustration';

export interface ToolPageViewProps {
  tool: ToolPageData;
}

const DEFAULT_SWITCHER_PILLS: QuickLinkPill[] = [
  { label: 'lower case', href: '/lowercase-converter/', mode: 'lowercase' },
  { label: 'UPPER CASE', href: '/uppercase-converter/', mode: 'uppercase' },
  { label: 'Title Case', href: '/title-case-converter/', mode: 'title_case' },
  { label: 'Sentence case', href: '/sentence-case-converter/', mode: 'sentence_case' },
  { label: 'camelCase', href: '/camel-case-converter/', mode: 'camel_case' },
  { label: 'snake_case', href: '/snake-case-converter/', mode: 'snake_case' },
  { label: 'kebab-case', href: '/kebab-case-converter/', mode: 'kebab_case' },
  { label: 'Remove Formatting', href: '/remove-text-formatting/', mode: 'remove_formatting' },
];

export const ToolPageView: React.FC<ToolPageViewProps> = ({ tool }) => {
  const isHome = tool.canonicalPath === '/';
  const heroImgPath = `/assets/img/${tool.heroImgSlug}.svg`;
  const flowImgPath = `/assets/img/flow-${tool.sectionImgSlug}.svg`;
  const stepsImgPath = `/assets/img/steps-${tool.sectionImgSlug}.svg`;
  const useCasesImgPath = `/assets/img/usecases-${tool.sectionImgSlug}.svg`;
  const rulesImgPath = `/assets/img/rules-${tool.sectionImgSlug}.svg`;
  const faqImgPath = `/assets/img/faq-${tool.sectionImgSlug}.svg`;

  const relatedTools = tool.relatedToolSlugs
    .map((slug) => TOOL_BY_SLUG[slug])
    .filter((t): t is ToolPageData => Boolean(t));

  return (
    <>
      {/* SECTION 1: HERO FIRST-INTERACTION */}
      <section id="hero-tool" className="hero-section">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <a href="/">Case Converted</a>
            {!isHome && (
              <>
                <span aria-hidden="true">›</span>
                <a href={tool.siloAnchor}>{tool.silo}</a>
                <span aria-hidden="true">›</span>
                <span aria-current="page">{tool.name}</span>
              </>
            )}
          </nav>

          <div className="hero-header-grid">
            <div>
              <h1 className="hero-h1">{tool.h1}</h1>
              <p className="hero-summary">{tool.heroSubtitle}</p>
            </div>

            {/* Compact mobile badge beside H1 */}
            <img
              src={heroImgPath}
              alt={`Illustration of ${tool.primaryKeyword} getting text case converted instantly online`}
              width={56}
              height={44}
              loading="eager"
              className="hero-svg-mobile"
            />

            {/* Crisp desktop isometric vector beside H1 */}
            <img
              src={heroImgPath}
              alt={`Illustration of ${tool.primaryKeyword} getting text case converted instantly online`}
              width={240}
              height={140}
              loading="eager"
              className="hero-svg-desktop"
            />
          </div>

          <ConverterWorkspace
            defaultMode={tool.mode}
            switcherPills={DEFAULT_SWITCHER_PILLS.filter((p) => p.href !== tool.canonicalPath)}
          />
        </div>
      </section>

      {/* SECTION 2: BEFORE & AFTER EXAMPLES + 40-60 WORD ANSWER CAPSULE */}
      <section id="examples" className="content-section">
        <div className="container section-grid">
          <div>
            <h2>What Is {tool.name} &amp; Before/After Examples</h2>
            <p className="answer-capsule">{tool.answerCapsule}</p>
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Input Text</th>
                    <th>Case Converted Output</th>
                    <th>Practical Note</th>
                  </tr>
                </thead>
                <tbody>
                  {tool.examples.map((ex, i) => (
                    <tr key={i}>
                      <td>
                        <code>{ex.input}</code>
                      </td>
                      <td>
                        <code>{ex.output}</code>
                      </td>
                      <td>{ex.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <SectionIllustration
            src={flowImgPath}
            alt={`Before and after diagram of ${tool.name} case conversion example`}
            caption={`Visual transformation: raw input converted cleanly via ${tool.name}.`}
            width={640}
            height={320}
          />
        </div>
      </section>

      {/* SECTION 3: 3-STEP HOWTO */}
      <section id="how-to" className="content-section">
        <div className="container section-grid">
          <div>
            <h2>How to Get Your Case Converted in 3 Steps</h2>
            <ol className="steps-list prose-limit">
              {tool.howToSteps.map((step, i) => (
                <li key={i}>
                  <strong>{step.name}:</strong> {step.text}
                </li>
              ))}
            </ol>
            <p className="prose-limit" style={{ marginTop: '1rem', color: 'var(--text-secondary)' }}>
              Need to clean hidden HTML or smart quotes first? Run your copy through{' '}
              <a href="/remove-text-formatting/">Remove Text Formatting</a> or check our{' '}
              <a href="/guides/title-capitalization-rules/">Title Capitalization Rules</a> reference.
            </p>
          </div>

          <SectionIllustration
            src={stepsImgPath}
            alt={`3-step illustrated guide to get text case converted with ${tool.name}`}
            caption={`Three-step workflow: paste text, apply ${tool.name}, and copy or export.`}
            width={640}
            height={320}
          />
        </div>
      </section>

      {/* SECTION 4: 6 PERSONA USE CASES */}
      <section id="use-cases" className="content-section">
        <div className="container">
          <div className="section-grid">
            <div>
              <h2>Who Uses {tool.name}? Real-World Use Cases</h2>
              <div className="cards-grid">
                {tool.useCases.map((uc, i) => (
                  <article key={i} className="info-card">
                    <h3>{uc.persona}</h3>
                    <p style={{ margin: 0, color: 'var(--text-secondary)' }}>{uc.description}</p>
                  </article>
                ))}
              </div>
            </div>

            <SectionIllustration
              src={useCasesImgPath}
              alt={`Use cases illustration for developers, students, and writers using ${tool.name}`}
              caption={`Common workflows across engineering, spreadsheets, essays, and social media.`}
              width={640}
              height={320}
            />
          </div>
        </div>
      </section>

      {/* SECTION 5: RULES & COMPARISON TABLE */}
      <section id="rules-matrix" className="content-section">
        <div className="container section-grid">
          <div>
            <h2>{tool.rulesHeading}</h2>
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>{tool.rulesColumns[0]}</th>
                    <th>{tool.rulesColumns[1]}</th>
                    <th>{tool.rulesColumns[2]}</th>
                  </tr>
                </thead>
                <tbody>
                  {tool.rulesRows.map((row, i) => (
                    <tr key={i}>
                      <td>
                        <strong>{row.dimension}</strong>
                      </td>
                      <td>{row.primaryValue}</td>
                      <td>{row.comparisonValue}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <SectionIllustration
            src={rulesImgPath}
            alt={`Capitalization rules diagram comparing ${tool.name} standards`}
            caption={`Quick syntax and style guide comparison for ${tool.name}.`}
            width={640}
            height={320}
          />
        </div>
      </section>

      {/* SECTION 6: CLIENT-SIDE PRIVACY & WEB WORKER PERFORMANCE */}
      <section id="privacy-tech" className="content-section">
        <div className="container section-grid">
          <div className="prose-limit">
            <h2>Client-Side Speed, Unicode Safety &amp; Zero-Upload Privacy</h2>
            <p>
              Every transformation inside <strong>Case Converted</strong> executes 100% locally in
              your browser using pure JavaScript and Unicode-aware case mapping. Your pasted emails,
              contracts, .env keys, and manuscripts are never transmitted to any backend server or
              logged by analytics.
            </p>
            <p>
              For massive documents exceeding <strong>50,000 characters</strong>, the editor
              automatically offloads processing to a dedicated background Web Worker (
              <code>caseWorker.js</code>) so typing, scrolling, and Interaction to Next Paint (INP)
              stay fast under 50ms on both desktop and mobile browsers.
            </p>
          </div>

          <SectionIllustration
            src="/assets/img/privacy-shield.svg"
            alt="100% client-side local browser privacy illustration for Case Converted tool"
            caption="Zero server uploads: all text transformations remain inside your browser."
            width={640}
            height={320}
          />
        </div>
      </section>

      {/* SECTION 7: FAQ ACCORDION */}
      <section id="faq" className="content-section">
        <div className="container section-grid">
          <div>
            <h2>Frequently Asked Questions About {tool.name}</h2>
            <div className="faq-list">
              {tool.faqs.map((item, i) => (
                <details key={i} className="faq-item" open={i === 0}>
                  <summary>
                    <h3>{item.question}</h3>
                  </summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>

          <SectionIllustration
            src={faqImgPath}
            alt={`Frequently asked questions illustration about ${tool.primaryKeyword}`}
            caption={`Direct answers mapped to FAQPage structured data for ${tool.name}.`}
            width={640}
            height={320}
          />
        </div>
      </section>

      {/* SECTION 8: RELATED TOOLS + GUIDES + BLOGS + SITEMAP */}
      <section id="related-tools" className="content-section">
        <div className="container">
          <div className="section-grid">
            <div>
              <h2>Explore Related Converters, Guides &amp; Tutorials</h2>
              <p style={{ color: 'var(--text-secondary)' }}>
                Continue your workflow with sibling converters, platform guides, or browse our{' '}
                <a href="/sitemap/">complete HTML &amp; XML sitemap directory</a>.
              </p>

              <div className="cards-grid">
                {relatedTools.map((rel) => (
                  <a key={rel.canonicalPath} href={rel.canonicalPath} className="info-card">
                    <h3>{rel.name}</h3>
                    <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                      {rel.heroSubtitle}
                    </span>
                  </a>
                ))}
                {tool.relatedGuidePaths.map((g) => (
                  <a key={g.path} href={g.path} className="info-card">
                    <h3>{g.title}</h3>
                    <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                      {g.summary}
                    </span>
                  </a>
                ))}
                {tool.relatedBlogPaths.map((b) => (
                  <a key={b.path} href={b.path} className="info-card">
                    <h3>{b.title}</h3>
                    <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                      {b.summary}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <SectionIllustration
              src="/assets/img/ecosystem-hub.svg"
              alt="Connected Case Converted tool suite and internal workflow illustration"
              caption="Hub-and-spoke ecosystem linking core converters, developer cases, guides, and blog posts."
              width={640}
              height={320}
            />
          </div>
        </div>
      </section>
    </>
  );
};
