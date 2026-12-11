import React from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './App';
import { ALL_BLOG_POSTS } from './data/blogs';
import { ALL_GUIDES } from './data/guides';
import { ALL_TOOL_PAGES, HOMEPAGE_DATA } from './data/tools';
import { buildIllustrationSvg } from './illustrations/svgGenerator';
import { getAllCanonicalPaths, resolvePageMeta } from './seo/pageMeta';
import { SITE_ORIGIN } from './seo/schemaBuilder';

export {
  ALL_BLOG_POSTS,
  ALL_GUIDES,
  ALL_TOOL_PAGES,
  HOMEPAGE_DATA,
  buildIllustrationSvg,
  getAllCanonicalPaths,
  resolvePageMeta,
};

export function renderRoute(canonicalPath: string): {
  html: string;
  headTags: string;
  meta: ReturnType<typeof resolvePageMeta>;
} {
  const meta = resolvePageMeta(canonicalPath);
  const html = renderToString(
    <React.StrictMode>
      <App routePath={canonicalPath} />
    </React.StrictMode>
  );

  const canonicalUrl = `${SITE_ORIGIN}${meta.canonicalPath}`;
  const escapedTitle = meta.titleTag
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  const escapedDesc = meta.metaDescription
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;');

  const headTags = [
    `<title>${escapedTitle}</title>`,
    `<meta name="description" content="${escapedDesc}" />`,
    `<link rel="canonical" href="${canonicalUrl}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${escapedTitle}" />`,
    `<meta property="og:description" content="${escapedDesc}" />`,
    `<meta property="og:url" content="${canonicalUrl}" />`,
    `<script type="application/ld+json">${JSON.stringify(meta.jsonLd)}</script>`,
  ].join('\n    ');

  return { html, headTags, meta };
}
