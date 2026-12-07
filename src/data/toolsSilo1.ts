import { ToolPageData } from './types';

export const HOMEPAGE_DATA: ToolPageData = {
  slug: '',
  canonicalPath: '/',
  name: 'Case Converted',
  silo: 'Core Text',
  siloAnchor: '/sitemap/#core-tools',
  mode: 'sentence_case',
  titleTag: 'Case Converted — Free Online Text Case Converter Tool',
  metaDescription:
    'Get your text case converted in 1 click. Free 100% client-side online converter for lowercase, UPPERCASE, Title Case (AP/MLA/Chicago), Sentence case, camelCase, and plain text.',
  h1: 'Case Converted — Instant Online Text Case Converter',
  heroSubtitle:
    'Get your text case converted in one click—switch between lowercase, UPPERCASE, Title Case, Sentence case, camelCase, and clean formatting with zero server uploads.',
  primaryKeyword: 'case converted',
  secondaryKeywords: [
    'uppercase to lowercase converter',
    'upper case converter',
    'case convert',
    'lower to upper case',
    'capital letters convert',
    'convert to capital letters',
    'converted case',
  ],
  answerCapsule:
    'Case Converted is a free client-side web utility that converts text between uppercase, lowercase, title case, sentence case, and developer naming conventions instantly inside your browser. Paste any string, select your target casing rule, and copy or export plain UTF-8 output with zero server uploads.',
  examples: [
    { input: 'ACCIDENTAL CAPS LOCK EMAIL', output: 'Accidental caps lock email', note: 'Sentence case fixes shouting paragraphs' },
    { input: 'how to get text case converted', output: 'How to Get Text Case Converted', note: 'AP Title Case preserves short prepositions' },
    { input: 'user_first_name', output: 'userFirstName', note: 'camelCase formats JS & JSON keys' },
    { input: 'Quarterly Sales Report', output: 'QUARTERLY SALES REPORT', note: 'UPPERCASE formats headers & labels' },
  ],
  howToSteps: [
    {
      name: 'Paste Input Text',
      text: 'Paste, type, or upload a .txt file into the Case Converted editor at the top of the page.',
    },
    {
      name: 'Select Case Mode',
      text: 'Click Sentence case, lower case, UPPER CASE, Title Case, or any developer or Unicode mode to get your text case converted instantly.',
    },
    {
      name: 'Copy or Export',
      text: 'Click Copy Output (or press Alt+C) or Download .TXT to save your converted text immediately.',
    },
  ],
  useCases: [
    { persona: 'Office & Email Writers', description: 'Fix accidental Caps Lock emails and Slack messages in one click without re-typing.' },
    { persona: 'Content Editors & SEOs', description: 'Standardize blog H1s, meta titles, and YouTube headlines across AP, MLA, Chicago, and APA.' },
    { persona: 'Data & CRM Analysts', description: 'Normalize messy spreadsheet contact names and CSV columns before database deduplication.' },
    { persona: 'Students & Researchers', description: 'Format academic citations, essay headings, and bibliography titles to match style guides.' },
    { persona: 'Software Engineers', description: 'Transform SQL columns, API payloads, and prose into camelCase, PascalCase, snake_case, or kebab-case.' },
    { persona: 'Social & Community Creators', description: 'Strip hidden ChatGPT/PDF HTML formatting or generate Unicode small text and invisible spacers.' },
  ],
  rulesHeading: 'Case Mode Comparison Matrix: Which Casing Rule Should You Use?',
  rulesColumns: ['Case Mode', 'Example Output', 'Best Primary Use Case'],
  rulesRows: [
    { dimension: 'lower case', primaryValue: 'case converted online', comparisonValue: 'Email normalization, URL slugs, database keys' },
    { dimension: 'UPPER CASE', primaryValue: 'CASE CONVERTED ONLINE', comparisonValue: 'Legal disclaimers, shipping labels, CAD drawings' },
    { dimension: 'Title Case (AP/MLA)', primaryValue: 'Case Converted Online', comparisonValue: 'Blog H1s, book titles, email subject lines' },
    { dimension: 'Sentence case', primaryValue: 'Case converted online.', comparisonValue: 'UX microcopy, SaaS buttons, body paragraphs' },
    { dimension: 'camelCase', primaryValue: 'caseConvertedOnline', comparisonValue: 'JavaScript, TypeScript, and JSON properties' },
    { dimension: 'snake_case', primaryValue: 'case_converted_online', comparisonValue: 'Python PEP8 variables and SQL column names' },
  ],
  faqs: [
    {
      question: 'How do I get my text case converted online for free?',
      answer:
        'Paste or type your text into the Case Converted editor at the top of the page, then click your desired format (Sentence case, lower case, UPPER CASE, Title Case, or camelCase). Your text converts instantly in your browser and can be copied in one click.',
    },
    {
      question: 'What does "case converted" mean for text vs. court records?',
      answer:
        'On this site, "Case Converted" refers strictly to digital text letter-casing software and typography guides—transforming uppercase, lowercase, title case, and code identifiers. It is not affiliated with legal court docket statuses or electronic court filing systems.',
    },
    {
      question: 'Does Case Converted store or upload my pasted text?',
      answer:
        'No. Case Converted runs 100% client-side inside your browser using JavaScript and a dedicated Web Worker for large files over 50,000 characters. Your text never leaves your device or touches any server.',
    },
    {
      question: 'Which case conversion modes are included on the homepage?',
      answer:
        'The homepage editor supports Sentence case, lower case, UPPER CASE, Title Case (with AP, MLA, Chicago, and APA rules), Capitalized Proper Case, Toggle Case, Alternating Case, camelCase, PascalCase, snake_case, SCREAMING_SNAKE_CASE, kebab-case, dot.case, formatting stripping, and Binary/Hex/Unicode tools.',
    },
    {
      question: 'What keyboard shortcuts work in Case Converted?',
      answer:
        'Press Alt+L for lowercase, Alt+U for UPPERCASE, Alt+T for Title Case, and Alt+C to copy your converted output directly to the clipboard.',
    },
  ],
  relatedToolSlugs: [
    'lowercase-converter',
    'uppercase-converter',
    'title-case-converter',
    'camel-case-converter',
  ],
  relatedGuidePaths: [
    {
      title: 'Excel Case Conversion Guide',
      path: '/guides/excel-case-converter/',
      summary: 'Master =UPPER(), =LOWER(), =PROPER(), and Sentence Case formulas in Excel & Sheets.',
    },
    {
      title: 'Microsoft Word Case Guide',
      path: '/guides/microsoft-word-case-converter/',
      summary: 'Use Shift+F3, Ribbon Change Case, and Mac Fn+Shift+F3 shortcuts cleanly.',
    },
  ],
  relatedBlogPaths: [
    {
      title: 'How to Get Text Case Converted Online Without Losing Formatting',
      path: '/blog/how-to-get-text-case-converted/',
      summary: 'Learn the 5 core letter-casing modes and how to strip hidden HTML spans.',
    },
    {
      title: 'Title Capitalization Rules: AP, MLA, Chicago & APA Compared',
      path: '/blog/title-capitalization-rules-guide/',
      summary: 'Check tricky prepositions like "on", "for", "with", and "in" across stylebooks.',
    },
  ],
  heroImgSlug: 'hero-case-converted',
  sectionImgSlug: 'case-converted',
  beforeSample: 'HELLO WORLD',
  afterSample: 'Hello World',
};

