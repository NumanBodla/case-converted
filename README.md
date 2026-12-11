# Case Converted — Instant Online Text Case Converter

**Case Converted** is a 100% client-side, privacy-first text case conversion and developer formatting suite built with **React**, **TypeScript**, **Vite**, and a **Node.js** static pre-renderer & production server.

---

## Key Features

- **Zero-Latency Client-Side Engine + Web Worker**: Instant transformation across 30+ text, programming, cleaning, encoding, and Unicode modes—automatically offloading inputs over 50,000 characters to a dedicated Web Worker (`caseWorker.js`) to keep INP under 50ms.
- **Full Silo Coverage (60+ Indexable Pages)**:
  - **Homepage Hub (`/`)**: All-in-one instant converter targeting `case converted` with live counters, Undo/Redo, `.txt` upload/download, and keyboard shortcuts (`Alt+L`, `Alt+U`, `Alt+T`, `Alt+C`).
  - **Silo 1 — Core Text Converters**: Lowercase, Uppercase, All Caps, Title Case (AP/MLA/Chicago/APA), Sentence case, Capitalized/Proper Case, Toggle Case, Alternating Case.
  - **Silo 2 — Developer Naming Conventions**: `camelCase`, `PascalCase`, `snake_case`, `SCREAMING_SNAKE_CASE`, `kebab-case`, `dot.case`.
  - **Silo 3 — Text Cleaning & Encoding**: Remove Formatting, Plain Text, Remove Spaces, Remove Underscores, Binary Translator, Hex Converter, UTF-8 Encoder, Markdown Formatter.
  - **Silo 4 — Unicode & Social Generators**: Small Text, Superscript, Subscript, Strikethrough, Underline, Mirror Text, Upside Down Text, Invisible Character, SpongeBob Case, Unicode Text.
  - **Silo 5 — Platform & Style Guides**: Excel Case Guide, Microsoft Word Case Guide, Programming Case Guide, Title Capitalization Rules (with interactive 25-word lookup), Resume Capitalization Rules.
  - **Silo 6 — Blog Hub (`/blog/`) & 22 Illustrated Articles**: Deep-dive guides with `1200×630` featured vector illustrations and GEO Answer Capsules.
- **SEO, GEO & AISEO Ready**:
  - Pre-rendered static HTML for every canonical trailing-slash URL via Node.js SSR.
  - Consolidated `@graph` JSON-LD (`Organization`, `WebSite`, `WebApplication`, `BreadcrumbList`, `HowTo`, `FAQPage`, `SpeakableSpecification`, `BlogPosting`, `ImageObject`, `CollectionPage`).
  - HTML Sitemap (`/sitemap/`) with embedded links to `/sitemap.xml`, `/sitemap-tools.xml`, `/sitemap-guides.xml`, `/sitemap-blogs.xml`, `/robots.txt`, `/llms.txt`, and auto-generated `/llms-full.txt`.
- **Modern Porcelain-Violet-Teal Theme & Transparent Illustrations**:
  - Built with **Tailwind CSS v4**, architectural **Pattern Graph** backgrounds across all Heroes and Footer, lite shadows, smooth micro-animations, and transparent vector SVG illustrations (`CLS = 0.00`).
  - **64 Indexable Canonical Routes**: Homepage (`/`), 32 Tool Pages (Silos 1–4), 5 Platform/Rule Guides, Blog Hub (`/blog/`), 22 Illustrated Blog Posts, HTML Sitemap (`/sitemap/`), **Write for Us (`/write-for-us/` — `mnumanbodla786@gmail.com`)**, and About (`/about/`).
  - Footer includes HTML Sitemap, Write for Us, `mnumanbodla786@gmail.com`, and `Made with ❤️ by Numan`.

---

## Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Run unit tests & TypeScript check
npm test
npm run typecheck

# Build client bundle, SSR pre-render all 63 static HTML pages & generate sitemaps/llms.txt
npm run build

# Start Node.js production server (with 301 trailing-slash normalization & CSP headers)
npm start
```

---

## Project Documentation

- [`PLAN.md`](./PLAN.md) — Batch-by-batch engineering & SEO/GEO implementation plan
- [`AGENTS.md`](./AGENTS.md) — Strict architecture, heading, illustration, schema & hygiene rules
- [`CHANGELOG.md`](./CHANGELOG.md) — Batch-by-batch build log
