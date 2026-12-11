import { describe, expect, it } from 'vitest';
import { ALL_BLOG_POSTS } from './blogs';
import { BLOGS_PART_1 } from './blogsPart1';
import { BLOGS_PART_2 } from './blogsPart2';
import { BlogPostData } from './types';

function countWords(text: string): number {
  return text
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

function collectPostText(post: BlogPostData): string {
  const parts: string[] = [
    post.h1,
    post.heroSubtitle,
    post.openingCapsule,
    ...post.sections.flatMap((sec) => [
      sec.h2,
      sec.answerCapsule ?? '',
      ...sec.paragraphs,
      ...(sec.listItems ?? []),
      ...(sec.table ? [sec.table.caption, ...sec.table.headers, ...sec.table.rows.flat()] : []),
      ...(sec.codeSnippet ? [sec.codeSnippet.caption ?? '', sec.codeSnippet.code] : []),
    ]),
    ...post.faqs.flatMap((faq) => [faq.question, faq.answer]),
  ];
  return parts.join(' ');
}

describe('Expanded Blog Catalog (+2000 words & alternative keyword coverage)', () => {
  const baselinePosts = [...BLOGS_PART_1, ...BLOGS_PART_2];

  it('keeps all 22 canonical blog posts intact', () => {
    expect(ALL_BLOG_POSTS).toHaveLength(22);
    const slugs = new Set(ALL_BLOG_POSTS.map((p) => p.slug));
    expect(slugs.size).toBe(22);
  });

  it('adds at least 2,000 extra words to every single blog post', () => {
    const failures: string[] = [];
    for (const post of ALL_BLOG_POSTS) {
      const base = baselinePosts.find((b) => b.slug === post.slug)!;
      const baseWords = countWords(collectPostText(base));
      const totalWords = countWords(collectPostText(post));
      const addedWords = totalWords - baseWords;
      if (addedWords < 2000) {
        failures.push(`${post.slug}: base=${baseWords}, total=${totalWords}, added=${addedWords}`);
      }
    }
    expect(failures).toEqual([]);
  });

  it('targets every declared alternative keyword inside each blog post body', () => {
    const missing: string[] = [];
    for (const post of ALL_BLOG_POSTS) {
      expect(post.alternativeKeywords && post.alternativeKeywords.length).toBeGreaterThanOrEqual(4);
      const renderedLower = collectPostText(post).toLowerCase();
      for (const kw of post.alternativeKeywords ?? []) {
        if (!renderedLower.includes(kw.toLowerCase())) {
          missing.push(`${post.slug} missing "${kw}"`);
        }
      }
    }
    expect(missing).toEqual([]);
  });

  it('strictly excludes homograph/negative terms across all 22 blog posts', () => {
    const forbidden = [
      'court docket',
      'docket status',
      'electronic filing',
      'catalytic converter',
      'transfer case',
      'berdan',
      'boxer primer',
      'ti nspire',
    ];
    for (const post of ALL_BLOG_POSTS) {
      const text = collectPostText(post).toLowerCase();
      for (const term of forbidden) {
        expect(text).not.toContain(term);
      }
    }
  });
});
