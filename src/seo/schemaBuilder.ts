export const SITE_ORIGIN = 'https://www.caseconverted.online';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface HowToStepItem {
  name: string;
  text: string;
}

export interface SchemaBuildInput {
  canonicalPath: string;
  title: string;
  description: string;
  pageType: 'home' | 'tool' | 'guide' | 'blog-hub' | 'blog-post' | 'sitemap' | 'about' | 'write-for-us';
  breadcrumbs: BreadcrumbItem[];
  faqs?: FAQItem[];
  howToName?: string;
  howToSteps?: HowToStepItem[];
  heroImagePath?: string;
  blogMeta?: {
    headline: string;
    imagePath: string;
    authorName: string;
    datePublished: string;
    dateModified: string;
  };
  sitemapItems?: Array<{ name: string; path: string }>;
}

export function absoluteUrl(path: string): string {
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_ORIGIN}${normalized}`;
}

export function buildJsonLdGraph(input: SchemaBuildInput): Record<string, unknown> {
  const pageUrl = absoluteUrl(input.canonicalPath);
  const graph: Array<Record<string, unknown>> = [
    {
      '@type': 'Organization',
      '@id': `${SITE_ORIGIN}/#organization`,
      name: 'Case Converted',
      url: `${SITE_ORIGIN}/`,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_ORIGIN}/assets/img/logo.svg`,
        width: 512,
        height: 512,
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_ORIGIN}/#website`,
      url: `${SITE_ORIGIN}/`,
      name: 'Case Converted',
      publisher: { '@id': `${SITE_ORIGIN}/#organization` },
      potentialAction: {
        '@type': 'SearchAction',
        target: `${SITE_ORIGIN}/sitemap/?q={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl}#breadcrumb`,
      itemListElement: input.breadcrumbs.map((b, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: b.name,
        item: absoluteUrl(b.path),
      })),
    },
  ];

  if (input.pageType === 'home' || input.pageType === 'tool') {
    graph.push({
      '@type': 'WebApplication',
      '@id': `${pageUrl}#webapp`,
      name: input.title,
      url: pageUrl,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Any',
      browserRequirements: 'Requires JavaScript. Works on Chrome, Safari, Edge, Firefox.',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      featureList: [
        'Uppercase to Lowercase Converter',
        'Title Case (AP/MLA/Chicago/APA)',
        'Sentence Case Converter',
        'camelCase, PascalCase, snake_case, kebab-case',
        'Remove Text Formatting & Plain Text',
        '100% Client-Side Privacy',
      ],
      screenshot: absoluteUrl(input.heroImagePath || '/assets/img/hero-case-converted.svg'),
    });
  }

  if (input.pageType === 'home') {
    graph.push({
      '@type': 'DefinedTerm',
      '@id': `${SITE_ORIGIN}/#term`,
      name: 'Case Converted',
      description:
        'Digital text letter-casing software utility and typography formatting process converting strings between lowercase, uppercase, title case, sentence case, and programming naming conventions.',
    });
  }

  if (input.howToSteps && input.howToSteps.length > 0) {
    graph.push({
      '@type': 'HowTo',
      '@id': `${pageUrl}#howto`,
      name: input.howToName || `How to Convert Text Using ${input.title}`,
      step: input.howToSteps.map((step, idx) => ({
        '@type': 'HowToStep',
        position: idx + 1,
        name: step.name,
        text: step.text,
      })),
    });
  }

  if (input.faqs && input.faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      mainEntity: input.faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.answer,
        },
      })),
    });
  }

  if (input.pageType === 'blog-post' && input.blogMeta) {
    graph.push({
      '@type': 'BlogPosting',
      '@id': `${pageUrl}#article`,
      headline: input.blogMeta.headline,
      description: input.description,
      image: {
        '@type': 'ImageObject',
        url: absoluteUrl(input.blogMeta.imagePath),
        width: 1200,
        height: 630,
      },
      author: {
        '@type': 'Person',
        name: input.blogMeta.authorName,
        url: `${SITE_ORIGIN}/about/#editorial-team`,
      },
      publisher: { '@id': `${SITE_ORIGIN}/#organization` },
      datePublished: input.blogMeta.datePublished,
      dateModified: input.blogMeta.dateModified,
      mainEntityOfPage: pageUrl,
    });
  }

  if (input.pageType === 'sitemap' && input.sitemapItems) {
    graph.push({
      '@type': 'CollectionPage',
      '@id': `${pageUrl}#collection`,
      name: input.title,
      url: pageUrl,
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: input.sitemapItems.map((item, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: item.name,
          url: absoluteUrl(item.path),
        })),
      },
    });
  } else {
    graph.push({
      '@type': 'WebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: input.title,
      description: input.description,
      isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['.hero-summary', '.answer-capsule'],
      },
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
