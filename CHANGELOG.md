# Changelog

All notable changes to the **Case Converted** project are documented in this file by implementation batch.

---

### Post-Release Updates (2026-12-09)
- **Blog Content Expansion (+2,000 Words & Alternative Keyword Targeting Across All 22 Articles)**:
  - Extended `BlogSection` and `BlogPostData` schemas (`src/data/types.ts`) with optional `codeSnippet` blocks and `alternativeKeywords` metadata, and updated `BlogPostView.tsx` to render `<pre className="code-block">` snippets and full-width editorial prose containers cleanly on sections after the hero flow diagram.
  - Created modular enrichment registries (`blogEnrichments1.ts`–`blogEnrichments4.ts`) merged inside `src/data/blogs.ts`, adding **2,000+ unique, topic-specific words per blog post** across structured Answer Capsules, comparison matrices, formulas/code examples, localization/accessibility playbooks, and expanded FAQ accordions targeting each article's alternative keyword clusters.
  - Added automated verification tests in `src/data/blogs.test.ts` validating that all 22 blog articles add ≥ 2,000 words over baseline, contain every target alternative keyword, and exclude homograph/negative terms.
- Removed the hero side/mobile illustration from `#hero-tool` on converter, guide, blog-hub, sitemap, and write-for-us pages so the primary converter workspace takes immediate focus at the top of the page.
- Moved `Write for Us` and `Sitemap` out of the top header navbar and integrated them cleanly into the footer directory and bottom bar alongside `Made with ❤️ by Numan`.

### Post-Release Updates (2026-12-07)
- **Mobile Responsiveness Fixes (320px–639px)**:
  - Prevented CSS grid horizontal overflow by adding `min-width: 0` on all grid children (`.hero-header-grid`, `.converter-io-grid`, `.section-grid`, `.cards-grid`, `.footer-grid`) and `overflow-x: clip` on `html, body`.
  - Fixed long mode labels (`SCREAMING_SNAKE_CASE`) and utility/sticky buttons (`Copy`, `Share`, `.TXT`, `Clear`) on narrow 320px–390px viewports with wrapping `minmax(0, 1fr)` grids and 2-column mobile `.utility-actions`.
  - Replaced tiny 56×44 mobile hero thumbnails with full-width readable `440×257` mobile illustrations placed neatly below the workspace so the converter remains above the fold on mobile.
  - Tightened mobile header spacing (`320px–480px`) and allowed long directory chip labels and table cells to wrap cleanly without horizontal page scroll.
- **Visual Alignment & Illustration Readability Fix**:
  - Equalized `.io-panel-header`, `.converter-textarea`, and `.stats-bar` heights inside `.converter-io-grid` (`align-items: stretch`, `flex: 1 1 auto`) so **Original Input** and **Converted Output** boxes align symmetrically at top and bottom.
  - Enlarged desktop Hero illustrations from `260×152` to `440×257` and expanded `.section-grid` to `1fr 1fr`, while enlarging SVG typography (`14px–28px`) across all transparent vector illustrations so every label is crisp and readable.
- **Porcelain-Violet-Teal Redesign, Transparent SVGs, Expanded Anatomy & Write for Us**:
  - Replaced dark-blue/black styling with a modern Warm Porcelain (`#FAF9F7`), Royal Violet (`#7C3AED`), Mint Teal (`#0D9488`), Warm Coral (`#F97316`), and Emerald (`#10B981`) dual-theme palette in `tokens.css` & `global.css`, paired with `.pattern-graph-bg` on all Hero sections, feature bands, and the Footer.
  - Converted all SVG illustrations (`svgGenerator.ts`, `favicon.svg`, `logo.svg`, `BrandLogo.tsx`) to transparent outer canvases (`fill="none"`) so diagrams float cleanly over pattern-graph backgrounds.
  - Expanded `ToolPageView.tsx` to cover Hero, Overview & Examples, Benefits, 3-Step Guide, Formula & Simple Formula (Excel/JS/Python), Accuracy & Unicode Details, Relationships & Rules Matrix, Applications, Security, FAQs, More Case Converters & Utilities, and Get in Touch, plus full internal directory links on `/` and contextual CTAs across Guides & Blogs.
  - Added `/write-for-us/` (`WriteForUsView.tsx`) featuring `mnumanbodla786@gmail.com`, updated `Layout.tsx` footer with Pattern Graph BG, HTML Sitemap link, Write for Us link, `mnumanbodla786@gmail.com`, and `Made with ❤️ by Numan`, and registered all **64 canonical routes** in `build-site.mjs`.
