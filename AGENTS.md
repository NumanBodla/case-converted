# AGENTS.md — Engineering & Content Rules for Case Converted

This repository implements the **Case Converted** web application and SEO/GEO/AISEO architecture. Every agent or contributor modifying code, routes, content, or build scripts MUST follow these rules.

---

## 1. Non-Negotiable Architecture & SEO Rules

1. **Zero-Cannibalization URL Silos & Trailing Slashes**:
   - Every canonical route ends with a trailing slash `/` (e.g., `/lowercase-converter/`, `/guides/excel-case-converter/`, `/blog/how-to-get-text-case-converted/`).
   - Non-slash paths must 301-redirect to their trailing-slash equivalent in `server.mjs`.
   - Every keyword cluster maps to **one** canonical URL. Never duplicate primary target intent across two URLs.
   - All URLs remain ≤ 3 clicks deep from `/`.

2. **Hero First-Interaction Keyword Rule**:
   - Every page MUST place its exact primary target keyword (and `case converted` framing on `/` and core tool headers) inside `<section id="hero-tool">` above the fold.
   - Tool pages render the interactive converter immediately inside the Hero (`100dvh` budget on 375px mobile).
   - Guide and Blog pages render either a compact interactive mini-converter or a prominent "Try Live Case Converted Tool" CTA + Hero Illustration above the fold.

3. **Strict Semantic Heading Hierarchy**:
   - **Exactly ONE `<h1>` per page**, inside the Hero `<section>`.
   - **Zero skipped heading levels**: never jump from `<h2>` to `<h4>`.
   - Brand logos, navigation items, and footer column titles MUST use `<span>` or `<p>`, never `<h1>`–`<h6>`.
   - Format FAQ and How-To headings as natural user questions (Question-Mirroring `<h2>`/`<h3>`).

4. **8-Section Tool Page Anatomy (Every Section Illustrated)**:
   1. `#hero-tool` — Breadcrumbs + `<h1>` + converter + counters + upload/copy/download + `hero-{slug}.svg`
   2. `#examples` — 40–60 word Answer Capsule + Input → Output table + `flow-{slug}.svg`
   3. `#how-to` — 3-step `<ol>` mapped 1:1 to `HowTo` JSON-LD + `steps-{slug}.svg`
   4. `#use-cases` — 6–8 persona `<h3>` use cases + `usecases-{slug}.svg`
   5. `#rules-matrix` — HTML `<table>` comparing style guides / shortcuts / syntax + `rules-{slug}.svg`
   6. `#privacy-tech` — Zero-upload client-side & Web Worker explanation + `privacy-shield.svg`
   7. `#faq` — 5–7 `<details>`/`<summary>` Q&As mapped to `FAQPage` JSON-LD + `faq-{slug}.svg`
   8. `#related-tools` — 4 sibling tools + 2 guides + 2 blogs + `/sitemap/` link + `ecosystem-hub.svg`

5. **Illustration & CLS = 0.00 Mandate**:
   - Every content section and blog post MUST have a custom transparent-canvas geometric vector illustration (`<figure>` + `<figcaption>`). No stock photos.
   - Every `<img>` and `<svg>` MUST declare explicit integer `width` and `height` attributes.
   - Hero illustrations use `loading="eager"`; below-the-fold illustrations use `loading="lazy" decoding="async"`.
   - All Hero sections and Footer use `.pattern-graph-bg`.
   - Keep `/write-for-us/` (`mnumanbodla786@gmail.com`) and `/sitemap/` linked from the footer and page CTAs.

6. **GEO / AISEO Answer Capsules & Machine-Extractable Markup**:
   - Place a concise **40–60 word direct Answer Capsule** immediately under informational `<h2>` headings (CSS class `.answer-capsule` for `SpeakableSpecification`).
   - Use clean `<table>` (`<thead>`/`<tbody>`) for rules, formulas, and comparisons, and `<ol>` for step-by-step instructions.
   - Every page outputs ONE consolidated `<script type="application/ld+json">` using `@graph` and `@id` references.

7. **Homograph & Negative Keyword Exclusion (Critical Data Hygiene)**:
   - **"Case Converted" refers strictly to text letter-casing software and typography guides.**
   - NEVER generate pages, FAQs, or copy targeting legal/court docket statuses, automotive transfer/catalytic converters, firearms/ammo cases, calculator CAS, or unrelated fiction.
   - Maintain the entity disambiguation FAQ on `/` clarifying text letter casing vs. court filings.

---

## 2. Accessibility, Performance & Security Rules

- **WCAG 2.1 AA**:
  - ≥ 4.5:1 text contrast in both Light and Dark themes.
  - Minimum `44px × 44px` tap targets on mobile buttons/pills.
  - `16px` minimum textarea/input font size to prevent iOS Safari auto-zoom.
  - Visible `2px` focus rings on all interactive controls.
  - `aria-live="polite"` status region announcing conversion mode & word count (e.g., `"Text case converted to Title Case — 42 words"`).
  - Keyboard shortcuts: `Alt+L` (lowercase), `Alt+U` (UPPERCASE), `Alt+T` (Title Case), `Alt+C` (Copy output).
- **Large-Text Web Worker**:
  - When input length exceeds `50,000` characters, offload transformations to `caseWorker.js` so INP remains `< 50ms`.
- **Privacy & Security**:
  - 100% client-side text conversion. Never send or log user textarea contents to any backend or analytics service.
  - Serve `Content-Security-Policy` and `X-Content-Type-Options: nosniff` in `server.mjs`.

---

## 3. File Map & Conventions

- `src/engine/` — Pure TypeScript string/Unicode converters, Title Case engine (AP/MLA/Chicago/APA), and tests.
- `src/data/` — Structured typed registries for tools (`tools.ts`), guides (`guides.ts`), blog posts (`blogs.ts`), and navigation/silos.
- `src/seo/` — Consolidated `@graph` JSON-LD schema builder and meta tag resolver.
- `src/components/` — `BrandLogo`, `Layout`, `ConverterWorkspace`, `SectionIllustration`, `ToolPageView`, `GuidePageView`, `BlogPostView`.
- `scripts/` — Node.js SSG pre-renderer (`prerender.mjs`) and feed generator (`generate-feeds.mjs` for sitemaps, `robots.txt`, `llms.txt`, `llms-full.txt`).
- `server.mjs` — Node.js HTTP server for production static hosting with 301 trailing-slash normalization and security headers.

---

## 4. Verification Checklist Before Completing Any Batch

1. Run `npm test` (engine & SEO unit tests pass).
2. Run `npm run typecheck` (zero TypeScript errors).
3. Run `npm run build` (Vite bundle + Node.js SSG prerender + XML/LLM feed generation succeed).
4. Update `CHANGELOG.md` with completed items.
