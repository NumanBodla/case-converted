import { GuidePageData } from './types';

export interface TitleLookupEntry {
  word: string;
  partOfSpeech: string;
  apApa: 'Capitalize' | 'Lowercase';
  mlaChicago: 'Capitalize' | 'Lowercase';
  note: string;
}

export const TITLE_WORD_LOOKUP: TitleLookupEntry[] = [
  { word: 'a / an / the', partOfSpeech: 'Article', apApa: 'Lowercase', mlaChicago: 'Lowercase', note: 'Capitalize only if first or last word' },
  { word: 'and / but / or / nor', partOfSpeech: 'Coordinating Conjunction', apApa: 'Lowercase', mlaChicago: 'Lowercase', note: 'Always lowercase mid-title' },
  { word: 'for', partOfSpeech: 'Preposition / Conjunction (3 letters)', apApa: 'Lowercase', mlaChicago: 'Lowercase', note: 'Lowercase mid-title in all 4 stylebooks' },
  { word: 'on / in / at / by / to / of', partOfSpeech: 'Short Preposition (2–3 letters)', apApa: 'Lowercase', mlaChicago: 'Lowercase', note: 'Lowercase unless first, last, or after colon' },
  { word: 'with', partOfSpeech: 'Preposition (4 letters)', apApa: 'Capitalize', mlaChicago: 'Lowercase', note: 'AP & APA capitalize 4+ letter prepositions' },
  { word: 'from', partOfSpeech: 'Preposition (4 letters)', apApa: 'Capitalize', mlaChicago: 'Lowercase', note: 'Capitalized in AP/APA; lowercase in MLA/Chicago' },
  { word: 'into / over / upon / near', partOfSpeech: 'Preposition (4 letters)', apApa: 'Capitalize', mlaChicago: 'Lowercase', note: '4-letter rule divides AP/APA vs MLA/Chicago' },
  { word: 'about / after / under / through', partOfSpeech: 'Long Preposition (5+ letters)', apApa: 'Capitalize', mlaChicago: 'Lowercase', note: 'Chicago/MLA lowercase even long prepositions' },
  { word: 'is / are / was / be', partOfSpeech: 'Verb (Short)', apApa: 'Capitalize', mlaChicago: 'Capitalize', note: 'Verbs are ALWAYS capitalized regardless of length' },
  { word: 'it / we / you / my / our', partOfSpeech: 'Pronoun', apApa: 'Capitalize', mlaChicago: 'Capitalize', note: 'Pronouns are always capitalized in all stylebooks' },
  { word: 'not / no / yet / so', partOfSpeech: 'Adverb vs Conjunction', apApa: 'Capitalize', mlaChicago: 'Capitalize', note: '"Not" is an adverb (Capitalize); "yet/so" conjunctions lowercase' },
  { word: 'as / than / that', partOfSpeech: 'Subordinating Conjunction / Prep', apApa: 'Lowercase', mlaChicago: 'Lowercase', note: 'Capitalize "That" when used as a pronoun/determiner' },
];

