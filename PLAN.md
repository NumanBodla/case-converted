# Case Converted — Master Engineering, SEO, GEO & AISEO Implementation Plan

> **Primary Focus Keyword:** `case converted` (9,900/mo | KD 0%)  
> **Architecture:** React 19 + TypeScript + Vite (Client Hydration & Web Worker) + Node.js Static Pre-Renderer & Express Production Server  
> **Scope:** Homepage (`/`) + 32 Tool Pages (Silos 1–4) + 5 Platform/Rule Guides (Silo 5) + Blog Hub & 22 Illustrated Blog Posts (Silo 6) + `/sitemap/`, XML Sitemaps, `/robots.txt`, `/llms.txt`, `/llms-full.txt`, and `/about/`

---

## 1. Strategic & Visual Direction

### 1.1 Color Theme (Modern Dual-Theme System)
Rooted in Chapter 5 of the architecture blueprint with an upgraded high-contrast modern SaaS finish supporting both **Light Mode** and **Dark Mode** (`prefers-color-scheme` + persistent user toggle):

| Token | Light Mode | Dark Mode | Purpose |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#F8FAFC` (Soft Surface) | `#0B1026` (Midnight Indigo) | Page canvas |
| `--bg-surface` | `#FFFFFF` | `#111834` | Cards, editor workspace, panels |
| `--bg-surface-alt` | `#F1F5F9` | `#172042` | Pills, tables, code blocks |
| `--text-primary` | `#0F172A` (Slate Dark) | `#F8FAFC` | Headings & primary copy (≥ 7:1 contrast) |
| `--text-secondary` | `#475569` | `#94A3B8` | Subtitles, captions, metadata |
| `--brand-primary` | `#4F46E5` (Indigo Primary) | `#6366F1` | Primary CTA, active mode, focus rings |
| `--brand-accent` | `#0EA5E9` (Sky Accent) | `#38BDF8` | Highlights, prism beams, links |
| `--brand-success` | `#10B981` (Emerald Success) | `#34D399` | Copy confirmation, privacy shield, badges |
| `--border-subtle` | `#E2E8F0` | `#243056` | Card outlines, table borders |

### 1.2 Text-Based Brand Logo & Site Icon
- **Text-Based Logo (`BrandLogo`)**: Uses `<span>` (never `<h1>`, preserving the strict single-`<h1>` rule) combining an inline geometric `Aa` prism emblem (`28×28` SVG) with a two-tone text wordmark: **Case** (Slate/White bold) + **Converted** (Indigo-to-Sky gradient).
- **Site Icon (Favicon & App Icons)**:
  - `/favicon.svg` — scalable vector icon with rounded-square Indigo-Midnight badge and crisp `Aa` monogram + Sky prism accent.
  - `/assets/img/logo.svg` — `512×512` `ImageObject` brand logo referenced by Organization JSON-LD.
  - `/site.webmanifest` — PWA metadata with theme color `#4F46E5`.

---

## 2. Batch-by-Batch Execution Roadmap

### Batch 0 — Documentation & Governance (Current)
- [x] Read and analyze the 24-page Master Blueprint PDF.
- [ ] Create `PLAN.md`, `AGENTS.md`, `README.md`, and `CHANGELOG.md`.

### Batch 1 — Project Scaffold, Theme, Text Logo, Site Icon & Core Engine
- Initialize Node.js + React + TypeScript + Vite project (`package.json`, `tsconfig.json`, `vite.config.ts`).
- Build Light/Dark CSS design token system (`tokens.css`, `global.css`) with `100dvh` mobile-first hero budget, `44×44px` minimum touch targets, `16px` input font size (preventing iOS zoom), `env(safe-area-inset-bottom)` sticky mobile bar, and `2px` visible focus rings.
- Build `BrandLogo.tsx`, `favicon.svg`, `logo.svg`, and `site.webmanifest`.
- Implement the full client-side conversion engine (`src/engine/caseConverters.ts`) covering all 30+ modes across Silos 1–4, plus Undo/Redo history stack (`useHistory`), keyboard shortcuts (`Alt+L`, `Alt+U`, `Alt+T`, `Alt+C`), and `caseWorker.js` Web Worker for >50,000-character inputs.
- Add unit tests for every conversion mode and edge case (`vitest` / Node test runner).

