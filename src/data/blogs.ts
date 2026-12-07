import { BLOGS_PART_1 } from './blogsPart1';
import { BLOGS_PART_2 } from './blogsPart2';
import { BlogPostData } from './types';

export const ALL_BLOG_POSTS: BlogPostData[] = [...BLOGS_PART_1, ...BLOGS_PART_2];

export function getBlogByPath(canonicalPath: string): BlogPostData | undefined {
  return ALL_BLOG_POSTS.find((b) => b.canonicalPath === canonicalPath);
}