export const ALL_GUIDES: GuidePageData[] = [
  {
    slug: 'excel-case-converter',
    canonicalPath: '/guides/excel-case-converter/',
    name: 'Excel Case Conversion Guide',
    titleTag: 'How to Convert Case in Excel (UPPER, LOWER, PROPER & Tool)',
    metaDescription:
      'Learn how to convert text case in Excel and Google Sheets using =UPPER(), =LOWER(), =PROPER(), Sentence Case formulas, Flash Fill, and our instant online tool.',
    h1: 'How to Convert Case in Excel (UPPER, LOWER, PROPER & Tool)',
    heroSubtitle:
      'Instant online alternative to get your spreadsheet columns case converted + copyable Excel formulas and Flash Fill steps.',
    defaultMode: 'capitalized_case',
    primaryKeyword: 'convert to title case excel',
    answerCapsule:
      'To convert text case in Excel, use =UPPER(A1) for all capitals, =LOWER(A1) for lowercase, or =PROPER(A1) to capitalize the first letter of every word. Because Excel lacks a native Sentence Case or true Title Case formula, paste bulk columns into Case Converted for instant one-click cleanup without helper columns.',
    howToSteps: [
      { name: 'Insert Helper Column or Copy Range', text: 'Select your messy Excel column or create an adjacent helper column.' },
      { name: 'Apply Formula or Case Converted', text: 'Enter =LOWER(A2), =UPPER(A2), or =PROPER(A2)—or paste directly into the Case Converted box above.' },
      { name: 'Paste Values Only', text: 'Copy the formula output and press Ctrl+Shift+V (Paste Values) so you can delete the helper column.' },
    ],
    tables: [
      {
        caption: 'Excel & Google Sheets Case Conversion Formulas',
        headers: ['Target Case', 'Excel / Google Sheets Formula', 'Example Output (from "john DOE")'],
        rows: [
          ['UPPERCASE', '=UPPER(A2)', 'JOHN DOE'],
          ['lowercase', '=LOWER(A2)', 'john doe'],
          ['Proper Case (Each Word)', '=PROPER(A2)', 'John Doe'],
          ['Sentence Case (Workaround)', '=UPPER(LEFT(A2,1))&LOWER(MID(A2,2,LEN(A2)))', 'John doe'],
          ['Clean Spaces + Proper', '=PROPER(TRIM(A2))', 'John Doe'],
        ],
      },
    ],
    useCases: [
      { persona: 'CRM & Sales Analysts', description: 'Clean 10,000-row exported contact lists before HubSpot or Salesforce import.' },
      { persona: 'Finance & Accounting Teams', description: 'Standardize vendor names and SKU codes across invoices.' },
      { persona: 'SEO & Content Ops', description: 'Convert keyword export sheets to true AP Title Case without =PROPER() errors.' },
      { persona: 'HR Teams', description: 'Normalize employee directories and location fields.' },
    ],
    faqs: [
      {
        question: 'Does Excel have a built-in Sentence Case formula?',
        answer:
          'No. Excel only provides UPPER, LOWER, and PROPER. Use =UPPER(LEFT(A2,1))&LOWER(MID(A2,2,LEN(A2))) for single sentences, or paste multi-sentence cells into our Sentence Case Converter.',
      },
      {
        question: 'How do I convert ALL CAPS to Proper Case in Excel without formulas?',
        answer:
          'You can use Excel Flash Fill (Ctrl+E after typing the first example) or paste the column into Case Converted, click Capitalized Case, and paste back.',
      },
      {
        question: 'Why does =PROPER() fail on headlines like "Guide To Seo"?',
        answer: '=PROPER() blindly capitalizes every word including "To" and "Of". Use our Title Case Converter for true AP/MLA/Chicago rules.',
      },
    ],
    relatedToolPaths: [
      { title: 'Capitalized / Proper Case Converter', path: '/capitalized-case-converter/' },
      { title: 'Lowercase Converter', path: '/lowercase-converter/' },
      { title: 'Uppercase Converter', path: '/uppercase-converter/' },
      { title: 'Remove Extra Spaces', path: '/remove-spaces/' },
    ],
    relatedBlogPaths: [
      { title: 'How to Convert Case in Excel: UPPER, LOWER, PROPER & Sentence Case', path: '/blog/convert-case-in-excel-formulas/' },
      { title: 'How to Convert Google Docs & Google Sheets Text Case', path: '/blog/google-docs-sheets-case-conversion/' },
    ],
    imgSlug: 'guide-excel-case',
    beforeSample: '=PROPER(A2)',
    afterSample: 'John Doe',
  },
  {
    slug: 'microsoft-word-case-converter',
    canonicalPath: '/guides/microsoft-word-case-converter/',
    name: 'Microsoft Word Case Guide',
    titleTag: 'How to Convert Highlighted Text Case in Microsoft Word',
    metaDescription:
      'Master Shift+F3, Ribbon Change Case menu, and Mac Fn+Shift+F3 shortcuts in Microsoft Word—or get text case converted instantly online.',
    h1: 'How to Convert Highlighted Text Case in Microsoft Word',
    heroSubtitle:
      'Master Shift+F3, the Home > Change Case menu, and Mac shortcuts—or get your text case converted instantly above.',
    defaultMode: 'lowercase',
    primaryKeyword: 'how to convert highlighted to lower case in word',
    answerCapsule:
      'To convert highlighted text case in Microsoft Word, select your text and press Shift + F3 on Windows (or Fn + Shift + F3 on Mac) to cycle between Sentence case, lowercase, and UPPERCASE. For Capitalize Each Word or tOGGLE cASE, click the Aa Change Case button on the Home tab.',
    howToSteps: [
      { name: 'Highlight Target Text', text: 'Select the sentence, paragraph, or Ctrl+A (all text) inside your Word document.' },
      { name: 'Press Shift+F3 or Open Aa Menu', text: 'Press Shift+F3 repeatedly to cycle through lowercase, UPPERCASE, and Capitalize Each Word.' },
      { name: 'Or Paste Into Case Converted', text: 'For true AP/MLA Title Case or stripping hidden PDF formatting, use the live converter above.' },
    ],
    tables: [
      {
        caption: 'Microsoft Word Change Case Shortcuts (Windows & Mac)',
        headers: ['Action', 'Windows Shortcut', 'Mac Shortcut / Menu'],
        rows: [
          ['Cycle Sentence / UPPER / lower', 'Shift + F3', 'Fn + Shift + F3'],
          ['All 5 Modes (incl. tOGGLE cASE)', 'Home > Aa (Change Case)', 'Home > Aa (Change Case)'],
          ['Small Caps (Formatting Only)', 'Ctrl + Shift + K', 'Cmd + Shift + K'],
          ['All Caps (Formatting Only)', 'Ctrl + Shift + A', 'Cmd + Shift + A'],
        ],
      },
    ],
    useCases: [
      { persona: 'Students & Academics', description: 'Fix accidentally capitalized essay paragraphs in seconds.' },
      { persona: 'Legal & Paralegal Teams', description: 'Convert ALL CAPS boilerplate clauses into clean Sentence case.' },
      { persona: 'Business & Report Writers', description: 'Standardize Word and PowerPoint slide headings consistently.' },
      { persona: 'Editors', description: 'Fix inverted Caps Lock mistakes using tOGGLE cASE.' },
    ],
    faqs: [
      {
        question: 'Why isn\'t Shift+F3 working on my laptop?',
        answer:
          'Many laptops enable Media/Action keys on the F1–F12 row by default. Hold the Fn key while pressing Shift+F3 (Fn+Shift+F3), or click the Aa Change Case icon in the Home Ribbon.',
      },
      {
        question: 'How do I convert all caps in Word to sentence case?',
        answer: 'Select the ALL CAPS paragraph, click Home > Aa (Change Case), and choose Sentence case.',
      },
      {
        question: 'Why does Ctrl+Shift+A not actually change copied text case?',
        answer: 'Ctrl+Shift+A applies visual font formatting ("All Caps") rather than mutating characters. When pasted into plain text, letters revert to lowercase.',
      },
    ],
    relatedToolPaths: [
      { title: 'Lowercase Converter', path: '/lowercase-converter/' },
      { title: 'Sentence Case Converter', path: '/sentence-case-converter/' },
      { title: 'Toggle Case Converter', path: '/toggle-case-converter/' },
      { title: 'Remove Text Formatting', path: '/remove-text-formatting/' },
    ],
    relatedBlogPaths: [
      { title: 'How to Convert Highlighted Text to Lowercase in Microsoft Word', path: '/blog/convert-highlighted-text-lowercase-word/' },
      { title: 'How to Fix Accidental Caps Lock Text in Seconds', path: '/blog/fix-accidental-caps-lock-text/' },
    ],
    imgSlug: 'guide-word-case',
    beforeSample: 'Shift + F3',
    afterSample: 'lowercase / UPPER',
  },
  {
    slug: 'programming-case-conversion',
    canonicalPath: '/guides/programming-case-conversion/',
    name: 'Programming Case Conversion Guide',
    titleTag: 'Programming Case Conversion Guide (Python, JS, Java, SQL, C++)',
    metaDescription:
      'Complete developer reference for string case conversion and naming conventions across Python, JavaScript, SQL, Java, and C++.',
    h1: 'Programming Case Conversion Guide (Python, JS, SQL, Java, C++)',
    heroSubtitle:
      'Compare native string casing methods, locale pitfalls, and camelCase/snake_case conventions across major languages.',
    defaultMode: 'camel_case',
    primaryKeyword: 'programming case conversion',
    answerCapsule:
      'Modern programming languages convert string casing via built-in methods—Python uses .lower(), .upper(), and .title(); JavaScript uses .toLowerCase() and .toUpperCase(); SQL uses LOWER(), UPPER(), and INITCAP(); and Java uses .toLowerCase(Locale.ROOT) to prevent Turkish-I locale bugs. Use Case Converted above to switch identifiers between camelCase, PascalCase, snake_case, and kebab-case.',
    howToSteps: [
      { name: 'Paste Identifiers or Prose', text: 'Paste variable lists, SQL columns, or JSON keys into the converter above.' },
      { name: 'Pick Target Convention', text: 'Select camelCase, PascalCase, snake_case, SCREAMING_SNAKE_CASE, kebab-case, or dot.case.' },
      { name: 'Apply Locale-Safe Code', text: 'Use Locale.ROOT (Java) or unsigned char casts (C++) in production code.' },
    ],
    tables: [
      {
        caption: 'String Casing Methods & Conventions Across 5 Languages',
        headers: ['Language', 'Lower / Upper Methods', 'Preferred Variable Convention'],
        rows: [
          ['Python', 's.lower(), s.upper(), s.title()', 'snake_case (functions/vars), PascalCase (classes)'],
          ['JavaScript / TypeScript', 's.toLowerCase(), s.toUpperCase()', 'camelCase (vars/fns), PascalCase (React/classes)'],
          ['SQL (PostgreSQL / MySQL)', 'LOWER(col), UPPER(col), INITCAP(col)', 'snake_case (tables & columns)'],
          ['Java', 's.toLowerCase(Locale.ROOT)', 'camelCase (methods/vars), PascalCase (classes)'],
          ['C++', 'std::transform with static_cast<unsigned char>', 'snake_case or camelCase per styleguide'],
        ],
      },
    ],
    useCases: [
      { persona: 'Full-Stack Engineers', description: 'Map snake_case PostgreSQL columns to TypeScript camelCase interfaces cleanly.' },
      { persona: 'Backend & API Teams', description: 'Avoid locale-dependent casing bugs in Java and C++.' },
      { persona: 'Python & Data Engineers', description: 'Replace buggy .title() on apostrophes with regex or Title Case rules.' },
      { persona: 'DevOps & Platform Teams', description: 'Standardize .env SCREAMING_SNAKE_CASE and Kubernetes kebab-case.' },
    ],
    faqs: [
      {
        question: 'Why does Python .title() break on apostrophes like "don\'t"?',
        answer: 'Python\'s str.title() treats apostrophes as word boundaries, outputting "Don\'T". Use regex or Case Converted for accurate English Title Case.',
      },
      {
        question: 'What is the Java Turkish-I locale bug?',
        answer: 'Calling "TITLE".toLowerCase() under a Turkish system locale turns "I" into dotless "ı" instead of ASCII "i". Always pass Locale.ROOT.',
      },
      {
        question: 'Why must C++ std::toupper cast char to unsigned char?',
        answer: 'Passing negative signed char values (such as UTF-8 bytes) directly to std::toupper causes undefined behavior in C/C++.',
      },
    ],
    relatedToolPaths: [
      { title: 'Camel Case Converter', path: '/camel-case-converter/' },
      { title: 'Snake Case Converter', path: '/snake-case-converter/' },
      { title: 'Pascal Case Converter', path: '/pascal-case-converter/' },
      { title: 'Kebab Case Converter', path: '/kebab-case-converter/' },
    ],
    relatedBlogPaths: [
      { title: 'How to Convert String Case in Python', path: '/blog/python-convert-string-case/' },
      { title: 'How to Convert String Case in Java & C++ Without Locale Bugs', path: '/blog/java-cpp-string-case-conversion/' },
    ],
    imgSlug: 'guide-programming-case',
    beforeSample: 'user_id -> userId',
    afterSample: 'Locale.ROOT safe',
  },
  {
    slug: 'title-capitalization-rules',
    canonicalPath: '/guides/title-capitalization-rules/',
    name: 'Title Capitalization Rules',
    titleTag: 'Title Capitalization Rules (AP, MLA, Chicago & APA Lookup)',
    metaDescription:
      'Are "is", "on", "for", "with", and "and" capitalized in a title? Check our interactive AP, MLA, Chicago & APA Title Case lookup table + live converter.',
    h1: 'Title Capitalization Rules (AP, MLA, Chicago & APA)',
    heroSubtitle:
      'Instant answers for prepositions ("on", "in", "for", "with", "and") plus a live Title Case converter right in the Hero.',
    defaultMode: 'title_case',
    primaryKeyword: 'is on capitalized in a title',
    answerCapsule:
      'In Title Case, always capitalize the first word, the last word, nouns, verbs (including short verbs like "Is" and "Be"), adjectives, adverbs, and pronouns. Articles ("a", "an", "the") and coordinating conjunctions ("and", "but", "for") stay lowercase mid-title. AP and APA capitalize prepositions of 4+ letters ("With", "From"), whereas MLA and Chicago lowercase all prepositions.',
    howToSteps: [
      { name: 'Select Your Style Guide', text: 'Choose AP, MLA, Chicago, or APA in the Title Case Style dropdown above.' },
      { name: 'Paste Your Headline', text: 'Paste your essay, blog post, or book title and click Title Case (Alt+T).' },
      { name: 'Verify Tricky Words', text: 'Cross-check prepositions and conjunctions in the lookup table below.' },
    ],
    tables: [
      {
        caption: 'Stylebook Comparison: 4 Major Title Case Standards',
        headers: ['Rule', 'AP Stylebook', 'APA (7th Ed.)', 'MLA (9th Ed.)', 'Chicago (18th Ed.)'],
        rows: [
          ['First & last word', 'Capitalize', 'Capitalize', 'Capitalize', 'Capitalize'],
          ['Verbs ("Is", "Are", "Be")', 'Capitalize', 'Capitalize', 'Capitalize', 'Capitalize'],
          ['Articles ("a", "an", "the")', 'Lowercase', 'Lowercase', 'Lowercase', 'Lowercase'],
          ['Short prepositions ("on", "in", "for")', 'Lowercase', 'Lowercase', 'Lowercase', 'Lowercase'],
          ['4+ letter prepositions ("with", "from")', 'Capitalize', 'Capitalize', 'Lowercase', 'Lowercase'],
        ],
      },
    ],
    useCases: [
      { persona: 'Journalists & Content Writers', description: 'Follow AP Stylebook 4-letter preposition rules effortlessly.' },
      { persona: 'College Students', description: 'Submit flaw-free MLA and APA research paper titles.' },
      { persona: 'Book Authors & Editors', description: 'Apply Chicago Manual of Style rules to chapters and subtitles.' },
      { persona: 'SEO Specialists', description: 'Craft high-CTR blog H1s and meta title tags.' },
    ],
    faqs: [
      {
        question: 'Is "on" capitalized in a title?',
        answer: 'No. "On" is a 2-letter preposition and stays lowercase in AP, MLA, Chicago, and APA unless it is the very first or last word of the title or immediately follows a colon.',
      },
      {
        question: 'Is "for" capitalized in titles?',
        answer: 'No. "For" (3 letters) is lowercase mid-title across all major style guides.',
      },
      {
        question: 'Should "with" be capitalized in a title?',
        answer: 'It depends on your style guide: AP and APA capitalize "With" (because it has 4+ letters), while MLA and Chicago keep "with" lowercase.',
      },
      {
        question: 'Is "is" capitalized in a title?',
        answer: 'Yes! Even though "is" only has 2 letters, it is a verb, and verbs are always capitalized in every Title Case standard.',
      },
    ],
    relatedToolPaths: [
      { title: 'Title Case Converter', path: '/title-case-converter/' },
      { title: 'Sentence Case Converter', path: '/sentence-case-converter/' },
      { title: 'Capitalized / Proper Case', path: '/capitalized-case-converter/' },
      { title: 'Kebab Case URL Slug', path: '/kebab-case-converter/' },
    ],
    relatedBlogPaths: [
      { title: 'Title Capitalization Rules: AP, MLA, Chicago & APA Compared', path: '/blog/title-capitalization-rules-guide/' },
      { title: 'Sentence Case vs. Title Case: When to Use Each', path: '/blog/sentence-case-vs-title-case/' },
    ],
    imgSlug: 'guide-title-rules',
    beforeSample: 'guide with seo on web',
    afterSample: 'Guide With SEO on Web',
    includeTitleLookup: true,
  },
  {
    slug: 'resume-capitalization-rules',
    canonicalPath: '/guides/resume-capitalization-rules/',
    name: 'Resume Capitalization Rules',
    titleTag: 'Resume Capitalization Rules — Are Job Titles Capitalized?',
    metaDescription:
      'Learn when to capitalize job titles, degrees, departments, and section headers on resumes and cover letters + instant Proper Case tool.',
    h1: 'Resume Capitalization Rules — Are Job Titles Capitalized?',
    heroSubtitle:
      'Clear rules for capitalizing job titles, academic degrees, and CV headers + live case converter above.',
    defaultMode: 'title_case',
    primaryKeyword: 'are job titles capitalized',
    answerCapsule:
      'On a resume, capitalize job titles when they stand alone in your Experience header or directly precede a person\'s name (e.g., "Senior Product Manager"). Keep generic job titles lowercase inside cover letter body sentences (e.g., "working as a software engineer"). Always capitalize formal degrees (Bachelor of Science) and official section headings.',
    howToSteps: [
      { name: 'Paste Resume Headings', text: 'Paste job titles, company names, or bullet headings into the converter above.' },
      { name: 'Apply Title Case or Proper Case', text: 'Format Experience role headers with Title Case and keep prose bullets in Sentence case.' },
      { name: 'Audit Generic vs Specific Roles', text: 'Follow the resume capitalization matrix below before exporting your PDF.' },
    ],
    tables: [
      {
        caption: 'Resume & Cover Letter Capitalization Cheat Sheet',
        headers: ['Context', 'Capitalization Rule', 'Correct Example'],
        rows: [
          ['Standalone Resume Role Header', 'Capitalize (Title Case)', 'Senior Software Engineer — Acme Corp'],
          ['Job Title Inside Cover Letter Sentence', 'Lowercase (Generic role)', 'I am applying for the product manager role.'],
          ['Job Title Directly Before a Name', 'Capitalize', 'Reported directly to Director of Engineering Jane Doe'],
          ['Academic Degrees (Formal vs General)', 'Capitalize formal; lowercase general', 'Bachelor of Arts vs. bachelor\'s degree'],
          ['Departments & Teams', 'Lowercase (unless proper name)', 'led the marketing team vs. Department of Finance'],
        ],
      },
    ],
    useCases: [
      { persona: 'Job Seekers & Graduates', description: 'Polish resume headings and LinkedIn experience titles consistently.' },
      { persona: 'Career Coaches & Recruiters', description: 'Standardize candidate CVs cleanly before client submission.' },
      { persona: 'Executive Applicants', description: 'Format C-Suite titles accurately in bios and cover letters.' },
      { persona: 'Academic Applicants', description: 'Capitalize formal degrees and fellowships correctly on CVs.' },
    ],
    faqs: [
      {
        question: 'Are job titles capitalized on a resume?',
        answer: 'Yes—when used as standalone role headings under Work Experience (e.g., "Marketing Manager"), capitalize them in Title Case. Inside bullet-point prose or cover letter sentences, keep generic roles lowercase.',
      },
      {
        question: 'Should "bachelor\'s degree" be capitalized on a resume?',
        answer: 'Capitalize the formal degree name ("Bachelor of Science in Computer Science"), but keep general references lowercase ("earned a bachelor\'s degree").',
      },
      {
        question: 'Are resume section headers best in Title Case or ALL CAPS?',
        answer: 'Both are acceptable in ATS systems, though Title Case or subtle CSS uppercase with clean text underneath parses most reliably in automated applicant tracking software.',
      },
    ],
    relatedToolPaths: [
      { title: 'Title Case Converter', path: '/title-case-converter/' },
      { title: 'Capitalized / Proper Case', path: '/capitalized-case-converter/' },
      { title: 'Sentence Case Converter', path: '/sentence-case-converter/' },
      { title: 'Remove Text Formatting', path: '/remove-text-formatting/' },
    ],
    relatedBlogPaths: [
      { title: 'Are Job Titles Capitalized on Resumes and Cover Letters?', path: '/blog/are-job-titles-capitalized-resume/' },
      { title: 'Sentence Case vs. Title Case: When to Use Each', path: '/blog/sentence-case-vs-title-case/' },
    ],
    imgSlug: 'guide-resume-rules',
    beforeSample: 'senior product manager',
    afterSample: 'Senior Product Manager',
  },
];

export function getGuideByPath(canonicalPath: string): GuidePageData | undefined {
  return ALL_GUIDES.find((g) => g.canonicalPath === canonicalPath);
}
