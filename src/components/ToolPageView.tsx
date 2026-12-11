import React from 'react';
import { ALL_BLOG_POSTS } from '../data/blogs';
import { ALL_GUIDES } from '../data/guides';
import { ALL_TOOL_PAGES, TOOL_BY_SLUG } from '../data/tools';
import { CaseMode } from '../engine/caseConverters';
import { ToolPageData } from '../data/types';
import { ConverterWorkspace } from './ConverterWorkspace';
import { SectionIllustration } from './illustrations/SectionIllustration';

export interface ToolPageViewProps {
  tool: ToolPageData;
}

function getFormulaSpec(mode: CaseMode): {
  simpleFormula: string;
  excelFormula: string;
  jsFormula: string;
  pythonFormula: string;
} {
  switch (mode) {
    case 'lowercase':
      return {
        simpleFormula: 'Output = Lowercase(Input) — map every A–Z character code (+32 in ASCII) to a–z.',
        excelFormula: '=LOWER(A1)',
        jsFormula: 'text.toLowerCase()',
        pythonFormula: 'text.lower()',
      };
    case 'uppercase':
    case 'all_caps':
      return {
        simpleFormula: 'Output = Uppercase(Input) — map every a–z character code (-32 in ASCII) to A–Z.',
        excelFormula: '=UPPER(A1)',
        jsFormula: 'text.toUpperCase()',
        pythonFormula: 'text.upper()',
      };
    case 'capitalized_case':
      return {
        simpleFormula: 'Output = WordInitCap(Lowercase(Input)) — uppercase first letter after each word boundary.',
        excelFormula: '=PROPER(A1)',
        jsFormula: 'text.toLowerCase().replace(/\\b\\w/g, c => c.toUpperCase())',
        pythonFormula: 'text.title()',
      };
    case 'sentence_case':
      return {
        simpleFormula: 'Output = FirstCap(Lowercase(Input)) + PreservePronoun("I") + SmartPreserve(Acronyms).',
        excelFormula: '=UPPER(LEFT(A1,1))&LOWER(MID(A1,2,LEN(A1)))',
        jsFormula: 'toSentenceCase(text)',
        pythonFormula: 'text[:1].upper() + text[1:].lower()',
      };
    case 'camel_case':
      return {
        simpleFormula: 'Output = lower(word[0]) + Capitalize(word[1..n]) joined with zero separators.',
        excelFormula: '=LOWER(LEFT(SUBSTITUTE(PROPER(A1)," ",""),1))&MID(SUBSTITUTE(PROPER(A1)," ",""),2,999)',
        jsFormula: 'words.map((w,i) => i ? cap(w) : w.toLowerCase()).join("")',
        pythonFormula: 'words[0].lower() + "".join(w.capitalize() for w in words[1:])',
      };
    case 'snake_case':
      return {
        simpleFormula: 'Output = Lowercase(word[0..n]) joined by underscore "_".',
        excelFormula: '=LOWER(SUBSTITUTE(TRIM(A1)," ","_"))',
        jsFormula: 'words.map(w => w.toLowerCase()).join("_")',
        pythonFormula: '"_".join(w.lower() for w in words)',
      };
    case 'kebab_case':
      return {
        simpleFormula: 'Output = Lowercase(word[0..n]) joined by hyphen "-".',
        excelFormula: '=LOWER(SUBSTITUTE(TRIM(A1)," ","-"))',
        jsFormula: 'words.map(w => w.toLowerCase()).join("-")',
        pythonFormula: '"-".join(w.lower() for w in words)',
      };
    default:
      return {
        simpleFormula: 'Output = NormalizeTokens(Input) -> ApplyTargetCaseRule(Tokens) -> JoinCleanly.',
        excelFormula: '=PROPER(TRIM(A1))',
        jsFormula: 'convertText(input, mode, titleStyle)',
        pythonFormula: 're.sub(r"\\s+", " ", text).strip()',
      };
  }
}