- **Modern UI, Tailwind CSS & Vercel Sitemap/Routing Fix**:
  - Installed `tailwindcss` and `@tailwindcss/vite` and upgraded the Hero & Converter Workspace with an animated geometric grid/aurora backdrop, pulsing live-engine status pill, glassmorphic card surfaces, smooth hover micro-animations, tabular live counters, **Try Sample** button, and **Use as Input** chaining button.
  - Upgraded all 9 vector SVG illustration templates (`hero`, `flow`, `steps`, `usecases`, `rules`, `privacy`, `faq`, `ecosystem`, and `1200×630` `blog` illustrations) in `src/illustrations/svgGenerator.ts` and `scripts/build-site.mjs` with layered gradients, dot-grid textures, window chrome, and glowing prism connectors.
  - Added `vercel.json` enforcing `buildCommand: "npm run build"`, `outputDirectory: "dist"`, `trailingSlash: true`, bare-to-`www` 301 redirect, XML/TXT `Content-Type` headers, and CSP headers so `/sitemap-guides.xml` and `/sitemap-blogs.xml` serve cleanly on Vercel for Google Search Console.
- **Round 2 Retest Fixes**:
  - Updated `getTextStats` (`caseConverters.ts`) to count visible Unicode words accurately (`small text`, `upside down`, `strikethrough`, `alternating case`, and `Unicode Bold` all count visible words properly using `\p{L}\p{N}` after stripping combining marks).
  - Synced live stats and status banner on every input edit, Undo/Redo, and Clear in `ConverterWorkspace.tsx` so stale word counts never persist.
  - Enhanced `stripFormattingToPlainText` (`caseConverters.ts`, `caseWorker.js`) to decode common HTML entities (`&amp;`, `&lt;`, `&gt;`, `&quot;`, `&#39;`, `&nbsp;`) and strip Markdown syntax (`**bold**`, `*italic*`, headings, links) while keeping `snake_case` identifiers safe.
  - Added explicit `aria-label="Toggle navigation menu"` to the mobile menu button in `Layout.tsx`.
- Updated canonical site origin across XML sitemaps, `robots.txt`, `llms.txt`, `llms-full.txt`, JSON-LD schemas, `<link rel="canonical">`, and `server.mjs` redirects to `https://www.caseconverted.online`.
- **P0 Engine & Worker Fixes (`caseConverters.ts`, `caseWorker.js`)**:
  - Fixed `splitIdentifierWords` so noisy/inverted mixed-case words (`hELLo`, `wORLD`, `tHIS`, `tEST`, `hElLo`) normalize cleanly instead of splitting on mid-word capitals, while preserving genuine `camelCase` / `PascalCase` / acronym boundaries (`userFirstName`, `HTMLParser`).
  - Stripped trailing/leading sentence punctuation before joining `snake_case`, `camelCase`, `PascalCase`, `kebab-case`, and `dot.case`.
  - Added Smart Preserve dictionary for known acronyms & brands (`NASA`, `iPhone`, `SEO`, `API`, `HTML`, `ChatGPT`, etc.) in `Sentence case` and `Title Case`, while normalizing ALL-CAPS minor words (`A`, `Of`) properly.
  - Updated `getTextStats` word counter to split on `_`, `-`, `.`, `/`, spaces, and `camelCase` humps so `snake_case` and `camelCase` outputs count words accurately.
- **P1 UX Fixes (`ConverterWorkspace.tsx`, `global.css`, `ToolPageView.tsx`)**:
  - Split Input and Output into separate side-by-side boxes so original input is never overwritten and output has its own Copy button and live stats.
  - Replaced horizontally scrolling mode rows with a unified wrapping modes layout (zero horizontal scroll at desktop width, zero duplicate mode buttons).
  - Added a working **Share** button (Web Share API with privacy-safe URL-hash fallback + clipboard copy) and mobile sticky Share control.
- Added Google Search Console `google-site-verification` meta tag and Google Tag (`GTM-M435XRQW`) to `<head>` in `index.html` (propagated to all 63 pre-rendered HTML routes).
- Updated `Content-Security-Policy` in `server.mjs` to allow `googletagmanager.com` and `google-analytics.com`.

## [1.0.0] — 2026-12-06