### Batch 2 — 8-Section Page Template, Custom SVG Illustrations, JSON-LD & Homepage (`/`)
- Build shared `Layout` (Header with text logo, quick nav, theme toggle; 5-Zone Footer; Breadcrumbs).
- Build interactive `ConverterWorkspace` enforcing the **Hero First-Interaction Rule** (H1 + subtitle with target keyword + `case converted`, immediate textarea, live char/word/sentence/line counters, `.txt` upload/download, `aria-live="polite"` toast, sticky mobile action bar).
- Create the 8-Section Tool Page Anatomy (`Hero`, `Before/After Examples` with 40–60 word Answer Capsule, `3-Step HowTo`, `6–8 Persona Use Cases`, `Rules & Comparison Table`, `Client-Side Privacy & Speed`, `FAQ Accordion`, `Explore Related Converters`).
- Build deterministic SVG Illustration components & static SVG assets (`hero-*.svg`, `flow-*.svg`, `steps-*.svg`, `usecases-*.svg`, `rules-*.svg`, `privacy-shield.svg`, `faq-*.svg`, `ecosystem-hub.svg`) with explicit integer `width`/`height` (`CLS = 0`) and `<figure>`/`<figcaption>`.
- Build consolidated `@graph` JSON-LD generator (`Organization`, `WebSite`, `WebApplication`, `BreadcrumbList`, `FAQPage`, `HowTo`, `WebPage.speakable`, `BlogPosting`, `ImageObject`, `CollectionPage`).
- Launch Homepage (`/`) targeting `case converted` (1,400–1,800 words, entity disambiguation FAQ clarifying text casing vs. legal court dockets).

### Batch 3 — All 32 Dedicated Tool Pages (Silos 1–4)
- **Silo 1 (Core Text — 8 pages)**:
  `/lowercase-converter/`, `/uppercase-converter/`, `/all-caps-converter/`, `/title-case-converter/`, `/sentence-case-converter/`, `/capitalized-case-converter/`, `/toggle-case-converter/`, `/alternating-case-converter/`
- **Silo 2 (Dev Cases — 6 pages)**:
  `/camel-case-converter/`, `/pascal-case-converter/`, `/snake-case-converter/`, `/screaming-snake-case-converter/`, `/kebab-case-converter/`, `/dot-case-converter/`
- **Silo 3 (Clean & Code — 8 pages)**:
  `/remove-text-formatting/`, `/plain-text-converter/`, `/remove-spaces/`, `/remove-underscores/`, `/binary-code-translator/`, `/hex-to-text-converter/`, `/utf8-encoding/`, `/markdown-formatter/`
- **Silo 4 (Unicode & Fun — 10 pages)**:
  `/small-text-generator/`, `/superscript-generator/`, `/subscript-generator/`, `/strikethrough-text-generator/`, `/underline-text-generator/`, `/mirror-text-generator/`, `/upside-down-text-generator/`, `/invisible-text-generator/`, `/spongebob-case-converter/`, `/unicode-text-converter/`

### Batch 4 — Silo 5 Guides (5 Pages) + Silo 6 Blog Hub & 22 Illustrated Blog Posts
- **5 Platform & Rule Guides**:
  `/guides/excel-case-converter/`, `/guides/microsoft-word-case-converter/`, `/guides/programming-case-conversion/`, `/guides/title-capitalization-rules/`, `/guides/resume-capitalization-rules/`
  - Includes compact Hero interactive mini-converter, copyable Excel/Word/Code formula & shortcut tables, and an interactive 25-word Title Capitalization lookup table.
- **Blog Hub (`/blog/`)**:
  - Category filter pills (`Office & Productivity`, `Developer & Code`, `Style & Grammar`, `Social & Unicode`, `SEO & AI`), search input, Mini "Quick Case Converted" widget, and `hero-blog-hub.svg`.
- **22 Illustrated Blog Posts (`/blog/<slug>/`)**:
  - Custom `1200×630` featured illustration per post (SVG + `<picture>`/`<img>` with explicit dimensions), 40–60 word opening Answer Capsule, Question-Mirroring H2s, HTML tables, `<ol>` steps, E-E-A-T `Reviewed by` + `dateModified` badge, `BlogPosting` + `ImageObject` + `FAQPage` + `BreadcrumbList` JSON-LD, and 2–4 contextual internal links to Core Tool Pages.

### Batch 5 — Sitemaps, `robots.txt`, `llms.txt`, `llms-full.txt`, Node.js SSR & Verification
- Build `/sitemap/` HTML Directory Page with live search filter and embedded XML Sitemap & AI Specs card linking directly to `/sitemap.xml`, `/sitemap-tools.xml`, `/sitemap-guides.xml`, `/sitemap-blogs.xml`, `/llms.txt`, and `/robots.txt`.
- Build `/about/` Editorial & Engineering page supporting `Person` / `#editorial-team` schema.
- Build Node.js SSG & Feed Pipeline (`scripts/build-site.mjs`):
  - Pre-renders every canonical route to `dist/<route>/index.html` via React SSR (`renderToString`).
  - Generates `/sitemap.xml`, `/sitemap-tools.xml`, `/sitemap-guides.xml`, `/sitemap-blogs.xml`, `/robots.txt`, `/llms.txt`, and `/llms-full.txt`.
- Build Node.js production server (`server.mjs`) enforcing:
  - Trailing-slash 301 normalization (`/path` → `/path/`)
  - Security headers (`Content-Security-Policy`, `X-Content-Type-Options: nosniff`)
  - Clean `text/plain; charset=utf-8` serving for `/llms.txt` and `/llms-full.txt` and `application/xml` for sitemaps.
- Verify all unit tests, TypeScript checks, production build, prerendered HTML output, JSON-LD validity, zero homograph contamination, and live HTTP route checks.