export const ToolPageView: React.FC<ToolPageViewProps> = ({ tool }) => {
  const isHome = tool.canonicalPath === '/';
  const flowImgPath = `/assets/img/flow-${tool.sectionImgSlug}.svg`;
  const stepsImgPath = `/assets/img/steps-${tool.sectionImgSlug}.svg`;
  const useCasesImgPath = `/assets/img/usecases-${tool.sectionImgSlug}.svg`;
  const rulesImgPath = `/assets/img/rules-${tool.sectionImgSlug}.svg`;
  const faqImgPath = `/assets/img/faq-${tool.sectionImgSlug}.svg`;

  const relatedTools = tool.relatedToolSlugs
    .map((slug) => TOOL_BY_SLUG[slug])
    .filter((t): t is ToolPageData => Boolean(t));

  const formulas = getFormulaSpec(tool.mode);

  return (
    <>
      {/* 1. HERO SECTION (Pattern Graph BG + Transparent Hero SVG) */}
      <section id="hero-tool" className="hero-section pattern-graph-bg">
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
              <div className="hero-eyebrow">
                <span className="hero-badge-dot" aria-hidden="true" />
                <span>0ms Browser Engine • Zero Uploads • Web Worker Ready</span>
              </div>
              <h1 className="hero-h1">{tool.h1}</h1>
              <p className="hero-summary">{tool.heroSubtitle}</p>
            </div>
          </div>

          <ConverterWorkspace defaultMode={tool.mode} />
        </div>
      </section>

      {/* 2. OVERVIEW & EXAMPLES */}
      <section id="examples" className="content-section">
        <div className="container section-grid">
          <div>
            <h2>Overview &amp; Before/After Examples for {tool.name}</h2>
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

      {/* 3. BENEFITS */}
      <section id="benefits" className="content-section pattern-graph-bg">
        <div className="container">
          <h2>Key Benefits of Using {tool.name}</h2>
          <div className="cards-grid cols-4">
            <article className="info-card">
              <h3>Instant 0ms Conversion</h3>
              <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
                Original input stays preserved while your converted output updates live in one click.
              </p>
            </article>
            <article className="info-card">
              <h3>Smart Punctuation &amp; Acronyms</h3>
              <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
                Normalizes noisy mixed-case typos while preserving known brands like NASA and iPhone.
              </p>
            </article>
            <article className="info-card">
              <h3>Web Worker Scale (&gt;50K Chars)</h3>
              <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
                Large documents offload automatically to <code>caseWorker.js</code> so typing never lags.
              </p>
            </article>
            <article className="info-card">
              <h3>Copy, Share &amp; .TXT Export</h3>
              <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
                Export clean UTF-8 files, share via client-side URL hash, or copy with <code>Alt+C</code>.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 4. GUIDE (3-STEP HOWTO) */}
      <section id="how-to" className="content-section">
        <div className="container section-grid">
          <div>
            <h2>Step-by-Step Guide: How to Get Your Case Converted</h2>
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
              <a href="/guides/title-capitalization-rules/">Title Capitalization Rules</a> and{' '}
              <a href="/guides/excel-case-converter/">Excel Case Guide</a>.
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

      {/* 5. FORMULA & SIMPLE FORMULA */}
      <section id="formula" className="content-section">
        <div className="container">
          <h2>Formula &amp; Simple Formula for {tool.name}</h2>
          <div className="formula-pill-card">
            <p style={{ margin: 0 }}>
              <strong>Simple Formula:</strong> {formulas.simpleFormula}
            </p>
          </div>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Environment</th>
                  <th>Production Formula / Snippet</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Excel &amp; Google Sheets</strong></td>
                  <td><code>{formulas.excelFormula}</code></td>
                </tr>
                <tr>
                  <td><strong>JavaScript / TypeScript</strong></td>
                  <td><code>{formulas.jsFormula}</code></td>
                </tr>
                <tr>
                  <td><strong>Python 3</strong></td>
                  <td><code>{formulas.pythonFormula}</code></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 6. ACCURACY & DETAILS */}
      <section id="accuracy" className="content-section">
        <div className="container prose-limit">
          <h2>Accuracy, Unicode Details &amp; Edge-Case Handling</h2>
          <p>
            Case Converted validates every transformation against the{' '}
            <strong>Unicode Standard (SpecialCasing.txt)</strong>, AP Stylebook, MLA 9th Edition,
            Chicago Manual of Style (18th Ed.), and APA 7th Edition. Word statistics strip combining
            diacritics and zero-width characters so Unicode outputs, <code>snake_case</code>, and{' '}
            <code>camelCase</code> report exact visible word counts.
          </p>
          <p>
            Noisy mixed-case inputs like <code>hELLo wORLD</code> are normalized into whole words
            before joining developer identifiers, preventing accidental mid-word splits while keeping
            genuine <code>camelCase</code> humps intact.
          </p>
        </div>
      </section>

      {/* 7. RELATIONSHIPS & RULES MATRIX */}
      <section id="rules-matrix" className="content-section">
        <div className="container section-grid">
          <div>
            <h2>{tool.rulesHeading}</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
              Understand how {tool.name} relates to sibling casing standards and when to switch
              modes.
            </p>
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
            caption={`Relationships and syntax rules comparison for ${tool.name}.`}
            width={640}
            height={320}
          />
        </div>
      </section>

      {/* 8. APPLICATIONS (USE CASES) */}
      <section id="use-cases" className="content-section">
        <div className="container section-grid">
          <div>
            <h2>Applications &amp; Real-World Use Cases for {tool.name}</h2>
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
            caption={`Practical applications across engineering, spreadsheets, essays, and social media.`}
            width={640}
            height={320}
          />
        </div>
      </section>

      {/* 9. SECURITY & CLIENT-SIDE PRIVACY */}
      <section id="privacy-tech" className="content-section">
        <div className="container section-grid">
          <div className="prose-limit">
            <h2>Security, Client-Side Speed &amp; Zero-Upload Privacy</h2>
            <p>
              Every conversion inside <strong>Case Converted</strong> executes 100% locally in your
              browser. Your pasted emails, contracts, <code>.env</code> keys, and manuscripts are
              never transmitted to any backend server or logged by analytics.
            </p>
            <p>
              For documents exceeding <strong>50,000 characters</strong>, processing shifts to{' '}
              <code>caseWorker.js</code> so Interaction to Next Paint (INP) stays under 50ms,
              protected by strict <code>Content-Security-Policy</code> and{' '}
              <code>X-Content-Type-Options: nosniff</code> headers.
            </p>
          </div>

          <SectionIllustration
            src="/assets/img/privacy-shield.svg"
            alt="100% client-side local browser privacy illustration for Case Converted tool"
            caption="Zero server uploads: all text transformations stay inside your browser."
            width={640}
            height={320}
          />
        </div>
      </section>

      {/* 10. FAQ's */}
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

      {/* 11. MORE CASE CONVERTERS & UTILITIES (INTERNAL LINKING GROWTH) */}
      <section id="related-tools" className="content-section">
        <div className="container">
          <div className="section-grid">
            <div>
              <h2>More Case Converters, Platform Guides &amp; Tutorials</h2>
              <p style={{ color: 'var(--text-secondary)' }}>
                Explore sibling converters, platform guides, or browse our{' '}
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

          {isHome && (
            <div style={{ marginTop: '2rem' }}>
              <h3>Complete Case Converted Tools &amp; Guides Directory</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                Direct internal links to every converter, platform guide, and editorial resource:
              </p>
              <div className="chip-scroll-row">
                {ALL_TOOL_PAGES.map((t) => (
                  <a key={t.canonicalPath} href={t.canonicalPath} className="mode-chip">
                    {t.name}
                  </a>
                ))}
                {ALL_GUIDES.map((g) => (
                  <a key={g.canonicalPath} href={g.canonicalPath} className="mode-chip">
                    {g.name}
                  </a>
                ))}
                <a href="/blog/" className="mode-chip">
                  Blog Hub (22 Guides)
                </a>
                {ALL_BLOG_POSTS.slice(0, 6).map((b) => (
                  <a key={b.canonicalPath} href={b.canonicalPath} className="mode-chip">
                    {b.h1}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 12. GET IN TOUCH & WRITE FOR US */}
      <section id="get-in-touch" className="content-section">
        <div className="container">
          <div className="contact-cta-box">
            <div>
              <h2 style={{ margin: '0 0 0.3rem' }}>Get in Touch or Write for Us</h2>
              <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
                Have a feature request, bug report, or guest tutorial pitch? Reach us at{' '}
                <a href="mailto:mnumanbodla786@gmail.com">mnumanbodla786@gmail.com</a> or read our
                contributor guidelines.
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
              <a href="/write-for-us/" className="cta-btn">
                Write for Us →
              </a>
              <a href="/sitemap/" className="btn-secondary">
                Browse HTML Sitemap
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
