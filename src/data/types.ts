import { CaseMode } from '../engine/caseConverters';
import { FAQItem, HowToStepItem } from '../seo/schemaBuilder';

export type { FAQItem, HowToStepItem };

export type SiloCategory =
  | 'Core Text'
  | 'Dev Cases'
  | 'Clean & Code'
  | 'Unicode & Fun'
  | 'Platform Guides'
  | 'Blog';

export interface ExampleRow {
  input: string;
  output: string;
  note: string;
}

export interface PersonaUseCase {
  persona: string;
  description: string;
}

export interface RuleComparisonRow {
  dimension: string;
  primaryValue: string;
  comparisonValue: string;
}

export interface ToolPageData {
  slug: string; // e.g. '' for homepage, or 'lowercase-converter'
  canonicalPath: string; // e.g. '/' or '/lowercase-converter/'
  name: string;
  silo: SiloCategory;
  siloAnchor: string;
  mode: CaseMode;
  titleTag: string;
  metaDescription: string;
  h1: string;
  heroSubtitle: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  answerCapsule: string;
  examples: ExampleRow[];
  howToSteps: HowToStepItem[];
  useCases: PersonaUseCase[];
  rulesHeading: string;
  rulesColumns: [string, string, string];
  rulesRows: RuleComparisonRow[];
  faqs: FAQItem[];
  relatedToolSlugs: string[];
  relatedGuidePaths: Array<{ title: string; path: string; summary: string }>;
  relatedBlogPaths: Array<{ title: string; path: string; summary: string }>;
  heroImgSlug: string;
  sectionImgSlug: string;
  beforeSample: string;
  afterSample: string;
}

export interface GuideTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface GuidePageData {
  slug: string;
  canonicalPath: string;
  name: string;
  titleTag: string;
  metaDescription: string;
  h1: string;
  heroSubtitle: string;
  defaultMode: CaseMode;
  primaryKeyword: string;
  answerCapsule: string;
  howToSteps: HowToStepItem[];
  tables: GuideTable[];
  useCases: PersonaUseCase[];
  faqs: FAQItem[];
  relatedToolPaths: Array<{ title: string; path: string }>;
  relatedBlogPaths: Array<{ title: string; path: string }>;
  imgSlug: string;
  beforeSample: string;
  afterSample: string;
  includeTitleLookup?: boolean;
}

export type BlogCategory =
  | 'Office & Productivity'
  | 'Developer & Code'
  | 'Style & Grammar'
  | 'Social & Unicode'
  | 'SEO & AI';

export interface BlogSection {
  h2: string;
  answerCapsule?: string;
  paragraphs: string[];
  listItems?: string[];
  table?: GuideTable;
  codeSnippet?: {
    language: string;
    code: string;
    caption?: string;
  };
}

export interface BlogPostData {
  index: number;
  slug: string;
  canonicalPath: string;
  category: BlogCategory;
  titleTag: string;
  metaDescription: string;
  h1: string;
  heroSubtitle: string;
  targetKeywords: string[];
  alternativeKeywords?: string[];
  featuredImage: string;
  featuredAlt: string;
  authorName: string;
  datePublished: string;
  dateModified: string;
  openingCapsule: string;
  sections: BlogSection[];
  faqs: FAQItem[];
  internalLinks: Array<{ label: string; path: string; description: string }>;
  beforeSample: string;
  afterSample: string;
}
