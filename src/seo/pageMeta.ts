import { ALL_BLOG_POSTS, getBlogByPath } from '../data/blogs';
import { ALL_GUIDES, getGuideByPath } from '../data/guides';
import { ALL_TOOL_PAGES, HOMEPAGE_DATA, getToolByPath } from '../data/tools';
import { buildJsonLdGraph } from './schemaBuilder';

export interface ResolvedPageMeta {
  canonicalPath: string;
  titleTag: string;
  metaDescription: string;
  jsonLd: Record<string, unknown>;
}

export function normalizeCanonicalPath(rawPath: string): string {
  const clean = rawPath.split('?')[0].split('#')[0] || '/';
  if (clean === '/') return '/';
  return clean.endsWith('/') ? clean : `${clean}/`;
}

export function getAllCanonicalPaths(): string[] {
  return [
    '/',
    ...ALL_TOOL_PAGES.map((t) => t.canonicalPath),
    ...ALL_GUIDES.map((g) => g.canonicalPath),
    '/blog/',
    ...ALL_BLOG_POSTS.map((b) => b.canonicalPath),
    '/sitemap/',
    '/write-for-us/',
    '/about/',
  ];
}

export function resolvePageMeta(rawPath: string): ResolvedPageMeta {
  const canonicalPath = normalizeCanonicalPath(rawPath);

  if (canonicalPath === '/') {
    return {
      canonicalPath,
      titleTag: HOMEPAGE_DATA.titleTag,
      metaDescription: HOMEPAGE_DATA.metaDescription,
      jsonLd: buildJsonLdGraph({
        canonicalPath,
        title: HOMEPAGE_DATA.h1,
        description: HOMEPAGE_DATA.metaDescription,
        pageType: 'home',
        breadcrumbs: [{ name: 'Case Converted', path: '/' }],
        howToName: 'How to Get Your Text Case Converted in 3 Steps',
        howToSteps: HOMEPAGE_DATA.howToSteps,
        faqs: HOMEPAGE_DATA.faqs,
        heroImagePath: `/assets/img/${HOMEPAGE_DATA.heroImgSlug}.svg`,
      }),
    };
  }

  const tool = getToolByPath(canonicalPath);
  if (tool) {
    return {
      canonicalPath,
      titleTag: tool.titleTag,
      metaDescription: tool.metaDescription,
      jsonLd: buildJsonLdGraph({
        canonicalPath,
        title: tool.name,
        description: tool.metaDescription,
        pageType: 'tool',
        breadcrumbs: [
          { name: 'Case Converted', path: '/' },
          { name: tool.silo, path: tool.siloAnchor },
          { name: tool.name, path: tool.canonicalPath },
        ],
        howToName: `How to Convert Text Using ${tool.name}`,
        howToSteps: tool.howToSteps,
        faqs: tool.faqs,
        heroImagePath: `/assets/img/${tool.heroImgSlug}.svg`,
      }),
    };
  }

  const guide = getGuideByPath(canonicalPath);
  if (guide) {
    return {
      canonicalPath,
      titleTag: guide.titleTag,
      metaDescription: guide.metaDescription,
      jsonLd: buildJsonLdGraph({
        canonicalPath,
        title: guide.h1,
        description: guide.metaDescription,
        pageType: 'guide',
        breadcrumbs: [
          { name: 'Case Converted', path: '/' },
          { name: 'Platform Guides', path: '/sitemap/#platform-guides' },
          { name: guide.name, path: guide.canonicalPath },
        ],
        howToName: guide.h1,
        howToSteps: guide.howToSteps,
        faqs: guide.faqs,
        heroImagePath: `/assets/img/${guide.imgSlug}.svg`,
      }),
    };
  }

  if (canonicalPath === '/blog/') {
    const titleTag = 'Case Converted Blog — Text Formatting, Code & Writing Guides';
    const metaDescription =
      'Browse 22 illustrated tutorials for Microsoft Word, Excel, Python, JavaScript, SQL, AP/MLA Title Case, Unicode fonts, and SEO URL casing.';
    return {
      canonicalPath,
      titleTag,
      metaDescription,
      jsonLd: buildJsonLdGraph({
        canonicalPath,
        title: titleTag,
        description: metaDescription,
        pageType: 'blog-hub',
        breadcrumbs: [
          { name: 'Case Converted', path: '/' },
          { name: 'Blog', path: '/blog/' },
        ],
      }),
    };
  }

  const blog = getBlogByPath(canonicalPath);
  if (blog) {
    return {
      canonicalPath,
      titleTag: blog.titleTag,
      metaDescription: blog.metaDescription,
      jsonLd: buildJsonLdGraph({
        canonicalPath,
        title: blog.h1,
        description: blog.metaDescription,
        pageType: 'blog-post',
        breadcrumbs: [
          { name: 'Case Converted', path: '/' },
          { name: 'Blog', path: '/blog/' },
          { name: blog.h1, path: blog.canonicalPath },
        ],
        faqs: blog.faqs,
        blogMeta: {
          headline: blog.h1,
          imagePath: blog.featuredImage,
          authorName: blog.authorName,
          datePublished: blog.datePublished,
          dateModified: blog.dateModified,
        },
      }),
    };
  }

  if (canonicalPath === '/sitemap/') {
    const titleTag = 'Case Converted HTML Sitemap — All Tools, Guides & XML Sitemap';
    const metaDescription =
      'Complete HTML sitemap directory for Case Converted tools, platform guides, 22 blog tutorials, XML sitemaps, robots.txt, and llms.txt.';
    const sitemapItems = getAllCanonicalPaths().map((p) => ({ name: p, path: p }));
    return {
      canonicalPath,
      titleTag,
      metaDescription,
      jsonLd: buildJsonLdGraph({
        canonicalPath,
        title: titleTag,
        description: metaDescription,
        pageType: 'sitemap',
        breadcrumbs: [
          { name: 'Case Converted', path: '/' },
          { name: 'HTML Sitemap', path: '/sitemap/' },
        ],
        sitemapItems,
      }),
    };
  }

  if (canonicalPath === '/write-for-us/') {
    const title = 'Write for Us — Contribute to Case Converted';
    const desc =
      'Contribute guest tutorials on text formatting, AP/MLA/Chicago capitalization, Excel/Word workflows, and string casing. Email mnumanbodla786@gmail.com.';
    return {
      canonicalPath: '/write-for-us/',
      titleTag: title,
      metaDescription: desc,
      jsonLd: buildJsonLdGraph({
        canonicalPath: '/write-for-us/',
        title,
        description: desc,
        pageType: 'write-for-us',
        breadcrumbs: [
          { name: 'Case Converted', path: '/' },
          { name: 'Write for Us', path: '/write-for-us/' },
        ],
      }),
    };
  }

  const aboutTitle = 'About Case Converted & Editorial Standards';
  const aboutDesc =
    'Learn about Case Converted zero-upload privacy architecture and verified AP, MLA, Chicago, and Unicode standards.';
  return {
    canonicalPath: '/about/',
    titleTag: aboutTitle,
    metaDescription: aboutDesc,
    jsonLd: buildJsonLdGraph({
      canonicalPath: '/about/',
      title: aboutTitle,
      description: aboutDesc,
      pageType: 'about',
      breadcrumbs: [
        { name: 'Case Converted', path: '/' },
        { name: 'About', path: '/about/' },
      ],
    }),
  };
}