export const SILO1_TOOLS: ToolPageData[] = [
  {
    slug: 'lowercase-converter',
    canonicalPath: '/lowercase-converter/',
    name: 'Lowercase Converter',
    silo: 'Core Text',
    siloAnchor: '/sitemap/#core-tools',
    mode: 'lowercase',
    titleTag: 'Lower Case Converter — Free Case Converted Tool',
    metaDescription:
      'Convert uppercase or mixed-case text to clean lowercase in 1 click. Instant 100% client-side lower case converter preserving numbers, punctuation, and UTF-8.',
    h1: 'Lower Case Converter — Case Converted to Small Letters',
    heroSubtitle:
      'Convert uppercase or mixed text to clean lowercase in 1 click—get your text case converted locally with zero server uploads.',
    primaryKeyword: 'lower case converter',
    secondaryKeywords: [
      'lowercase converter',
      'convert to lower case',
      'to lower case',
      'to lowercase',
    ],
    answerCapsule:
      'A lower case converter transforms every uppercase capital letter (A–Z and Unicode equivalents) into its lowercase small-letter form (a–z) while keeping digits, spaces, punctuation, and line breaks intact. Case Converted processes lowercase transformations in under 1ms locally inside your browser.',
    examples: [
      { input: 'STOP SHOUTING IN ALL CAPS', output: 'stop shouting in all caps', note: 'Fixes accidental Caps Lock paragraphs' },
      { input: 'John.Doe@Example.COM', output: 'john.doe@example.com', note: 'Normalizes email addresses before CRM import' },
      { input: 'SKU-2026-ALPHA', output: 'sku-2026-alpha', note: 'Preserves numbers and hyphens cleanly' },
    ],
    howToSteps: [
      { name: 'Paste Input Text', text: 'Paste or upload your uppercase or mixed-case text into the Lower Case Converter box.' },
      { name: 'Select Case Mode', text: 'Click the lower case button (or press Alt+L) to get your text case converted immediately.' },
      { name: 'Copy or Export', text: 'Click Copy Output (Alt+C) or Download .TXT to save your lowercase text.' },
    ],
    useCases: [
      { persona: 'CRM & Email Marketers', description: 'Standardize customer email addresses before deduplication and mail merges.' },
      { persona: 'SEO Specialists', description: 'Normalize URL paths and keyword lists to prevent case-sensitive duplicate crawl issues.' },
      { persona: 'Software Developers', description: 'Convert legacy SQL identifiers or config keys into clean lowercase strings.' },
      { persona: 'Office Professionals', description: 'Fix emails or spreadsheet exports stuck in ALL CAPS without retyping.' },
      { persona: 'Data Engineers', description: 'Clean inconsistent survey tags and categorical CSV values before ingestion.' },
      { persona: 'Students & Writers', description: 'Reset over-capitalized headings before applying Sentence case or Title Case.' },
    ],
    rulesHeading: 'Lowercase vs. Sentence Case: Formatting Rules Comparison',
    rulesColumns: ['Feature', 'Lowercase Converter', 'Sentence Case Converter'],
    rulesRows: [
      { dimension: 'First word of sentence', primaryValue: 'Always lowercase (a–z)', comparisonValue: 'Capitalized (A–Z)' },
      { dimension: 'Pronoun "I"', primaryValue: 'Converted to lowercase "i"', comparisonValue: 'Preserved as uppercase "I"' },
      { dimension: 'Numbers & Punctuation', primaryValue: '100% preserved unchanged', comparisonValue: '100% preserved unchanged' },
      { dimension: 'Unicode SpecialCasing', primaryValue: 'Supports accented letters (É → é)', comparisonValue: 'Supports accented letters' },
    ],
    faqs: [
      {
        question: 'How do I convert all caps to lowercase online?',
        answer:
          'Paste your ALL CAPS text into the Case Converted editor and click lower case (or press Alt+L). Every capital letter immediately converts to lowercase while keeping your punctuation and spacing intact.',
      },
      {
        question: 'What is the difference between lowercase and sentence case?',
        answer:
          'Lowercase converts every single letter to small letters, whereas Sentence case capitalizes the first letter of each sentence and preserves the standalone pronoun "I".',
      },
      {
        question: 'Does the lower case converter keep numbers and punctuation?',
        answer:
          'Yes. Digits (0–9), punctuation marks, currency symbols, emojis, and line breaks remain completely untouched during lowercase conversion.',
      },
      {
        question: 'How do I convert highlighted text to lowercase in Microsoft Word?',
        answer:
          'In Microsoft Word, highlight your text and press Shift+F3 until lowercase appears, or open Home > Change Case > lowercase. See our MS Word Case Guide for Mac shortcuts.',
      },
      {
        question: 'Can this tool convert large 50,000+ character documents to lowercase?',
        answer:
          'Yes. Inputs larger than 50,000 characters automatically run on our background Web Worker (caseWorker.js) so the page stays responsive under 50ms.',
      },
    ],
    relatedToolSlugs: ['uppercase-converter', 'sentence-case-converter', 'title-case-converter', 'kebab-case-converter'],
    relatedGuidePaths: [
      { title: 'MS Word Case Guide', path: '/guides/microsoft-word-case-converter/', summary: 'Press Shift+F3 or use Change Case in Word on Windows & Mac.' },
      { title: 'Excel Case Guide', path: '/guides/excel-case-converter/', summary: 'Use the =LOWER() formula across thousands of spreadsheet cells.' },
    ],
    relatedBlogPaths: [
      { title: 'How to Convert Highlighted Text to Lowercase in Word', path: '/blog/convert-highlighted-text-lowercase-word/', summary: 'Step-by-step Shift+F3, Ribbon, and Mac Fn+Shift+F3 guide.' },
      { title: 'How URL Slug Casing Impacts SEO & Crawl Budget', path: '/blog/url-slug-lowercase-kebab-case-seo/', summary: 'Why lowercase hyphenated slugs prevent 404s and duplicate URLs.' },
    ],
    heroImgSlug: 'hero-lowercase',
    sectionImgSlug: 'lowercase',
    beforeSample: 'UPPERCASE TEXT',
    afterSample: 'uppercase text',
  },
  {
    slug: 'uppercase-converter',
    canonicalPath: '/uppercase-converter/',
    name: 'Uppercase Converter',
    silo: 'Core Text',
    siloAnchor: '/sitemap/#core-tools',
    mode: 'uppercase',
    titleTag: 'Upper Case Converter — Instant Case Converted Tool',
    metaDescription:
      'Transform lowercase or mixed sentences into crisp UPPERCASE letters in 1 click. Fast, free, 100% client-side upper case converter.',
    h1: 'Upper Case Converter — Instant Case Converted to Capitals',
    heroSubtitle:
      'Transform lowercase sentences into crisp UPPERCASE letters—get your text case converted instantly in your browser.',
    primaryKeyword: 'upper case converter',
    secondaryKeywords: ['to uppercase', 'to upper case', 'convert to uppercase', 'upper case to lower case converter'],
    answerCapsule:
      'An upper case converter transforms every lowercase letter (a–z and accented Unicode characters) into capital letters (A–Z) in one click. Ideal for legal disclaimers, shipping labels, CAD annotations, and spreadsheet headers, Case Converted executes locally in your browser without uploading sensitive text.',
    examples: [
      { input: 'do not bend or fold', output: 'DO NOT BEND OR FOLD', note: 'Clear shipping and packaging labels' },
      { input: 'warranty void if seal broken', output: 'WARRANTY VOID IF SEAL BROKEN', note: 'Standard legal & compliance notices' },
      { input: 'api_production_key', output: 'API_PRODUCTION_KEY', note: 'Matches .env constant formatting' },
    ],
    howToSteps: [
      { name: 'Paste Input Text', text: 'Paste or type lowercase text into the Upper Case Converter textarea.' },
      { name: 'Select Case Mode', text: 'Click UPPER CASE (or press Alt+U) to convert every letter to capitals.' },
      { name: 'Copy or Export', text: 'Copy the capitalized output or download it as a .txt file.' },
    ],
    useCases: [
      { persona: 'Legal & Compliance Teams', description: 'Format conspicuous contract disclaimers and statutory warranty clauses.' },
      { persona: 'Logistics & Warehouse Ops', description: 'Generate unmistakable uppercase shipping labels and SKU tags.' },
      { persona: 'Architects & CAD Drafters', description: 'Standardize engineering blueprint callouts and technical notes.' },
      { persona: 'Spreadsheet Analysts', description: 'Capitalize state abbreviations, country codes, and invoice headers.' },
      { persona: 'UI & Print Designers', description: 'Prep uppercase eyebrow labels, buttons, and poster headlines.' },
      { persona: 'Backend Engineers', description: 'Convert SQL keywords or constant names to clean capitals.' },
    ],
    rulesHeading: 'Uppercase Across Platforms: Browser Tool vs. Excel vs. CSS',
    rulesColumns: ['Method', 'Behavior', 'Copy-Paste Result'],
    rulesRows: [
      { dimension: 'Case Converted Tool', primaryValue: 'True Unicode string mutation', comparisonValue: 'Pastes as permanent UPPERCASE everywhere' },
      { dimension: 'Excel =UPPER(A1)', primaryValue: 'Formula output in adjacent column', comparisonValue: 'Requires Paste Values to remove formula' },
      { dimension: 'CSS text-transform: uppercase', primaryValue: 'Visual browser paint layer only', comparisonValue: 'Copies original lowercase text from DOM' },
    ],
    faqs: [
      {
        question: 'What is the difference between Uppercase and All Caps?',
        answer:
          'Functionally both convert all letters to capital letters (A–Z). "Uppercase" is the formal typographic term used in programming and spreadsheets (=UPPER), while "All Caps" is common in everyday writing and social posts.',
      },
      {
        question: 'How do I convert lowercase to uppercase in Excel?',
        answer:
          'Type =UPPER(A1) in an empty cell, press Enter, and drag down. To convert without formulas, paste your column into Case Converted, click UPPER CASE, and paste back.',
      },
      {
        question: 'What is the keyboard shortcut for uppercase on Windows and Mac?',
        answer:
          'In Case Converted, press Alt+U on Windows or Option+U on Mac. In Microsoft Word, select text and press Shift+F3 (or Fn+Shift+F3 on Mac laptops) to cycle to UPPERCASE.',
      },
      {
        question: 'Does converting to uppercase change numbers or symbols?',
        answer: 'No. Numbers, punctuation, spaces, and special symbols stay exactly as entered.',
      },
      {
        question: 'Why should I use a real uppercase converter instead of CSS text-transform?',
        answer:
          'CSS text-transform only changes visual rendering on screen; when users copy the text or screen readers read it, the underlying lowercase string remains unchanged.',
      },
    ],
    relatedToolSlugs: ['all-caps-converter', 'lowercase-converter', 'screaming-snake-case-converter', 'toggle-case-converter'],
    relatedGuidePaths: [
      { title: 'Excel Case Guide', path: '/guides/excel-case-converter/', summary: 'Compare =UPPER(), Flash Fill, and bulk paste-values cleanup.' },
      { title: 'MS Word Case Guide', path: '/guides/microsoft-word-case-converter/', summary: 'Cycle between lowercase, Sentence case, and UPPERCASE in Word.' },
    ],
    relatedBlogPaths: [
      { title: 'How to Convert String Case in JavaScript & CSS', path: '/blog/javascript-css-case-conversion/', summary: 'Why CSS text-transform is a visual-only trap for copy-paste and SEO.' },
      { title: 'How to Convert Case in SQL (UPPER, LOWER, INITCAP)', path: '/blog/sql-convert-case-upper-lower-initcap/', summary: 'Normalize database columns cleanly across PostgreSQL and MySQL.' },
    ],
    heroImgSlug: 'hero-uppercase',
    sectionImgSlug: 'uppercase',
    beforeSample: 'lowercase words',
    afterSample: 'LOWERCASE WORDS',
  },
  {
    slug: 'all-caps-converter',
    canonicalPath: '/all-caps-converter/',
    name: 'All Caps Converter',
    silo: 'Core Text',
    siloAnchor: '/sitemap/#core-tools',
    mode: 'all_caps',
    titleTag: 'All Caps Converter — Text Case Converted to ALL CAPS',
    metaDescription:
      'Turn any paragraph into bold ALL CAPS or un-caps-lock shouting text fast. Free 100% client-side all caps converter with instant reverse options.',
    h1: 'All Caps Converter — Text Case Converted to ALL CAPS',
    heroSubtitle:
      'Turn any paragraph into bold ALL CAPS or un-caps-lock text fast—get your text case converted in one click.',
    primaryKeyword: 'all caps',
    secondaryKeywords: ['all cap', 'all in caps', 'to all caps', 'make text all caps'],
    answerCapsule:
      'An All Caps converter transforms lowercase or mixed-case text into uniform ALL CAPS capital letters, and also lets you reverse accidental Caps Lock text back to Sentence case or lowercase in one click. Everything runs privately inside your browser with instant clipboard export.',
    examples: [
      { input: 'limited time offer', output: 'LIMITED TIME OFFER', note: 'Callout banners and promo badges' },
      { input: 'nasa and nato', output: 'NASA AND NATO', note: 'Standardizes acronyms and headers' },
      { input: 'WHY IS MY KEYBOARD STUCK', output: 'Why is my keyboard stuck', note: 'Instant 1-click reversal via Sentence case' },
    ],
    howToSteps: [
      { name: 'Paste Input Text', text: 'Paste your sentence or paragraph into the All Caps Converter box.' },
      { name: 'Select Case Mode', text: 'Click ALL CAPS to capitalize everything, or click Sentence case / lower case to un-caps-lock text.' },
      { name: 'Copy or Export', text: 'Click Copy Output to paste your converted text anywhere.' },
    ],
    useCases: [
      { persona: 'Graphic & Poster Designers', description: 'Format display headlines, flyers, and event banners in crisp ALL CAPS.' },
      { persona: 'Marketing & Ad Copywriters', description: 'Create urgent CTA labels and announcement bars quickly.' },
      { persona: 'Customer Support Agents', description: 'De-caps-lock angry ALL CAPS tickets into calm Sentence case for internal notes.' },
      { persona: 'Technical Writers', description: 'Standardize keyboard keycaps and protocol acronyms.' },
      { persona: 'Social Media Managers', description: 'Emphasize short announcements on X, Discord, and thumbnails.' },
      { persona: 'Transcript Editors', description: 'Normalize legacy all-caps captions into readable copy.' },
    ],
    rulesHeading: 'ALL CAPS Readability, Screen Readers & SEO Impact',
    rulesColumns: ['Channel', 'ALL CAPS Behavior', 'Recommended Best Practice'],
    rulesRows: [
      { dimension: 'Screen Readers', primaryValue: 'Short acronyms may be spelled letter-by-letter', comparisonValue: 'Use CSS uppercase for visual UI headings' },
      { dimension: 'Google SEO Titles', primaryValue: 'Search queries normalize case; CTR may drop if spammy', comparisonValue: 'Prefer Title Case or Sentence case for H1s' },
      { dimension: 'Long Paragraphs', primaryValue: 'Reduces reading speed by ~10–15% due to uniform word shapes', comparisonValue: 'Reserve ALL CAPS for short badges & callouts' },
    ],
    faqs: [
      {
        question: 'How do I turn off all caps on existing text?',
        answer:
          'Paste your ALL CAPS paragraph into the editor and click Sentence case (for normal paragraphs) or lower case (for small letters). You do not need to re-type anything.',
      },
      {
        question: 'Does ALL CAPS affect screen readers and accessibility?',
        answer:
          'Yes. Some screen readers interpret short ALL CAPS words as acronyms and read them letter-by-letter. Use true ALL CAPS sparingly for actual acronyms or short labels, and prefer Sentence case for body copy.',
      },
      {
        question: 'Does ALL CAPS hurt Google SEO rankings?',
        answer:
          'Google normalizes letter case during indexing, so ALL CAPS does not trigger a direct ranking penalty—but spammy ALL CAPS titles often earn lower click-through rates (CTR) than clean Title Case.',
      },
      {
        question: 'Can I make text all caps on mobile without Caps Lock?',
        answer:
          'Yes. Paste your text on mobile, tap ALL CAPS, and tap the sticky Copy button at the bottom of the screen.',
      },
      {
        question: 'How do I remove accidental Caps Lock in one click?',
        answer:
          'If only the first letter is inverted (like hELLO wORLD), click tOGGLE cASE. If the whole message is stuck in ALL CAPS, click Sentence case.',
      },
    ],
    relatedToolSlugs: ['uppercase-converter', 'toggle-case-converter', 'sentence-case-converter', 'lowercase-converter'],
    relatedGuidePaths: [
      { title: 'MS Word Case Guide', path: '/guides/microsoft-word-case-converter/', summary: 'Fix ALL CAPS documents in Microsoft Word using Shift+F3.' },
      { title: 'Title Capitalization Rules', path: '/guides/title-capitalization-rules/', summary: 'When to use Title Case instead of ALL CAPS for headlines.' },
    ],
    relatedBlogPaths: [
      { title: 'Does Letter Casing Affect Google SEO, CTR & AI Overviews?', path: '/blog/does-letter-casing-affect-seo-ctr/', summary: 'Compare SERP click-through rates for Title Case vs ALL CAPS.' },
      { title: 'How to Fix Accidental Caps Lock Text in Seconds', path: '/blog/fix-accidental-caps-lock-text/', summary: 'Instant browser and OS shortcuts for inverted caps.' },
    ],
    heroImgSlug: 'hero-all-caps',
    sectionImgSlug: 'all-caps',
    beforeSample: 'important notice',
    afterSample: 'IMPORTANT NOTICE',
  },
  {
    slug: 'title-case-converter',
    canonicalPath: '/title-case-converter/',
    name: 'Title Case Converter',
    silo: 'Core Text',
    siloAnchor: '/sitemap/#core-tools',
    mode: 'title_case',
    titleTag: 'Title Case Converter — Headlines Case Converted by Style',
    metaDescription:
      'Capitalize headings automatically using AP, MLA, Chicago & APA rules. Instant 100% client-side title case converter handling prepositions and hyphenated words.',
    h1: 'Title Case Converter — Headlines Case Converted by Style',
    heroSubtitle:
      'Capitalize headings automatically using AP, MLA, Chicago & APA rules—get your text case converted cleanly in 1 click.',
    primaryKeyword: 'title case converter',
    secondaryKeywords: ['convert title case', 'title convert', 'caps convert', 'title format'],
    answerCapsule:
      'A Title Case converter capitalizes principal words—nouns, verbs, adjectives, adverbs, and long prepositions—while keeping short articles ("a", "an", "the"), coordinating conjunctions, and minor prepositions lowercase unless they begin or end the title. Case Converted supports AP, MLA, Chicago, and APA stylebooks locally.',
    examples: [
      { input: 'how to get text case converted in the browser', output: 'How to Get Text Case Converted in the Browser', note: 'AP & MLA keep "to", "in", "the" lowercase' },
      { input: 'working with seo and ai overviews', output: 'Working With SEO and AI Overviews', note: 'AP/APA capitalize 4-letter prepositions ("With")' },
      { input: 'working with seo and ai overviews', output: 'Working with SEO and AI Overviews', note: 'MLA & Chicago lowercase prepositions ("with")' },
    ],
    howToSteps: [
      { name: 'Paste Input Text', text: 'Paste your headline, essay title, or YouTube video title into the editor and pick AP, MLA, Chicago, or APA.' },
      { name: 'Select Case Mode', text: 'Click Title Case (or press Alt+T) to apply style-guide capitalization rules immediately.' },
      { name: 'Copy or Export', text: 'Click Copy Output to paste your publication-ready headline.' },
    ],
    useCases: [
      { persona: 'Bloggers & SEO Editors', description: 'Format H1 headlines, title tags, and featured snippets to boost organic CTR.' },
      { persona: 'YouTube & Podcast Creators', description: 'Polish episode titles cleanly so they stand out in feeds without spammy ALL CAPS.' },
      { persona: 'Academic & College Students', description: 'Switch effortlessly between MLA 9th Ed., APA 7th Ed., and Chicago 18th Ed. paper titles.' },
      { persona: 'Book Authors & Journalists', description: 'Capitalize chapters, subheads, and AP-style news headlines accurately.' },
      { persona: 'Email Marketers', description: 'Create crisp, readable newsletter subject lines that avoid spam filters.' },
      { persona: 'Resume Writers', description: 'Format section headers and credentials consistently.' },
    ],
    rulesHeading: 'AP vs. MLA vs. Chicago vs. APA Title Case Rules',
    rulesColumns: ['Word / Rule', 'AP & APA (4-Letter Rule)', 'MLA & Chicago'],
    rulesRows: [
      { dimension: 'Articles ("a", "an", "the")', primaryValue: 'Lowercase (unless first/last)', comparisonValue: 'Lowercase (unless first/last)' },
      { dimension: 'Short prepositions ("in", "on", "for", "at")', primaryValue: 'Lowercase (unless first/last)', comparisonValue: 'Lowercase (unless first/last)' },
      { dimension: '4+ letter prepositions ("with", "from", "into")', primaryValue: 'Capitalized ("With", "From")', comparisonValue: 'Lowercase ("with", "from")' },
      { dimension: 'First word after a colon (:)', primaryValue: 'Capitalized', comparisonValue: 'Capitalized' },
    ],
    faqs: [
      {
        question: 'Are "is", "on", "for", "with", and "and" capitalized in Title Case?',
        answer:
          '"Is" is a verb and is ALWAYS capitalized in every style guide. "On", "for", and "and" are lowercase in AP, MLA, Chicago, and APA (unless first or last). "With" (4 letters) is capitalized in AP and APA, but lowercase in MLA and Chicago.',
      },
      {
        question: 'What is the difference between AP and MLA Title Case?',
        answer:
          'AP Stylebook capitalizes prepositions of four or more letters (With, From, Into, Over), whereas MLA 9th Edition lowercases all prepositions regardless of length unless they start or end the title.',
      },
      {
        question: 'What is the difference between Title Case and Capitalized Proper Case?',
        answer:
          'Proper Case capitalizes the first letter of every single word ("The Quick Brown Fox"), whereas Title Case follows grammar rules and keeps minor words like "the", "of", and "in" lowercase.',
      },
      {
        question: 'How does Title Case handle hyphenated compound words?',
        answer:
          'The first element is always capitalized, and subsequent elements are capitalized unless they are minor articles or short prepositions (e.g., "Up-to-Date" vs. "Self-Made").',
      },
      {
        question: 'Can Excel convert text to true Title Case?',
        answer:
          'Excel only has =PROPER(), which incorrectly capitalizes "The", "And", and "Of". Use Case Converted for true AP/MLA/Chicago Title Case.',
      },
    ],
    relatedToolSlugs: ['sentence-case-converter', 'capitalized-case-converter', 'lowercase-converter', 'remove-text-formatting'],
    relatedGuidePaths: [
      { title: 'Title Capitalization Rules Lookup', path: '/guides/title-capitalization-rules/', summary: 'Interactive 25-word lookup table for tricky prepositions & conjunctions.' },
      { title: 'Excel Case Conversion Guide', path: '/guides/excel-case-converter/', summary: 'Why =PROPER() differs from true Title Case and how to convert fast.' },
    ],
    relatedBlogPaths: [
      { title: 'Title Capitalization Rules: AP, MLA, Chicago & APA Compared', path: '/blog/title-capitalization-rules-guide/', summary: 'Complete 4-letter rule breakdown and 25-word cheat sheet.' },
      { title: 'Sentence Case vs. Title Case: When to Use Each', path: '/blog/sentence-case-vs-title-case/', summary: 'Compare SaaS UX microcopy vs editorial headline conventions.' },
    ],
    heroImgSlug: 'hero-title-case',
    sectionImgSlug: 'title-case',
    beforeSample: 'guide to seo and ai',
    afterSample: 'Guide to SEO and AI',
  },
  {
    slug: 'sentence-case-converter',
    canonicalPath: '/sentence-case-converter/',
    name: 'Sentence Case Converter',
    silo: 'Core Text',
    siloAnchor: '/sitemap/#core-tools',
    mode: 'sentence_case',
    titleTag: 'Sentence Case Converter — Case Converted Naturally',
    metaDescription:
      'Capitalize only the first word of every sentence and preserve the pronoun "I". Free 100% client-side sentence case converter.',
    h1: 'Sentence Case Converter — Case Converted Naturally',
    heroSubtitle:
      'Capitalize only the first word of every sentence and preserve readability—get your text case converted cleanly in 1 click.',
    primaryKeyword: 'sentence case',
    secondaryKeywords: ['sentence case convert', 'what is a sentence case', 'caps to sentence case'],
    answerCapsule:
      'Sentence case capitalizes only the first letter of the first word in each sentence (after periods, question marks, exclamation points, or line breaks) and keeps remaining words lowercase while preserving the English pronoun "I". It is the standard format for body prose, UX microcopy, and readable transcripts.',
    examples: [
      { input: 'WELCOME! i NEED HELP WITH MY ORDER.', output: 'Welcome! I need help with my order.', note: 'Fixes ALL CAPS and preserves pronoun "I"' },
      { input: 'first line.\nsecond line?', output: 'First line.\nSecond line?', note: 'Respects newlines and question marks' },
    ],
    howToSteps: [
      { name: 'Paste Input Text', text: 'Paste ALL CAPS, lowercase, or messy mixed paragraphs into the editor.' },
      { name: 'Select Case Mode', text: 'Click Sentence case to capitalize sentence starts and normalize the rest.' },
      { name: 'Copy or Export', text: 'Copy the natural-reading output or download it as a .txt file.' },
    ],
    useCases: [
      { persona: 'UX & Product Writers', description: 'Format modern SaaS buttons, tooltips, and modal dialogs in approachable Sentence case.' },
      { persona: 'Customer Support Teams', description: 'Convert ALL CAPS chat transcripts into clean, readable case records.' },
      { persona: 'Students & Note-Takers', description: 'Turn fast lowercase lecture notes into properly punctuated sentences.' },
      { persona: 'Copywriters & Bloggers', description: 'Format subheadings and body paragraphs consistently.' },
      { persona: 'Presentation Designers', description: 'Clean up bulleted PowerPoint and Canva slide text.' },
      { persona: 'Data Analysts', description: 'Clean survey free-text responses before reporting.' },
    ],
    rulesHeading: 'Sentence Case vs. Title Case: Key Differences',
    rulesColumns: ['Element', 'Sentence Case', 'Title Case'],
    rulesRows: [
      { dimension: 'Sentence start', primaryValue: 'Capitalized', comparisonValue: 'Capitalized' },
      { dimension: 'Middle nouns & verbs', primaryValue: 'Lowercase (unless proper noun)', comparisonValue: 'Capitalized' },
      { dimension: 'Standalone pronoun "I"', primaryValue: 'Capitalized ("I", "I\'m")', comparisonValue: 'Capitalized' },
      { dimension: 'Best For', primaryValue: 'Body prose, SaaS UI, support notes', comparisonValue: 'Blog H1s, books, emails' },
    ],
    faqs: [
      {
        question: 'What is sentence case vs title case?',
        answer:
          'Sentence case capitalizes only the first word of a sentence and proper nouns, matching normal prose. Title Case capitalizes every major word (nouns, verbs, adjectives) in a headline.',
      },
      {
        question: 'Does the Sentence Case converter fix the pronoun "I"?',
        answer:
          'Yes. Case Converted automatically detects standalone "i" and contractions like "i\'m", "i\'ve", "i\'ll", and "i\'d" and restores them to uppercase "I".',
      },
      {
        question: 'How do you do sentence case in Excel?',
        answer:
          'Excel has no built-in =SENTENCE() function. You must use a formula combining =UPPER(LEFT(A1,1)) & LOWER(MID(A1,2,LEN(A1))) or paste your column into Case Converted.',
      },
      {
        question: 'When should UX designers choose Sentence case?',
        answer:
          'Modern design systems (Google Material, Apple, Atlassian) recommend Sentence case for buttons, menu items, and error messages because it scans faster and feels friendlier.',
      },
      {
        question: 'How does Sentence case handle multi-line text?',
        answer:
          'Each new sentence after ".", "!", "?", or a new line automatically receives a capital opening letter.',
      },
    ],
    relatedToolSlugs: ['title-case-converter', 'lowercase-converter', 'toggle-case-converter', 'capitalized-case-converter'],
    relatedGuidePaths: [
      { title: 'Excel Case Guide', path: '/guides/excel-case-converter/', summary: 'Copy our true Excel Sentence Case formula for spreadsheets.' },
      { title: 'MS Word Case Guide', path: '/guides/microsoft-word-case-converter/', summary: 'Use Sentence case directly inside Microsoft Word.' },
    ],
    relatedBlogPaths: [
      { title: 'Sentence Case vs. Title Case: When to Use Each', path: '/blog/sentence-case-vs-title-case/', summary: 'Side-by-side UX vs editorial comparison table.' },
      { title: 'How to Convert Text Case in PowerPoint & Canva', path: '/blog/convert-text-case-powerpoint-canva/', summary: 'Clean up slide decks without retyping.' },
    ],
    heroImgSlug: 'hero-sentence-case',
    sectionImgSlug: 'sentence-case',
    beforeSample: 'HELLO! i AM HERE.',
    afterSample: 'Hello! I am here.',
  },
  {
    slug: 'capitalized-case-converter',
    canonicalPath: '/capitalized-case-converter/',
    name: 'Capitalized & Proper Case Converter',
    silo: 'Core Text',
    siloAnchor: '/sitemap/#core-tools',
    mode: 'capitalized_case',
    titleTag: 'Capitalized & Proper Case Converter — Case Converted Per Word',
    metaDescription:
      'Capitalize the first letter of every single word (Excel PROPER style) in 1 click. Instant proper case converter for contact lists and addresses.',
    h1: 'Capitalized & Proper Case Converter — Case Converted Per Word',
    heroSubtitle:
      'Capitalize the first letter of every single word (Excel PROPER style)—get your text case converted cleanly online.',
    primaryKeyword: 'propercase',
    secondaryKeywords: ['capitalize first letter of each word', 'convert to capital case'],
    answerCapsule:
      'Capitalized Case (also called Proper Case or Excel =PROPER() style) capitalizes the first letter of every single word regardless of length or part of speech, while lowercasing remaining letters. It is ideal for personal names, street addresses, city fields, and structured product SKUs.',
    examples: [
      { input: 'jane doe, 142 maple avenue', output: 'Jane Doe, 142 Maple Avenue', note: 'Perfect for CRM contact & address cleanup' },
      { input: 'the quick brown fox', output: 'The Quick Brown Fox', note: 'Capitalizes every word uniformly' },
    ],
    howToSteps: [
      { name: 'Paste Input Text', text: 'Paste names, addresses, or product catalogs into the Proper Case Converter.' },
      { name: 'Select Case Mode', text: 'Click Capitalized Case to uppercase the first letter of every word.' },
      { name: 'Copy or Export', text: 'Copy or download the clean list for your spreadsheet or CRM.' },
    ],
    useCases: [
      { persona: 'CRM & Sales Ops', description: 'Clean imported first/last names and company fields before outreach.' },
      { persona: 'E-Commerce Managers', description: 'Standardize product catalog titles and category names.' },
      { persona: 'Real Estate & Logistics', description: 'Format street addresses, cities, and recipient labels cleanly.' },
      { persona: 'HR & Recruiters', description: 'Normalize candidate names and resume headers.' },
      { persona: 'Spreadsheet Power Users', description: 'Achieve instant =PROPER() output without helper columns.' },
      { persona: 'Event Organizers', description: 'Prep attendee badge lists cleanly.' },
    ],
    rulesHeading: 'Proper Case vs. Title Case: When Each Rule Applies',
    rulesColumns: ['Word Type', 'Proper Case (Capitalized)', 'Title Case (AP/MLA)'],
    rulesRows: [
      { dimension: 'Articles ("a", "the")', primaryValue: 'Capitalized ("The", "A")', comparisonValue: 'Lowercase ("the", "a")' },
      { dimension: 'Short prepositions ("of", "in")', primaryValue: 'Capitalized ("Of", "In")', comparisonValue: 'Lowercase ("of", "in")' },
      { dimension: 'Personal Names & Addresses', primaryValue: 'Best Choice', comparisonValue: 'Overkill / not needed' },
    ],
    faqs: [
      {
        question: 'What is the difference between Proper Case and Title Case?',
        answer:
          'Proper Case capitalizes the first letter of every single word ("City Of New York"), whereas Title Case follows editorial style rules and keeps minor words like "of" lowercase ("City of New York").',
      },
      {
        question: 'How does Proper Case handle names like "McDonald" or "O\'Connor"?',
        answer:
          'Standard Proper Case lowercases letters after the first character ("Mcdonald", "O\'connor"). For special surname prefixes like Mc, Mac, or O\', review those specific entries after bulk conversion.',
      },
      {
        question: 'Is Capitalized Case equivalent to Excel =PROPER()?',
        answer:
          'Yes! Capitalized Case produces the exact same per-word capitalization behavior as Microsoft Excel and Google Sheets =PROPER() without requiring spreadsheet formulas.',
      },
      {
        question: 'Does Capitalized Case affect hyphenated words?',
        answer: 'Yes, letters immediately following spaces, hyphens, or slashes are capitalized cleanly.',
      },
      {
        question: 'When should I use Title Case instead of Capitalized Case?',
        answer: 'Always prefer Title Case for blog headlines, book titles, and academic essays.',
      },
    ],
    relatedToolSlugs: ['title-case-converter', 'sentence-case-converter', 'uppercase-converter', 'remove-spaces'],
    relatedGuidePaths: [
      { title: 'Excel Case Guide', path: '/guides/excel-case-converter/', summary: 'Use =PROPER() and Flash Fill in Excel.' },
      { title: 'Resume Capitalization Rules', path: '/guides/resume-capitalization-rules/', summary: 'Format job titles and degrees accurately on CVs.' },
    ],
    relatedBlogPaths: [
      { title: 'How to Convert Case in Excel', path: '/blog/convert-case-in-excel-formulas/', summary: 'Compare UPPER, LOWER, PROPER, and Sentence Case.' },
      { title: 'Are Job Titles Capitalized on Resumes?', path: '/blog/are-job-titles-capitalized-resume/', summary: 'When to capitalize job titles in CV headers vs prose.' },
    ],
    heroImgSlug: 'hero-proper-case',
    sectionImgSlug: 'proper-case',
    beforeSample: 'john smith, new york',
    afterSample: 'John Smith, New York',
  },
  {
    slug: 'toggle-case-converter',
    canonicalPath: '/toggle-case-converter/',
    name: 'Toggle / Inverse Case Converter',
    silo: 'Core Text',
    siloAnchor: '/sitemap/#core-tools',
    mode: 'toggle_case',
    titleTag: 'Toggle Case Converter — Reverse Text Case Converted',
    metaDescription:
      'Flip every uppercase letter to lowercase and vice versa in one click. Fix accidental Caps Lock typos like hELLO wORLD instantly.',
    h1: 'Toggle Case Converter — Reverse Text Case Converted',
    heroSubtitle:
      'Flip every uppercase letter to lowercase and vice versa in one click—fix accidental Caps Lock typos instantly.',
    primaryKeyword: 'toggle case',
    secondaryKeywords: ['case inverter', 'switch caps to lowercase', 'toggle text'],
    answerCapsule:
      'A Toggle Case (Inverse Case) converter inspects each character individually, swapping every uppercase letter to lowercase and every lowercase letter to uppercase. It is the fastest one-click rescue tool when you accidentally type a full paragraph with Caps Lock turned on (turning "hELLO wORLD" back into "Hello World").',
    examples: [
      { input: 'hELLO wORLD, tHIS WAS CAPS LOCK', output: 'Hello World, This Was Caps Lock', note: 'Instant Caps Lock inversion fix' },
      { input: 'CamelCaseTest', output: 'cAMELcASEtEST', note: 'Inverts every character case' },
    ],
    howToSteps: [
      { name: 'Paste Input Text', text: 'Paste your inverted Caps Lock text into the Toggle Case Converter.' },
      { name: 'Select Case Mode', text: 'Click tOGGLE cASE to invert every letter immediately.' },
      { name: 'Copy or Export', text: 'Click Copy Output to replace your broken paragraph.' },
    ],
    useCases: [
      { persona: 'Fast Typists & Writers', description: 'Fix "hELLO" messages typed with Caps Lock on without deleting a word.' },
      { persona: 'Support & Chat Agents', description: 'Rescue inverted messages before sending replies.' },
      { persona: 'Microsoft Word Users', description: 'Replicate Word\'s tOGGLE cASE command directly in any browser.' },
      { persona: 'Social Media Creators', description: 'Create playful inverted stylings for headings or comments.' },
      { persona: 'QA & Testers', description: 'Generate case-inverted test strings to verify case-insensitive endpoints.' },
      { persona: 'Students', description: 'Repair accidental inverted notes in seconds.' },
    ],
    rulesHeading: 'Toggle Case vs. Sentence Case: Which Fix Do You Need?',
    rulesColumns: ['Broken Input Pattern', 'Best Tool', 'Result'],
    rulesRows: [
      { dimension: 'hELLO wORLD (Caps Lock + Shift)', primaryValue: 'Toggle Case', comparisonValue: 'Hello World' },
      { dimension: 'HELLO WORLD (All uppercase)', primaryValue: 'Sentence Case', comparisonValue: 'Hello world' },
      { dimension: 'hello world (All lowercase)', primaryValue: 'Sentence Case', comparisonValue: 'Hello world' },
    ],
    faqs: [
      {
        question: 'When should I use Toggle Case instead of Sentence Case?',
        answer:
          'Use Toggle Case when your uppercase and lowercase letters are inverted (e.g., "tHIS IS INVERTED" because Caps Lock was left on while holding Shift). Use Sentence Case when everything is ALL CAPS.',
      },
      {
        question: 'Does Toggle Case affect digits or punctuation?',
        answer: 'No. Numbers, spaces, and punctuation marks have no case and remain unchanged.',
      },
      {
        question: 'Is Toggle Case reversible?',
        answer: 'Yes! Clicking tOGGLE cASE a second time restores your exact original casing.',
      },
      {
        question: 'Does Microsoft Word have Toggle Case?',
        answer: 'Yes, under Home > Change Case > tOGGLE cASE.',
      },
      {
        question: 'Does Toggle Case work on accented characters?',
        answer: 'Yes, Unicode-aware .toUpperCase() and .toLowerCase() invert accented characters accurately.',
      },
    ],
    relatedToolSlugs: ['sentence-case-converter', 'all-caps-converter', 'alternating-case-converter', 'lowercase-converter'],
    relatedGuidePaths: [
      { title: 'MS Word Case Guide', path: '/guides/microsoft-word-case-converter/', summary: 'Use Change Case > tOGGLE cASE in Word.' },
      { title: 'Excel Case Guide', path: '/guides/excel-case-converter/', summary: 'Clean spreadsheet casing errors quickly.' },
    ],
    relatedBlogPaths: [
      { title: 'How to Fix Accidental Caps Lock Text in Seconds', path: '/blog/fix-accidental-caps-lock-text/', summary: 'Fix inverted Caps Lock text across Windows, Mac, and browsers.' },
      { title: 'How to Get Text Case Converted Online', path: '/blog/how-to-get-text-case-converted/', summary: 'Complete overview of all 5 core case modes.' },
    ],
    heroImgSlug: 'hero-toggle-case',
    sectionImgSlug: 'toggle-case',
    beforeSample: 'hELLO wORLD',
    afterSample: 'Hello World',
  },
  {
    slug: 'alternating-case-converter',
    canonicalPath: '/alternating-case-converter/',
    name: 'Alternating Case Converter',
    silo: 'Core Text',
    siloAnchor: '/sitemap/#core-tools',
    mode: 'alternating_case',
    titleTag: 'Alternating & SpongeBob Case Converter — Mocking Text',
    metaDescription:
      'Get text case converted into aLtErNaTiNg meme caps in 1 click. Instant alternating case generator for social replies, Discord, and mocking text.',
    h1: 'Alternating & SpongeBob Case Converter — Mocking Text',
    heroSubtitle:
      'Get text case converted into aLtErNaTiNg meme caps—switch between strict alternating and mocking SpongeBob case.',
    primaryKeyword: 'alternating caps generator',
    secondaryKeywords: ['spongebob case', 'spongebob text generator', 'mocking text generator'],
    answerCapsule:
      'An Alternating Case converter cycles letters evenly between lowercase and UPPERCASE (aLtErNaTiNg cAsE) across every alphabetic character while skipping spaces and punctuation. It is widely used for playful internet memes, Discord banter, and sarcastic replies, and runs 100% client-side in your browser.',
    examples: [
      { input: 'that is a great idea', output: 'tHaT iS a GrEaT iDeA', note: 'Strict even/odd letter alternation' },
      { input: 'case converted meme', output: 'cAsE cOnVeRtEd MeMe', note: 'Spaces do not break the alternating rhythm' },
    ],
    howToSteps: [
      { name: 'Paste Input Text', text: 'Type or paste your phrase into the Alternating Case Converter.' },
      { name: 'Select Case Mode', text: 'Click aLtErNaTiNg cAsE (or SpOnGeBoB CaSe for varied meme pacing).' },
      { name: 'Copy or Export', text: 'Click Copy Output and paste directly into Discord, X, or Instagram.' },
    ],
    useCases: [
      { persona: 'Social Media Creators', description: 'Format sarcastic quote-tweets and meme captions cleanly.' },
      { persona: 'Discord & Gaming Communities', description: 'Create readable mocking banter in chat channels.' },
      { persona: 'Content & Meme Designers', description: 'Generate classic SpongeBob Mocking meme overlays quickly.' },
      { persona: 'UI/UX QA Testers', description: 'Produce mixed-case test strings to verify case-insensitive search bars.' },
      { persona: 'Streamers & Moderators', description: 'Create playful chat overlays and alert text.' },
      { persona: 'Developers', description: 'Test string normalization pipelines against erratic mixed casing.' },
    ],
    rulesHeading: 'Strict Alternating Case vs. Randomized SpongeBob Case',
    rulesColumns: ['Property', 'Strict Alternating Case', 'SpongeBob Mocking Case'],
    rulesRows: [
      { dimension: 'Letter Rhythm', primaryValue: 'Strict 1-2-1-2 (lOwEr-UpPeR)', comparisonValue: 'Semi-random varied burst pattern' },
      { dimension: 'Deterministic Output', primaryValue: '100% reproducible', comparisonValue: 'Natural organic meme cadence' },
      { dimension: 'Accessibility Tip', primaryValue: 'Screen readers may struggle on long text', comparisonValue: 'Keep under 15 words for clarity' },
    ],
    faqs: [
      {
        question: 'What is the difference between strict alternating case and SpongeBob case?',
        answer:
          'Strict alternating case strictly alternates every letter (lower, UPPER, lower, UPPER). SpongeBob mocking case varies the rhythm slightly so it looks organically typed in sarcasm.',
      },
      {
        question: 'Are spaces counted when alternating letters?',
        answer:
          'No. Case Converted skips spaces, numbers, and punctuation so every alphabetic letter smoothly alternates.',
      },
      {
        question: 'Is alternating case accessible for screen readers?',
        answer:
          'Because mixed capitals mid-word can confuse assistive screen readers, keep alternating case limited to short memes and social posts rather than informational articles.',
      },
      {
        question: 'Can I convert alternating case back to normal text?',
        answer: 'Yes! Click Sentence case or lower case in the toolbar to restore normal readability immediately.',
      },
      {
        question: 'Is there a dedicated SpongeBob Case page?',
        answer: 'Yes, visit our dedicated SpongeBob Case Converter page for mocking text presets.',
      },
    ],
    relatedToolSlugs: ['spongebob-case-converter', 'toggle-case-converter', 'upside-down-text-generator', 'sentence-case-converter'],
    relatedGuidePaths: [
      { title: 'Title Capitalization Rules', path: '/guides/title-capitalization-rules/', summary: 'Switch back to editorial stylebooks for serious articles.' },
      { title: 'Programming Case Guide', path: '/guides/programming-case-conversion/', summary: 'Compare playful mixed case with camelCase and PascalCase.' },
    ],
    relatedBlogPaths: [
      { title: 'SpongeBob Mocking Text & Alternating Case: Origin & Uses', path: '/blog/spongebob-mocking-text-alternating-case/', summary: 'How the alternating-caps meme started and readable limits.' },
      { title: 'Unicode Fancy Fonts & Accessibility Guide', path: '/blog/unicode-small-text-accessibility-guide/', summary: 'Accessibility best practices for stylized social text.' },
    ],
    heroImgSlug: 'hero-alternating-case',
    sectionImgSlug: 'alternating-case',
    beforeSample: 'really great idea',
    afterSample: 'rEaLlY gReAt IdEa',
  },
];
