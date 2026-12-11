import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT, 'dist');
const SSR_DIR = path.join(ROOT, 'dist-ssr');
const PUBLIC_DIR = path.join(ROOT, 'public');
const SITE_ORIGIN = 'https://www.caseconverted.online';
const TODAY = '2026-12-07';

function writeAsset(relPath, content) {
  const cleanRel = relPath.replace(/^\/+/, '');
  for (const baseDir of [DIST_DIR, PUBLIC_DIR]) {
    const fullPath = path.join(baseDir, cleanRel);
    fs.mkdirSync(path.dirname(fullPath), { recursive: true });
    fs.writeFileSync(fullPath, content, 'utf8');
  }
}

function buildUrlSetXml(paths, priority = '0.8', changefreq = 'weekly') {
  const entries = paths
    .map(
      (p) => `  <url>
    <loc>${SITE_ORIGIN}${p}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${p === '/' ? '1.0' : priority}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
}

async function main() {
  const ssrFiles = fs.readdirSync(SSR_DIR).filter((f) => f.endsWith('.js') || f.endsWith('.mjs'));
  if (ssrFiles.length === 0) {
    throw new Error('No SSR entry bundle found in dist-ssr/');
  }
  const ssrModule = await import(pathToFileURL(path.join(SSR_DIR, ssrFiles[0])).href);
  const {
    renderRoute,
    getAllCanonicalPaths,
    buildIllustrationSvg,
    HOMEPAGE_DATA,
    ALL_TOOL_PAGES,
    ALL_GUIDES,
    ALL_BLOG_POSTS,
  } = ssrModule;

  // 1. Generate all static transparent SVG illustration assets from single source of truth
  writeAsset(
    'assets/img/privacy-shield.svg',
    buildIllustrationSvg({ kind: 'privacy', title: '100% Client-Side Local Browser Privacy' })
  );
  writeAsset(
    'assets/img/ecosystem-hub.svg',
    buildIllustrationSvg({ kind: 'ecosystem', title: 'Case Converted Tool Ecosystem' })
  );
  writeAsset(
    'assets/img/hero-blog-hub.svg',
    buildIllustrationSvg({
      kind: 'hero',
      title: 'Case Converted Blog Hub',
      beforeText: 'raw draft text',
      afterText: 'Clean Guide',
      accentLabel: '22 Blogs',
    })
  );
  writeAsset(
    'assets/img/hero-sitemap.svg',
    buildIllustrationSvg({
      kind: 'hero',
      title: 'Case Converted Sitemap Directory',
      beforeText: '/sitemap/',
      afterText: '/sitemap.xml',
      accentLabel: '64 URLs',
    })
  );
  writeAsset(
    'assets/img/hero-write-for-us.svg',
    buildIllustrationSvg({
      kind: 'hero',
      title: 'Write for Case Converted',
      beforeText: 'article pitch',
      afterText: 'Published Guide',
      accentLabel: 'Write for Us',
    })
  );

  for (const tool of [HOMEPAGE_DATA, ...ALL_TOOL_PAGES]) {
    writeAsset(
      `assets/img/${tool.heroImgSlug}.svg`,
      buildIllustrationSvg({
        kind: 'hero',
        title: tool.name,
        beforeText: tool.beforeSample,
        afterText: tool.afterSample,
        accentLabel: tool.name,
      })
    );
    for (const kind of ['flow', 'steps', 'usecases', 'rules', 'faq']) {
      writeAsset(
        `assets/img/${kind}-${tool.sectionImgSlug}.svg`,
        buildIllustrationSvg({
          kind,
          title: `${tool.name} ${kind}`,
          beforeText: tool.beforeSample,
          afterText: tool.afterSample,
          accentLabel: tool.name,
        })
      );
    }
  }

  for (const guide of ALL_GUIDES) {
    writeAsset(
      `assets/img/${guide.imgSlug}.svg`,
      buildIllustrationSvg({
        kind: 'hero',
        title: guide.name,
        beforeText: guide.beforeSample,
        afterText: guide.afterSample,
        accentLabel: 'Platform Guide',
      })
    );
    for (const kind of ['flow', 'steps', 'faq']) {
      writeAsset(
        `assets/img/${kind}-${guide.slug}.svg`,
        buildIllustrationSvg({
          kind,
          title: `${guide.name} ${kind}`,
          beforeText: guide.beforeSample,
          afterText: guide.afterSample,
          accentLabel: guide.name,
        })
      );
    }
  }

  for (const post of ALL_BLOG_POSTS) {
    writeAsset(
      post.featuredImage,
      buildIllustrationSvg({
        kind: 'blog',
        title: post.h1,
        beforeText: post.beforeSample,
        afterText: post.afterSample,
        accentLabel: post.category,
      })
    );
    writeAsset(
      `assets/img/flow-${post.slug}.svg`,
      buildIllustrationSvg({
        kind: 'flow',
        title: post.h1,
        beforeText: post.beforeSample,
        afterText: post.afterSample,
        accentLabel: post.category,
      })
    );
  }

  // 2. Pre-render every canonical route into dist/<route>/index.html
  const templateHtml = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf8');
  const allPaths = getAllCanonicalPaths();

  for (const routePath of allPaths) {
    const { html, headTags } = renderRoute(routePath);
    const rendered = templateHtml
      .replace('<!--ssr-head-->', headTags)
      .replace('<!--ssr-outlet-->', html);

    const outDir =
      routePath === '/' ? DIST_DIR : path.join(DIST_DIR, routePath.replace(/^\/|\/$/g, ''));
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), rendered, 'utf8');
  }

  // 3. Write XML Sitemap Index + Sub-Sitemaps
  const sitemapIndexXml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${SITE_ORIGIN}/sitemap-tools.xml</loc>
    <lastmod>${TODAY}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${SITE_ORIGIN}/sitemap-guides.xml</loc>
    <lastmod>${TODAY}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${SITE_ORIGIN}/sitemap-blogs.xml</loc>
    <lastmod>${TODAY}</lastmod>
  </sitemap>
</sitemapindex>
`;
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapIndexXml, 'utf8');

  const toolPaths = [
    '/',
    ...ALL_TOOL_PAGES.map((t) => t.canonicalPath),
    '/sitemap/',
    '/write-for-us/',
    '/about/',
  ];
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap-tools.xml'), buildUrlSetXml(toolPaths, '0.9'), 'utf8');

  const guidePaths = ALL_GUIDES.map((g) => g.canonicalPath);
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap-guides.xml'), buildUrlSetXml(guidePaths, '0.8'), 'utf8');

  const blogPaths = ['/blog/', ...ALL_BLOG_POSTS.map((b) => b.canonicalPath)];
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap-blogs.xml'), buildUrlSetXml(blogPaths, '0.7'), 'utf8');

  // 4. Write robots.txt
  const robotsTxt = `User-agent: *
Allow: /
Disallow: /api/
Disallow: /_next/
Disallow: /*?q=

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Google-Extended
Allow: /

Sitemap: ${SITE_ORIGIN}/sitemap.xml
`;
  fs.writeFileSync(path.join(DIST_DIR, 'robots.txt'), robotsTxt, 'utf8');

  // 5. Write llms.txt
  const llmsTxt = `# Case Converted

> Case Converted is a fast, 100% client-side online text case converter and formatting suite. Users get text case converted instantly between lowercase, UPPERCASE, ALL CAPS, Title Case (AP, MLA, Chicago, APA), Sentence case, camelCase, PascalCase, snake_case, kebab-case, and plain text without uploading data to any server.

Note: "Case Converted" refers exclusively to digital text letter-casing software utilities and typography guides (not legal court docket statuses).

## Core Text Case Converters
- [Case Converted Homepage Tool](${SITE_ORIGIN}/): All-in-one instant online case converter for uppercase, lowercase, title case, and sentence case.
${ALL_TOOL_PAGES.filter((t) => t.silo === 'Core Text')
  .map((t) => `- [${t.name}](${SITE_ORIGIN}${t.canonicalPath}): ${t.heroSubtitle}`)
  .join('\n')}

## Developer & Naming Convention Converters
${ALL_TOOL_PAGES.filter((t) => t.silo === 'Dev Cases')
  .map((t) => `- [${t.name}](${SITE_ORIGIN}${t.canonicalPath}): ${t.heroSubtitle}`)
  .join('\n')}

## Text Cleaning, Encoding & Unicode Utilities
${ALL_TOOL_PAGES.filter((t) => t.silo === 'Clean & Code' || t.silo === 'Unicode & Fun')
  .map((t) => `- [${t.name}](${SITE_ORIGIN}${t.canonicalPath}): ${t.heroSubtitle}`)
  .join('\n')}

## Platform Guides & Capitalization Standards
${ALL_GUIDES.map((g) => `- [${g.name}](${SITE_ORIGIN}${g.canonicalPath}): ${g.heroSubtitle}`).join('\n')}

## Sitemaps, Editorial & Contact
- [HTML Sitemap](${SITE_ORIGIN}/sitemap/): Complete human-readable directory of tools, guides, and 22+ blog posts.
- [XML Sitemap Index](${SITE_ORIGIN}/sitemap.xml): Machine-readable XML sitemap index.
- [Write for Us](${SITE_ORIGIN}/write-for-us/): Guest contributor guidelines and contact (mnumanbodla786@gmail.com).
- [Full LLM Documentation](${SITE_ORIGIN}/llms-full.txt): Extended markdown reference containing full capitalization rules, formulas, and FAQs.
`;
  fs.writeFileSync(path.join(DIST_DIR, 'llms.txt'), llmsTxt, 'utf8');

  // 6. Auto-generate llms-full.txt
  const fullChunks = [
    llmsTxt,
    '\n---\n\n# Extended Tool Reference & FAQs\n',
    ...[HOMEPAGE_DATA, ...ALL_TOOL_PAGES].map(
      (t) => `## ${t.name} (${SITE_ORIGIN}${t.canonicalPath})
${t.answerCapsule}

### Key FAQs
${t.faqs.map((f) => `- **${f.question}** ${f.answer}`).join('\n')}
`
    ),
    '\n---\n\n# Platform Guides & Rules\n',
    ...ALL_GUIDES.map(
      (g) => `## ${g.h1} (${SITE_ORIGIN}${g.canonicalPath})
${g.answerCapsule}

${g.tables
  .map(
    (tbl) =>
      `### ${tbl.caption}\n| ${tbl.headers.join(' | ')} |\n| ${tbl.headers
        .map(() => '---')
        .join(' | ')} |\n${tbl.rows.map((r) => `| ${r.join(' | ')} |`).join('\n')}`
  )
  .join('\n\n')}
`
    ),
    '\n---\n\n# 22 Illustrated Blog Guides\n',
    ...ALL_BLOG_POSTS.map(
      (b) => `## ${b.h1} (${SITE_ORIGIN}${b.canonicalPath})
${b.openingCapsule}
`
    ),
  ];
  fs.writeFileSync(path.join(DIST_DIR, 'llms-full.txt'), fullChunks.join('\n'), 'utf8');

  console.log(`Built ${allPaths.length} pre-rendered HTML pages, XML sitemaps, robots.txt, llms.txt, and llms-full.txt.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