### Batch 0 — Planning & Project Governance
- Analyzed the 24-page *Case Converted — Master Developer & SEO / GEO / AISEO Architecture Blueprint* PDF.
- Created [`PLAN.md`](./PLAN.md), [`AGENTS.md`](./AGENTS.md), [`README.md`](./README.md), and [`CHANGELOG.md`](./CHANGELOG.md).

### Batch 1 — Scaffold, Modern Dual Theme, Text Logo, Site Icon & Core Engine
- Initialized React 19 + TypeScript + Vite + Vitest project (`package.json`, `tsconfig.json`, `vite.config.ts`, `index.html`).
- Implemented Light/Dark theme design system (`src/styles/tokens.css`, `src/styles/global.css`) using Indigo (`#4F46E5`), Sky (`#0EA5E9`), Emerald (`#10B981`), Slate Dark (`#0F172A`), and Soft Surface (`#F8FAFC`), with `100dvh` mobile hero budget, `44×44px` tap targets, `16px` textarea font, `2px` focus rings, and sticky mobile action bar.
- Created text-based `BrandLogo` (`src/components/BrandLogo.tsx` using `<span>`), SVG site icon (`public/favicon.svg`), `512×512` brand logo (`public/assets/img/logo.svg`), and `public/site.webmanifest`.
- Built client-side conversion engine (`src/engine/caseConverters.ts`) supporting 30+ modes, AP/MLA/Chicago/APA Title Case, Sentence Case with pronoun `"I"` preservation, Binary/Hex/UTF-8, and Unicode effects, plus dedicated Web Worker (`public/workers/caseWorker.js`) for inputs over 50,000 characters.
- Added Node.js production HTTP server (`server.mjs`) with 301 trailing-slash normalization, non-www canonical enforcement, `Content-Security-Policy`, and `X-Content-Type-Options: nosniff`.

### Batch 2 — 8-Section Page Anatomy, SVG Illustrations, JSON-LD & Homepage (`/`)
- Built shared `Layout`, `ConverterWorkspace` (Undo/Redo, `.txt` upload/download, `Alt+L`/`Alt+U`/`Alt+T`/`Alt+C` shortcuts, `aria-live="polite"` toast), and `SectionIllustration` (`CLS = 0.00`).
- Implemented consolidated `@graph` JSON-LD schema builder (`src/seo/schemaBuilder.ts`) and route metadata resolver (`src/seo/pageMeta.ts`).
- Built Homepage (`/`) targeting `case converted` with entity disambiguation FAQ (text letter casing vs. legal court dockets).

### Batch 3 — 32 Dedicated Tool Pages (Silos 1–4)
- Implemented 8 Silo 1 Core Text tools (`src/data/toolsSilo1.ts`), 6 Silo 2 Dev Cases (`src/data/toolsSilo2.ts`), 8 Silo 3 Clean & Code tools (`src/data/toolsSilo3.ts`), and 10 Silo 4 Unicode & Fun tools (`src/data/toolsSilo4.ts`) using `ToolPageView`.

### Batch 4 — 5 Platform/Rule Guides, Blog Hub & 22 Illustrated Blog Posts
- Implemented all 5 Platform & Capitalization Guides (`src/data/guides.ts`, `src/components/GuidePageView.tsx`) including the interactive Tricky Title Words Lookup Table.
- Implemented Blog Hub (`/blog/`, `src/components/BlogHubView.tsx`) with category filter pills & search, plus all 22 Illustrated Blog Posts (`src/data/blogsPart1.ts`, `src/data/blogsPart2.ts`, `src/components/BlogPostView.tsx`).

### Batch 5 — HTML/XML Sitemaps, `robots.txt`, `llms.txt`, `llms-full.txt`, Node.js SSR & Verification
- Built `/sitemap/` (`src/components/SitemapView.tsx`) with embedded links to `/sitemap.xml`, sub-sitemaps, `/llms.txt`, `/llms-full.txt`, and `/robots.txt`, plus `/about/` (`src/components/AboutView.tsx`).
- Built Node.js SSG & Feed pipeline (`scripts/build-site.mjs`) generating all vector illustration SVGs, pre-rendering all **63 canonical static HTML routes**, and generating `/sitemap.xml`, `/sitemap-tools.xml`, `/sitemap-guides.xml`, `/sitemap-blogs.xml`, `/robots.txt`, `/llms.txt`, and `/llms-full.txt`.
- Verified `npm test` (10/10 passing), `npm run typecheck` (0 errors), `npm run build` (63 pre-rendered routes), and `server.mjs` HTTP status, 301 redirect, and security headers.
