import { ToolPageData } from './types';

export const SILO2_TOOLS: ToolPageData[] = [
  {
    slug: 'camel-case-converter',
    canonicalPath: '/camel-case-converter/',
    name: 'Camel Case Converter',
    silo: 'Dev Cases',
    siloAnchor: '/sitemap/#dev-cases',
    mode: 'camel_case',
    titleTag: 'Camel Case Converter — Code Identifiers Case Converted',
    metaDescription:
      'Convert phrases, spaces, or snake_case into clean camelCase identifiers in 1 click. Instant 100% client-side camel text converter for JS, Java & TypeScript.',
    h1: 'Camel Case Converter — Code Identifiers Case Converted',
    heroSubtitle:
      'Convert phrases or snake_case into camelCase & UpperCamelCase—get your code identifiers case converted instantly.',
    primaryKeyword: 'camel text',
    secondaryKeywords: ['camel case converter', 'convert camel case', 'uppercamelcase'],
    answerCapsule:
      'A camelCase converter joins multi-word phrases, snake_case, or kebab-case strings into a single continuous identifier where the first word begins lowercase and every subsequent word starts with an uppercase letter (e.g., user_first_name becomes userFirstName). It is the standard variable convention in JavaScript, TypeScript, Java, and JSON.',
    examples: [
      { input: 'user_first_name', output: 'userFirstName', note: 'Converts Python/SQL snake_case to JS camelCase' },
      { input: 'get total order price', output: 'getTotalOrderPrice', note: 'Turns plain English into function names' },
      { input: 'api-base-url', output: 'apiBaseUrl', note: 'Converts kebab-case config keys cleanly' },
    ],
    howToSteps: [
      { name: 'Paste Input Text', text: 'Paste space-separated words, SQL columns, or multi-line variable lists.' },
      { name: 'Select Case Mode', text: 'Click camelCase to transform each line into lowerCamelCase.' },
      { name: 'Copy or Export', text: 'Click Copy Output to paste directly into your IDE.' },
    ],
    useCases: [
      { persona: 'Frontend & React Developers', description: 'Convert CSS kebab-case properties or API snake_case payloads into JavaScript camelCase.' },
      { persona: 'TypeScript & Node.js Engineers', description: 'Standardize interface keys, DTO fields, and function names across modules.' },
      { persona: 'Java & Kotlin Developers', description: 'Generate clean method and local variable identifiers following official conventions.' },
      { persona: 'JSON API Designers', description: 'Normalize REST and GraphQL response field names rapidly.' },
      { persona: 'QA Automation Engineers', description: 'Turn test case descriptions into clean test method names.' },
      { persona: 'Technical Writers', description: 'Format sample code snippets accurately inside developer documentation.' },
    ],
    rulesHeading: 'lowerCamelCase vs. UpperCamelCase (PascalCase) vs. snake_case',
    rulesColumns: ['Convention', 'Format Example', 'Primary Ecosystems'],
    rulesRows: [
      { dimension: 'lowerCamelCase (camelCase)', primaryValue: 'userFirstName', comparisonValue: 'JavaScript, TypeScript, Java variables, JSON' },
      { dimension: 'UpperCamelCase (PascalCase)', primaryValue: 'UserFirstName', comparisonValue: 'React components, C# methods, TypeScript classes' },
      { dimension: 'snake_case', primaryValue: 'user_first_name', comparisonValue: 'Python PEP8, PostgreSQL, Ruby, Rust' },
    ],
    faqs: [
      {
        question: 'What is the difference between lowerCamelCase and UpperCamelCase (PascalCase)?',
        answer:
          'lowerCamelCase (usually just called camelCase) starts with a lowercase letter (userProfile), while UpperCamelCase (PascalCase) capitalizes the very first letter as well (UserProfile).',
      },
      {
        question: 'How do you convert snake_case to camelCase?',
        answer:
          'Paste your snake_case variables (one per line) into Case Converted and click camelCase. Underscores are stripped and each following word is capitalized automatically.',
      },
      {
        question: 'Does the Camel Case converter support multi-line lists?',
        answer:
          'Yes! Each line is converted independently so you can paste 500 JSON keys or SQL columns and transform all of them at once.',
      },
      {
        question: 'What happens to punctuation in camelCase conversion?',
        answer: 'Spaces, hyphens, underscores, and dots act as word boundaries and are stripped from the final identifier.',
      },
      {
        question: 'Can I convert camelCase back to snake_case or readable text?',
        answer: 'Yes—click snake_case, kebab-case, or Title Case in the quick mode bar to split camel humps cleanly.',
      },
    ],
    relatedToolSlugs: ['pascal-case-converter', 'snake-case-converter', 'kebab-case-converter', 'dot-case-converter'],
    relatedGuidePaths: [
      { title: 'Programming Case Conversion Guide', path: '/guides/programming-case-conversion/', summary: 'Language conventions across JS, Python, Java, SQL, and C++.' },
      { title: 'Title Capitalization Rules', path: '/guides/title-capitalization-rules/', summary: 'Contrast code identifiers with editorial headline rules.' },
    ],
    relatedBlogPaths: [
      { title: 'camelCase vs. PascalCase vs. snake_case vs. kebab-case', path: '/blog/camelcase-vs-snakecase-vs-kebabcase/', summary: 'Complete developer naming convention matrix.' },
      { title: 'How to Convert String Case in JavaScript & CSS', path: '/blog/javascript-css-case-conversion/', summary: 'String casing methods and regex tips in JS.' },
    ],
    heroImgSlug: 'hero-camel-case',
    sectionImgSlug: 'camel-case',
    beforeSample: 'user_first_name',
    afterSample: 'userFirstName',
  },
  {
    slug: 'pascal-case-converter',
    canonicalPath: '/pascal-case-converter/',
    name: 'Pascal Case Converter',
    silo: 'Dev Cases',
    siloAnchor: '/sitemap/#dev-cases',
    mode: 'pascal_case',
    titleTag: 'Pascal Case Converter — UpperCamelCase Case Converted',
    metaDescription:
      'Convert phrases, snake_case, or camelCase into PascalCase (UpperCamelCase) class and React component names in 1 click.',
    h1: 'Pascal Case Converter — UpperCamelCase Case Converted',
    heroSubtitle:
      'Format React components, TypeScript interfaces, and C# class names into crisp PascalCase in one click.',
    primaryKeyword: 'uppercamelcase',
    secondaryKeywords: ['pascal case converter', 'pascalcase generator', 'convert to pascal case'],
    answerCapsule:
      'PascalCase (also known as UpperCamelCase) capitalizes the first letter of every word in an identifier without spaces or underscores (e.g., UserAccountCard). It is the standard naming convention for classes, TypeScript types, React components, Go exported symbols, and C# public methods.',
    examples: [
      { input: 'converter_workspace', output: 'ConverterWorkspace', note: 'Formats React component filenames' },
      { input: 'http request handler', output: 'HttpRequestHandler', note: 'Builds clean class & interface names' },
    ],
    howToSteps: [
      { name: 'Paste Input Text', text: 'Paste class descriptions, snake_case names, or camelCase identifiers.' },
      { name: 'Select Case Mode', text: 'Click PascalCase to capitalize the initial letter of every word.' },
      { name: 'Copy or Export', text: 'Copy the UpperCamelCase identifiers straight into your codebase.' },
    ],
    useCases: [
      { persona: 'React & Vue Developers', description: 'Convert hyphenated component ideas into valid PascalCase JSX tags.' },
      { persona: 'C# & .NET Engineers', description: 'Follow Microsoft naming guidelines for public classes, namespaces, and properties.' },
      { persona: 'TypeScript Architects', description: 'Generate clean interface and type alias names from domain specs.' },
      { persona: 'Go Developers', description: 'Capitalize initial letters so package symbols export cleanly.' },
      { persona: 'Database Modelers', description: 'Map snake_case SQL tables into ORM entity class names.' },
      { persona: 'Technical Authors', description: 'Format type signatures consistently in docs.' },
    ],
    rulesHeading: 'PascalCase vs. camelCase Across Programming Languages',
    rulesColumns: ['Language', 'PascalCase Used For', 'camelCase Used For'],
    rulesRows: [
      { dimension: 'TypeScript / React', primaryValue: 'Components, Classes, Interfaces', comparisonValue: 'Variables, props, hooks, functions' },
      { dimension: 'C# / .NET', primaryValue: 'Classes, Methods, Properties', comparisonValue: 'Local variables, parameters' },
      { dimension: 'Java', primaryValue: 'Classes, Interfaces, Enums', comparisonValue: 'Methods, fields, variables' },
    ],
    faqs: [
      {
        question: 'Is PascalCase the same as UpperCamelCase?',
        answer: 'Yes. Both terms describe joining words with every word—including the very first word—starting with a capital letter.',
      },
      {
        question: 'Why do React components require PascalCase?',
        answer: 'JSX treats lowercase tags like <div> as native HTML elements and PascalCase tags like <ConverterWorkspace /> as custom React components.',
      },
      {
        question: 'Can I convert multi-line SQL tables into PascalCase models?',
        answer: 'Yes, paste your table list (one per line) and click PascalCase to convert every line simultaneously.',
      },
      {
        question: 'How do I turn PascalCase back into kebab-case filenames?',
        answer: 'Click kebab-case in the quick mode bar to split PascalCase boundaries with hyphens automatically.',
      },
      {
        question: 'Does PascalCase remove underscores and hyphens?',
        answer: 'Yes, underscores, hyphens, dots, and spaces are treated as word separators and removed.',
      },
    ],
    relatedToolSlugs: ['camel-case-converter', 'snake-case-converter', 'kebab-case-converter', 'dot-case-converter'],
    relatedGuidePaths: [
      { title: 'Programming Case Guide', path: '/guides/programming-case-conversion/', summary: 'Class, variable, and constant conventions per language.' },
      { title: 'Excel Case Guide', path: '/guides/excel-case-converter/', summary: 'Batch convert table schemas pasted from spreadsheets.' },
    ],
    relatedBlogPaths: [
      { title: 'camelCase vs. PascalCase vs. snake_case vs. kebab-case', path: '/blog/camelcase-vs-snakecase-vs-kebabcase/', summary: 'When to use UpperCamelCase vs lowerCamelCase.' },
      { title: 'How to Convert String Case in Java & C++', path: '/blog/java-cpp-string-case-conversion/', summary: 'Avoid locale casing bugs in strongly typed languages.' },
    ],
    heroImgSlug: 'hero-pascal-case',
    sectionImgSlug: 'pascal-case',
    beforeSample: 'user_profile_card',
    afterSample: 'UserProfileCard',
  },
  {
    slug: 'snake-case-converter',
    canonicalPath: '/snake-case-converter/',
    name: 'Snake Case Converter',
    silo: 'Dev Cases',
    siloAnchor: '/sitemap/#dev-cases',
    mode: 'snake_case',
    titleTag: 'Snake Case Converter — Python & SQL Case Converted',
    metaDescription:
      'Format Python PEP8 functions, PostgreSQL table columns, and camelCase identifiers into clean lowercase snake_case in 1 click.',
    h1: 'Snake Case Converter — Python & SQL Case Converted',
    heroSubtitle:
      'Format Python variables, SQL columns, and camelCase identifiers into clean lowercase snake_case instantly.',
    primaryKeyword: 'snake_case converter',
    secondaryKeywords: ['camel case to snake case', 'convert to snake_case', 'snake case generator'],
    answerCapsule:
      'A snake_case converter replaces spaces, hyphens, and camelCase word boundaries with underscores (_) and converts every letter to lowercase (e.g., createdAtDate becomes created_at_date). It is the standard naming convention for Python PEP8, PostgreSQL schemas, Ruby, Rust, and CSV column headers.',
    examples: [
      { input: 'createdAtTimestamp', output: 'created_at_timestamp', note: 'Splits camelCase boundaries into underscores' },
      { input: 'Monthly Recurring Revenue', output: 'monthly_recurring_revenue', note: 'Clean SQL and data warehouse column names' },
    ],
    howToSteps: [
      { name: 'Paste Input Text', text: 'Paste camelCase JSON keys, column labels, or prose into the editor.' },
      { name: 'Select Case Mode', text: 'Click snake_case to transform every line into lowercase underscored identifiers.' },
      { name: 'Copy or Export', text: 'Copy or download the snake_case output for Python or SQL.' },
    ],
    useCases: [
      { persona: 'Python & ML Engineers', description: 'Conform functions, variables, and Pandas column names to PEP8.' },
      { persona: 'SQL & Data Warehouse Architects', description: 'Keep PostgreSQL and Snowflake identifiers safe from case-sensitive quoting.' },
      { persona: 'Rust & Ruby Developers', description: 'Format module, method, and file names idiomatically.' },
      { persona: 'Backend API Integrators', description: 'Convert frontend camelCase DTOs into backend snake_case fields.' },
      { persona: 'Data Analysts', description: 'Clean messy spreadsheet column headers before importing into Python/R.' },
      { persona: 'DevOps & Terraform Users', description: 'Standardize resource identifiers and variable names.' },
    ],
    rulesHeading: 'snake_case vs. SCREAMING_SNAKE_CASE vs. kebab-case',
    rulesColumns: ['Format', 'Output', 'Standard Usage'],
    rulesRows: [
      { dimension: 'snake_case', primaryValue: 'max_retry_count', comparisonValue: 'Python functions, SQL columns, JSON APIs' },
      { dimension: 'SCREAMING_SNAKE_CASE', primaryValue: 'MAX_RETRY_COUNT', comparisonValue: '.env variables, global constants, enums' },
      { dimension: 'kebab-case', primaryValue: 'max-retry-count', comparisonValue: 'SEO URL slugs, CSS classes, CLI flags' },
    ],
    faqs: [
      {
        question: 'How do you convert camelCase to snake_case?',
        answer:
          'Paste your camelCase identifiers into Case Converted and click snake_case. Our engine detects uppercase transitions (including acronyms like HTTPServer) and inserts underscores cleanly.',
      },
      {
        question: 'When should I use snake_case vs SCREAMING_SNAKE_CASE?',
        answer:
          'Use lowercase snake_case for variables, functions, and database columns; use SCREAMING_SNAKE_CASE for immutable constants and environment variables.',
      },
      {
        question: 'Why does PostgreSQL prefer snake_case?',
        answer:
          'Unquoted PostgreSQL identifiers fold to lowercase automatically, so snake_case preserves readability without needing double quotes on every query.',
      },
      {
        question: 'Can I remove underscores from snake_case later?',
        answer: 'Yes, use our Remove Underscores tool or click Title Case to turn snake_case back into readable words.',
      },
      {
        question: 'Does this support multi-line CSV header cleanup?',
        answer: 'Yes, paste one header per line and transform hundreds of column names in one click.',
      },
    ],
    relatedToolSlugs: ['screaming-snake-case-converter', 'camel-case-converter', 'remove-underscores', 'kebab-case-converter'],
    relatedGuidePaths: [
      { title: 'Programming Case Guide', path: '/guides/programming-case-conversion/', summary: 'Python PEP8, SQL, and JS naming guides.' },
      { title: 'Excel Case Guide', path: '/guides/excel-case-converter/', summary: 'Clean spreadsheet headers before database import.' },
    ],
    relatedBlogPaths: [
      { title: 'How to Convert String Case in Python', path: '/blog/python-convert-string-case/', summary: 'Built-in .lower(), .title(), and regex camel-to-snake.' },
      { title: 'How to Convert Case in SQL', path: '/blog/sql-convert-case-upper-lower-initcap/', summary: 'UPPER, LOWER, and INITCAP across Postgres and MySQL.' },
    ],
    heroImgSlug: 'hero-snake-case',
    sectionImgSlug: 'snake-case',
    beforeSample: 'userFirstName',
    afterSample: 'user_first_name',
  },
  {
    slug: 'screaming-snake-case-converter',
    canonicalPath: '/screaming-snake-case-converter/',
    name: 'SCREAMING_SNAKE_CASE Converter',
    silo: 'Dev Cases',
    siloAnchor: '/sitemap/#dev-cases',
    mode: 'screaming_snake_case',
    titleTag: 'SCREAMING_SNAKE_CASE Converter — Env & Constants Case',
    metaDescription:
      'Format .env secrets, global constants, and enum keys into SCREAMING_SNAKE_CASE in 1 click. Instant uppercase underscore case converter.',
    h1: 'SCREAMING_SNAKE_CASE Converter — Constants Case Converted',
    heroSubtitle:
      'Format .env secrets, global constants, and enum keys into SCREAMING_SNAKE_CASE in one click.',
    primaryKeyword: 'screaming_snake_case',
    secondaryKeywords: ['screaming snake case converter', 'constant case converter', 'macro case'],
    answerCapsule:
      'SCREAMING_SNAKE_CASE (also called MACRO_CASE or CONSTANT_CASE) formats multi-word identifiers in all uppercase letters separated by underscores (e.g., MAX_UPLOAD_BYTES). It is the universal developer standard for environment variables (.env), immutable constants, C preprocessor macros, and enum members.',
    examples: [
      { input: 'database connection url', output: 'DATABASE_CONNECTION_URL', note: 'Ready for .env and Docker configs' },
      { input: 'maxRetryAttempts', output: 'MAX_RETRY_ATTEMPTS', note: 'Converts camelCase into JS/Python constants' },
    ],
    howToSteps: [
      { name: 'Paste Input Text', text: 'Paste configuration keys or camelCase variable names into the editor.' },
      { name: 'Select Case Mode', text: 'Click SCREAMING_SNAKE_CASE to format uppercase words with underscores.' },
      { name: 'Copy or Export', text: 'Copy directly into your .env file or constants module.' },
    ],
    useCases: [
      { persona: 'DevOps & Cloud Engineers', description: 'Standardize Kubernetes ConfigMaps, GitHub Actions secrets, and .env keys.' },
      { persona: 'JavaScript & Python Engineers', description: 'Declare immutable module-level constants cleanly.' },
      { persona: 'C / C++ Systems Programmers', description: 'Format preprocessor macros and header guards accurately.' },
      { persona: 'Java & TypeScript Developers', description: 'Standardize enum keys and error code constants.' },
      { persona: 'Security Teams', description: 'Keep sensitive key names consistent without sending values to any server.' },
      { persona: 'API Architects', description: 'Define readable status constants across documentation.' },
    ],
    rulesHeading: 'CONSTANT_CASE Naming Rules Across Stacks',
    rulesColumns: ['Stack', 'Convention', 'Example'],
    rulesRows: [
      { dimension: 'Docker / .env / CI', primaryValue: 'SCREAMING_SNAKE_CASE', comparisonValue: 'STRIPE_WEBHOOK_SECRET' },
      { dimension: 'Python PEP8 Constants', primaryValue: 'SCREAMING_SNAKE_CASE', comparisonValue: 'DEFAULT_TIMEOUT_SEC' },
      { dimension: 'JS / TS Global Constants', primaryValue: 'SCREAMING_SNAKE_CASE', comparisonValue: 'MAX_TEXT_LENGTH' },
    ],
    faqs: [
      {
        question: 'When should I use SCREAMING_SNAKE_CASE instead of snake_case?',
        answer:
          'Use SCREAMING_SNAKE_CASE for environment variables, configuration keys, enums, and global constants whose values do not change at runtime.',
      },
      {
        question: 'Is it safe to paste .env variable names here?',
        answer: 'Yes. Everything runs 100% locally in your browser with zero network requests or analytics logging of textarea contents.',
      },
      {
        question: 'Can this convert camelCase to SCREAMING_SNAKE_CASE?',
        answer: 'Yes, camelCase humps are automatically split into uppercase underscore-separated tokens.',
      },
      {
        question: 'What is another name for SCREAMING_SNAKE_CASE?',
        answer: 'Developers also call it CONSTANT_CASE, MACRO_CASE, or UPPER_SNAKE_CASE.',
      },
      {
        question: 'Can I convert SCREAMING_SNAKE_CASE back to lowercase?',
        answer: 'Yes, click snake_case or lower case in the toolbar.',
      },
    ],
    relatedToolSlugs: ['snake-case-converter', 'camel-case-converter', 'uppercase-converter', 'kebab-case-converter'],
    relatedGuidePaths: [
      { title: 'Programming Case Guide', path: '/guides/programming-case-conversion/', summary: 'Constants and variable naming across major languages.' },
      { title: 'Title Capitalization Rules', path: '/guides/title-capitalization-rules/', summary: 'Editorial rules vs code casing.' },
    ],
    relatedBlogPaths: [
      { title: 'camelCase vs. PascalCase vs. snake_case vs. kebab-case', path: '/blog/camelcase-vs-snakecase-vs-kebabcase/', summary: 'Language convention matrix for developers.' },
      { title: 'How to Convert String Case in Python', path: '/blog/python-convert-string-case/', summary: 'PEP8 variable and constant formatting.' },
    ],
    heroImgSlug: 'hero-screaming-snake-case',
    sectionImgSlug: 'screaming-snake-case',
    beforeSample: 'maxUploadSize',
    afterSample: 'MAX_UPLOAD_SIZE',
  },
  {
    slug: 'kebab-case-converter',
    canonicalPath: '/kebab-case-converter/',
    name: 'Kebab Case (Hyphen) Converter',
    silo: 'Dev Cases',
    siloAnchor: '/sitemap/#dev-cases',
    mode: 'kebab_case',
    titleTag: 'Kebab Case Converter — SEO URL Slugs Case Converted',
    metaDescription:
      'Generate clean lowercase hyphenated SEO URL slugs (my-url-slug) and CSS class names in 1 click. Instant kebab-case converter.',
    h1: 'Kebab Case (Hyphen) Converter — URL Slugs Case Converted',
    heroSubtitle:
      'Generate SEO URL slugs (my-url-slug), CSS classes, and CLI flags—get your text case converted cleanly.',
    primaryKeyword: 'lowercase hyphen',
    secondaryKeywords: ['kebab-case converter', 'hyphen case converter', 'url slug generator'],
    answerCapsule:
      'Kebab-case (also called hyphen-case or param-case) converts spaces, underscores, and camelCase boundaries into lowercase words joined by hyphens (e.g., my-url-slug). Search engines treat hyphens as word separators, making kebab-case the gold standard for SEO URL slugs, CSS classes, and Kubernetes labels.',
    examples: [
      { input: 'How to Get Text Case Converted', output: 'how-to-get-text-case-converted', note: 'Clean SEO blog URL slug' },
      { input: 'primaryActionButton', output: 'primary-action-button', note: 'Converts JS names into CSS BEM classes' },
    ],
    howToSteps: [
      { name: 'Paste Input Text', text: 'Paste a blog headline, filename, or camelCase identifier into the editor.' },
      { name: 'Select Case Mode', text: 'Click kebab-case to convert spaces and caps into lowercase hyphens.' },
      { name: 'Copy or Export', text: 'Copy the clean hyphenated slug for your CMS, CSS, or repo.' },
    ],
    useCases: [
      { persona: 'SEOs & Content Strategists', description: 'Create clean, crawlable lowercase-hyphenated URL slugs from article H1s.' },
      { persona: 'CSS & Frontend Engineers', description: 'Convert component names into consistent CSS class names and custom properties.' },
      { persona: 'Kubernetes & Docker Users', description: 'Format valid lowercase-hyphen resource names and labels.' },
      { persona: 'CLI Tool Authors', description: 'Standardize command-line flags like --dry-run and --out-dir.' },
      { persona: 'Web Designers', description: 'Name exported SVG and WebP image files consistently for fast caching.' },
      { persona: 'Static Site Builders', description: 'Turn Markdown titles into clean directory paths.' },
    ],
    rulesHeading: 'Why kebab-case Beats snake_case for SEO URLs',
    rulesColumns: ['URL Format', 'Google Crawler Interpretation', 'Recommendation'],
    rulesRows: [
      { dimension: '/case-converted-tool/', primaryValue: 'Hyphens split tokens cleanly into 3 keywords', comparisonValue: 'Recommended Standard' },
      { dimension: '/case_converted_tool/', primaryValue: 'Underscores historically joined tokens as one word', comparisonValue: 'Avoid for public URLs' },
      { dimension: '/CaseConvertedTool/', primaryValue: 'Case-sensitive Linux servers risk 404 or duplicate URLs', comparisonValue: 'Avoid; 301 redirect to lowercase' },
    ],
    faqs: [
      {
        question: 'Why is kebab-case preferred over snake_case for SEO URLs?',
        answer:
          'Google officially recommends hyphens (-) over underscores (_) in URLs because crawlers treat hyphens as clear word separators while underscores often glue words together.',
      },
      {
        question: 'Does kebab-case force everything to lowercase?',
        answer: 'Yes. Linux web servers are case-sensitive, so lowercase kebab-case prevents broken links and duplicate-URL canonical splits.',
      },
      {
        question: 'Can I convert camelCase React components into kebab-case CSS classes?',
        answer: 'Yes, paste any camelCase or PascalCase name and click kebab-case.',
      },
      {
        question: 'What is screaming kebab-case?',
        answer: 'Uppercase words joined by hyphens (COBOL-STYLE), though lowercase kebab-case is standard on the web.',
      },
      {
        question: 'Does kebab-case strip punctuation automatically?',
        answer: 'Yes, commas, colons, and special characters are stripped cleanly so your slug stays URL-safe.',
      },
    ],
    relatedToolSlugs: ['snake-case-converter', 'dot-case-converter', 'lowercase-converter', 'remove-underscores'],
    relatedGuidePaths: [
      { title: 'Programming Case Guide', path: '/guides/programming-case-conversion/', summary: 'Web, CSS, and backend naming standards.' },
      { title: 'Title Capitalization Rules', path: '/guides/title-capitalization-rules/', summary: 'Craft the H1 before turning it into a kebab-case slug.' },
    ],
    relatedBlogPaths: [
      { title: 'How URL Slug Casing Impacts SEO & Crawl Budget', path: '/blog/url-slug-lowercase-kebab-case-seo/', summary: 'Why Linux case sensitivity and hyphens matter for SEO.' },
      { title: 'camelCase vs. PascalCase vs. snake_case vs. kebab-case', path: '/blog/camelcase-vs-snakecase-vs-kebabcase/', summary: 'Complete comparison for engineering teams.' },
    ],
    heroImgSlug: 'hero-kebab-case',
    sectionImgSlug: 'kebab-case',
    beforeSample: 'My Blog Post Title',
    afterSample: 'my-blog-post-title',
  },
  {
    slug: 'dot-case-converter',
    canonicalPath: '/dot-case-converter/',
    name: 'Dot Case Converter',
    silo: 'Dev Cases',
    siloAnchor: '/sitemap/#dev-cases',
    mode: 'dot_case',
    titleTag: 'Dot Case Converter — Config Keys Case Converted',
    metaDescription:
      'Format Java/Spring properties, i18n translation keys, and object paths into clean lowercase dot.case in 1 click.',
    h1: 'Dot Case Converter — Config Keys Case Converted',
    heroSubtitle:
      'Generate dot.separated configuration keys (app.server.port) and i18n keys—get your text case converted fast.',
    primaryKeyword: 'textdot',
    secondaryKeywords: ['dot case converter', 'dot.case generator', 'convert to dot case'],
    answerCapsule:
      'Dot case (dot.case) joins lowercase words using periods (.) instead of spaces, underscores, or hyphens (e.g., server.http.port). Developers rely on dot.case for Spring Boot application.properties, i18n localization keys, logging namespaces, and nested JSON query paths.',
    examples: [
      { input: 'app database connection timeout', output: 'app.database.connection.timeout', note: 'Spring Boot & Java properties key' },
      { input: 'heroSectionTitle', output: 'hero.section.title', note: 'Converts camelCase into i18n translation keys' },
    ],
    howToSteps: [
      { name: 'Paste Input Text', text: 'Paste English labels, snake_case keys, or camelCase identifiers.' },
      { name: 'Select Case Mode', text: 'Click dot.case to join words with clean periods.' },
      { name: 'Copy or Export', text: 'Copy directly into your .properties or locale JSON file.' },
    ],
    useCases: [
      { persona: 'Java & Spring Boot Engineers', description: 'Convert feature specs into clean application.properties keys.' },
      { persona: 'i18n & Localization Teams', description: 'Generate hierarchical translation keys like nav.footer.sitemap.' },
      { persona: 'Analytics & Telemetry Engineers', description: 'Standardize event names like checkout.payment.completed.' },
      { persona: 'GraphQL & JSON Path Users', description: 'Convert prose field paths into clean object access notation.' },
      { persona: 'Logging & Observability Admins', description: 'Format structured logger namespaces cleanly.' },
      { persona: 'Static Config Authors', description: 'Convert YAML or ENV names into dot notation.' },
    ],
    rulesHeading: 'dot.case vs. kebab-case vs. snake_case',
    rulesColumns: ['Format', 'Separator', 'Typical Target'],
    rulesRows: [
      { dimension: 'dot.case', primaryValue: 'Period (.)', comparisonValue: 'Spring properties, i18n keys, event telemetry' },
      { dimension: 'kebab-case', primaryValue: 'Hyphen (-)', comparisonValue: 'URLs, CSS classes, HTML attributes' },
      { dimension: 'snake_case', primaryValue: 'Underscore (_)', comparisonValue: 'Python, SQL columns, Ruby' },
    ],
    faqs: [
      {
        question: 'Where is dot.case most commonly used?',
        answer:
          'Dot case is standard in Java/Spring configuration files, i18n translation dictionaries (react-i18next), analytics event taxonomies, and package namespaces.',
      },
      {
        question: 'Can I convert camelCase or snake_case into dot.case?',
        answer: 'Yes. Both camelCase word boundaries and underscores convert cleanly into periods.',
      },
      {
        question: 'Does dot.case convert uppercase letters to lowercase?',
        answer: 'Yes, all letters are normalized to lowercase so property keys stay consistent.',
      },
      {
        question: 'Should I use dot.case in website URLs?',
        answer: 'No. Periods in URLs look like file extensions; always use lowercase kebab-case for SEO URLs.',
      },
      {
        question: 'Can I process multiple lines at once?',
        answer: 'Yes, each line transforms independently.',
      },
    ],
    relatedToolSlugs: ['kebab-case-converter', 'camel-case-converter', 'snake-case-converter', 'lowercase-converter'],
    relatedGuidePaths: [
      { title: 'Programming Case Guide', path: '/guides/programming-case-conversion/', summary: 'Complete guide to code and config naming standards.' },
      { title: 'Excel Case Guide', path: '/guides/excel-case-converter/', summary: 'Batch clean key lists exported from spreadsheets.' },
    ],
    relatedBlogPaths: [
      { title: 'camelCase vs. PascalCase vs. snake_case vs. kebab-case', path: '/blog/camelcase-vs-snakecase-vs-kebabcase/', summary: 'Compare every developer identifier convention.' },
      { title: 'How URL Slug Casing Impacts SEO & Crawl Budget', path: '/blog/url-slug-lowercase-kebab-case-seo/', summary: 'Why URLs use hyphens while configs use dots.' },
    ],
    heroImgSlug: 'hero-dot-case',
    sectionImgSlug: 'dot-case',
    beforeSample: 'appConfigPort',
    afterSample: 'app.config.port',
  },
];
