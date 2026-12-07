# Changelog

All notable changes to the **Case Converted** project are documented in this file by implementation batch.

---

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
