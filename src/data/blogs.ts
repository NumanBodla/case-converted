import { BLOGS_PART_1 } from './blogsPart1';
import { BLOGS_PART_2 } from './blogsPart2';
import { BLOG_ENRICHMENTS_1, BlogEnrichment } from './blogEnrichments1';
import { BLOG_ENRICHMENTS_2 } from './blogEnrichments2';
import { BLOG_ENRICHMENTS_3 } from './blogEnrichments3';
import { BLOG_ENRICHMENTS_4 } from './blogEnrichments4';
import { BlogPostData } from './types';

const ALL_BLOG_ENRICHMENTS: Record<string, BlogEnrichment> = {
  ...BLOG_ENRICHMENTS_1,
  ...BLOG_ENRICHMENTS_2,
  ...BLOG_ENRICHMENTS_3,
  ...BLOG_ENRICHMENTS_4,
};

function enrichBlogPost(post: BlogPostData): BlogPostData {
  const enrichment = ALL_BLOG_ENRICHMENTS[post.slug];
  if (!enrichment) {
    return post;
  }
  return {
    ...post,
    alternativeKeywords: enrichment.alternativeKeywords,
    sections: [...post.sections, ...enrichment.extraSections],
    faqs: [...post.faqs, ...enrichment.extraFaqs],
  };
}

export const ALL_BLOG_POSTS: BlogPostData[] = [...BLOGS_PART_1, ...BLOGS_PART_2].map(enrichBlogPost);

export function getBlogByPath(canonicalPath: string): BlogPostData | undefined {
  return ALL_BLOG_POSTS.find((b) => b.canonicalPath === canonicalPath);
}
