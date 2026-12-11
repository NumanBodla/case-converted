import { describe, expect, it } from 'vitest';
import { ALL_BLOG_POSTS } from '../data/blogs';
import { ALL_GUIDES } from '../data/guides';
import { ALL_TOOL_PAGES } from '../data/tools';
import { SITE_ORIGIN, buildJsonLdGraph } from './schemaBuilder';
import { getAllCanonicalPaths, resolvePageMeta } from './pageMeta';

describe('JSON-LD @graph Builder & Route Integrity', () => {
  it('uses canonical https://www.caseconverted.online domain', () => {
    expect(SITE_ORIGIN).toBe('https://www.caseconverted.online');
  });
  it('builds consolidated @graph with Organization, WebSite, WebApplication, and FAQPage for homepage', () => {
    const schema = buildJsonLdGraph({
      canonicalPath: '/',
      title: 'Case Converted — Instant Online Text Case Converter',
      description: 'Convert text case online.',
      pageType: 'home',
      breadcrumbs: [{ name: 'Case Converted', path: '/' }],
      faqs: [{ question: 'How does it work?', answer: 'Paste and click.' }],
    });
    const graph = schema['@graph'] as Array<Record<string, unknown>>;
    const types = graph.map((node) => node['@type']);
    expect(types).toContain('Organization');
    expect(types).toContain('WebSite');
    expect(types).toContain('WebApplication');
    expect(types).toContain('BreadcrumbList');
    expect(types).toContain('FAQPage');
    expect(types).toContain('DefinedTerm');
    expect(types).toContain('WebPage');
  });

  it('builds BlogPosting + ImageObject for blog articles', () => {
    const schema = buildJsonLdGraph({
      canonicalPath: '/blog/how-to-get-text-case-converted/',
      title: 'How to Get Text Case Converted Online Without Losing Formatting',
      description: 'Guide to getting text case converted.',
      pageType: 'blog-post',
      breadcrumbs: [
        { name: 'Case Converted', path: '/' },
        { name: 'Blog', path: '/blog/' },
        { name: 'Article', path: '/blog/how-to-get-text-case-converted/' },
      ],
      blogMeta: {
        headline: 'How to Get Text Case Converted Online Without Losing Formatting',
        imagePath: '/assets/blog/blog-01-case-converted.svg',
        authorName: 'Case Converted Editorial Team',
        datePublished: '2026-12-06',
        dateModified: '2026-12-06',
      },
    });
    const graph = schema['@graph'] as Array<Record<string, unknown>>;
    const post = graph.find((node) => node['@type'] === 'BlogPosting');
    expect(post).toBeDefined();
    expect((post?.image as Record<string, unknown>)['@type']).toBe('ImageObject');
  });

  it('enforces unique trailing-slash canonical URLs across all 64 routes and 22 blogs', () => {
    const paths = getAllCanonicalPaths();
    expect(ALL_TOOL_PAGES.length).toBe(32);
    expect(ALL_GUIDES.length).toBe(5);
    expect(ALL_BLOG_POSTS.length).toBe(22);
    expect(paths.length).toBe(64);
    expect(paths).toContain('/write-for-us/');
    expect(new Set(paths).size).toBe(paths.length);
    for (const p of paths) {
      expect(p.endsWith('/')).toBe(true);
      const meta = resolvePageMeta(p);
      expect(meta.canonicalPath).toBe(p);
      expect(meta.titleTag.length).toBeGreaterThan(10);
    }
  });
});
