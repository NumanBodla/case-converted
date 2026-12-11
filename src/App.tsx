import React, { useEffect } from 'react';
import { AboutView } from './components/AboutView';
import { BlogHubView } from './components/BlogHubView';
import { BlogPostView } from './components/BlogPostView';
import { GuidePageView } from './components/GuidePageView';
import { Layout } from './components/Layout';
import { SitemapView } from './components/SitemapView';
import { ToolPageView } from './components/ToolPageView';
import { WriteForUsView } from './components/WriteForUsView';
import { getBlogByPath } from './data/blogs';
import { getGuideByPath } from './data/guides';
import { HOMEPAGE_DATA, getToolByPath } from './data/tools';
import { normalizeCanonicalPath, resolvePageMeta } from './seo/pageMeta';

export interface AppProps {
  routePath: string;
}

export const App: React.FC<AppProps> = ({ routePath }) => {
  const canonicalPath = normalizeCanonicalPath(routePath);

  useEffect(() => {
    const meta = resolvePageMeta(canonicalPath);
    document.title = meta.titleTag;
  }, [canonicalPath]);

  const tool = getToolByPath(canonicalPath);
  const guide = getGuideByPath(canonicalPath);
  const blog = getBlogByPath(canonicalPath);

  let view: React.ReactNode;
  if (tool) {
    view = <ToolPageView tool={tool} />;
  } else if (guide) {
    view = <GuidePageView guide={guide} />;
  } else if (canonicalPath === '/blog/') {
    view = <BlogHubView />;
  } else if (blog) {
    view = <BlogPostView post={blog} />;
  } else if (canonicalPath === '/sitemap/') {
    view = <SitemapView />;
  } else if (canonicalPath === '/write-for-us/') {
    view = <WriteForUsView />;
  } else if (canonicalPath === '/about/') {
    view = <AboutView />;
  } else {
    view = <ToolPageView tool={HOMEPAGE_DATA} />;
  }

  return <Layout currentPath={canonicalPath}>{view}</Layout>;
};
