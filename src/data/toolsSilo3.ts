import { ToolPageData } from './types';

export const SILO3_TOOLS: ToolPageData[] = [
  {
    slug: 'remove-text-formatting',
    canonicalPath: '/remove-text-formatting/',
    name: 'Remove Text Formatting',
    silo: 'Clean & Code',
    siloAnchor: '/sitemap/#clean-code',
    mode: 'remove_formatting',
    titleTag: 'Remove Text Formatting & Plain Text Converter — Case Converted',
    metaDescription:
      'Strip bold, italics, HTML tags, links, gray backgrounds, and weird fonts from ChatGPT, Word, or PDF copy-paste in 1 click.',
    h1: 'Remove Text Formatting & Plain Text Converter',
    heroSubtitle:
      'Strip bold, links, HTML styles & weird fonts into clean plain text—get your text case converted and cleaned locally.',
    primaryKeyword: 'remove formatting',
    secondaryKeywords: ['remove text formatting', 'clear formatting', 'strip html formatting'],
    answerCapsule:
      'A Remove Text Formatting tool strips hidden HTML tags, inline CSS font styles, dark/gray background shading, zero-width characters, and smart quotes left behind when copying from ChatGPT, Word, Google Docs, or PDFs. It outputs pure, unstyled UTF-8 plain text ready for any CMS, email client, or code editor.',
    examples: [
      { input: '<span style="background:#eee"><b>Hello</b> “World”</span>', output: 'Hello "World"', note: 'Removes HTML tags, gray spans, and smart quotes' },
      { input: 'Text\u00A0with\u200Bhidden\u200Bspaces', output: 'Text with hidden spaces', note: 'Replaces non-breaking and zero-width spaces' },
    ],
    howToSteps: [
      { name: 'Paste Input Text', text: 'Paste formatted text copied from ChatGPT, Microsoft Word, Notion, or PDFs.' },
      { name: 'Select Case Mode', text: 'Click Remove Formatting (then optionally Title Case or Sentence case).' },
      { name: 'Copy or Export', text: 'Click Copy Output to paste spotless plain text into Gmail, WordPress, or Slack.' },
    ],
    useCases: [
      { persona: 'AI & Content Writers', description: 'Strip gray background boxes and hidden spans copied from ChatGPT or Claude.' },
      { persona: 'CMS & WordPress Editors', description: 'Clean Word and Google Docs HTML bloat before publishing.' },
      { persona: 'Email Marketers', description: 'Avoid broken font sizes and dark-mode contrast bugs in newsletters.' },
      { persona: 'Legal & HR Teams', description: 'Sanitize contract clauses copied from PDF documents.' },
      { persona: 'Developers', description: 'Convert curly smart quotes into straight ASCII quotes safe for JSON and code.' },
      { persona: 'Students', description: 'Strip inconsistent formatting when assembling research notes.' },
    ],
    rulesHeading: 'Remove Formatting vs. OS Paste-Without-Formatting Shortcuts',
    rulesColumns: ['Method', 'What It Removes', 'Limitation'],
    rulesRows: [
      { dimension: 'Case Converted Stripper', primaryValue: 'HTML tags, zero-width chars, smart quotes, NBSP', comparisonValue: 'None — works in bulk across browsers' },
      { dimension: 'Ctrl+Shift+V (Windows)', primaryValue: 'Rich-text clipboard HTML/RTF', comparisonValue: 'Keeps zero-width spaces & curly quotes' },
      { dimension: 'Cmd+Option+Shift+V (Mac)', primaryValue: 'Rich-text clipboard styling', comparisonValue: 'Does not normalize casing or extra line breaks' },
    ],
    faqs: [
      {
        question: 'What is the difference between plain text and rich text?',
        answer:
          'Rich text carries hidden HTML/RTF metadata for fonts, colors, links, and backgrounds. Plain text contains only raw Unicode characters so it inherits your destination app\'s native styling.',
      },
      {
        question: 'What is the shortcut to paste without formatting?',
        answer:
          'Press Ctrl+Shift+V on Windows/Linux or Cmd+Option+Shift+V on Mac. Use Case Converted when you also want to strip zero-width spaces, smart quotes, or change letter casing.',
      },
      {
        question: 'Why does copying from ChatGPT leave a gray background?',
        answer:
          'Web chat interfaces wrap text in styled HTML <div> and <span> elements. Pasting into Case Converted strips those hidden wrappers immediately.',
      },
      {
        question: 'Can I convert cleaned text directly to Title Case or Sentence case?',
        answer: 'Yes! Click Remove Formatting first, then click Title Case or Sentence case in the same workspace.',
      },
      {
        question: 'Is pasted confidential text stored on any server?',
        answer: 'No, all sanitization happens locally inside your browser.',
      },
    ],
    relatedToolSlugs: ['plain-text-converter', 'remove-spaces', 'markdown-formatter', 'title-case-converter'],
    relatedGuidePaths: [
      { title: 'MS Word Case Guide', path: '/guides/microsoft-word-case-converter/', summary: 'Clean up Word formatting and letter casing quickly.' },
      { title: 'Excel Case Guide', path: '/guides/excel-case-converter/', summary: 'Prepare clean text before pasting into spreadsheets.' },
    ],
    relatedBlogPaths: [
      { title: 'How to Remove Text Formatting When Copying from ChatGPT & PDFs', path: '/blog/remove-text-formatting-copy-paste/', summary: 'Why hidden HTML spans break emails and how to strip them.' },
      { title: 'Cleaning Dirty CSV, Markdown & AI-Generated Text', path: '/blog/clean-csv-markdown-ai-text-workflow/', summary: '4-step editorial cleanup pipeline before publishing.' },
    ],
    heroImgSlug: 'hero-remove-formatting',
    sectionImgSlug: 'remove-formatting',
    beforeSample: '<b>Styled</b> “Text”',
    afterSample: 'Styled "Text"',
  },
  {
    slug: 'plain-text-converter',
    canonicalPath: '/plain-text-converter/',
    name: 'Plain Text Converter',
    silo: 'Clean & Code',
    siloAnchor: '/sitemap/#clean-code',
    mode: 'plain_text',
    titleTag: 'Plain Text Converter — Unstyled UTF-8 Case Converted',
    metaDescription:
      'Convert formatted documents, HTML snippets, and styled Unicode text into pure UTF-8 plain text in 1 click.',
    h1: 'Plain Text Converter — Unstyled UTF-8 Text Online',
    heroSubtitle:
      'Convert formatted documents and styled rich text into clean, unstyled UTF-8 plain text with zero server uploads.',
    primaryKeyword: 'plain text converter',
    secondaryKeywords: ['convert to plain text', 'rich text to plain text', 'plain text generator'],
    answerCapsule:
      'A Plain Text converter strips all visual markup, combining accents, invisible zero-width characters, and non-breaking spaces from rich documents, turning them into clean unstyled UTF-8 plain text. Download the result directly as a portable .txt file or copy it straight into any editor.',
    examples: [
      { input: '<h1>Headline</h1>\u00A0—\u200B“Quote”', output: 'Headline — "Quote"', note: 'Clean UTF-8 plain text output' },
    ],
    howToSteps: [
      { name: 'Paste Input Text', text: 'Paste styled copy or HTML snippets into the Plain Text Converter.' },
      { name: 'Select Case Mode', text: 'Click Plain Text to strip markup and normalize invisible artifacts.' },
      { name: 'Copy or Export', text: 'Click Copy Output or Download .TXT to save a clean plain-text file.' },
    ],
    useCases: [
      { persona: 'Technical Writers', description: 'Export clean .txt files for READMEs and changelogs.' },
      { persona: 'Email Authors', description: 'Ensure transactional emails have clean plain-text fallbacks.' },
      { persona: 'Database Admins', description: 'Sanitize multi-line descriptions before CSV export.' },
      { persona: 'Journalists', description: 'Extract clean copy from web clippings.' },
      { persona: 'Developers', description: 'Strip accidental HTML tags from scraped strings.' },
      { persona: 'Students', description: 'Convert rich notes into clean study outlines.' },
    ],
    rulesHeading: 'Plain Text (.txt) vs. Rich Text (.rtf / HTML)',
    rulesColumns: ['Attribute', 'Plain Text', 'Rich Text / HTML'],
    rulesRows: [
      { dimension: 'File Size & Portability', primaryValue: 'Tiny, universal across every OS', comparisonValue: 'Bloated with style tags' },
      { dimension: 'Fonts & Colors', primaryValue: 'None — adopts target app styling', comparisonValue: 'Hardcoded spans and inline CSS' },
      { dimension: 'Version Control (Git)', primaryValue: 'Clean line-by-line diffs', comparisonValue: 'Noisy markup diffs' },
    ],
    faqs: [
      { question: 'Does Plain Text keep line breaks and paragraphs?', answer: 'Yes, paragraph breaks and normal spaces are preserved cleanly.' },
      { question: 'Can I download the output as a .txt file?', answer: 'Yes, click Download .TXT below the editor to save a UTF-8 plain text file.' },
      { question: 'What is the difference between Plain Text and Markdown Formatter?', answer: 'Plain Text removes HTML and rich-text styling, while Markdown Formatter strips Markdown symbols like #, **, and [links]().' },
      { question: 'Does Plain Text remove smart curly quotes?', answer: 'Yes, curly quotes are normalized to straight ASCII quotes.' },
      { question: 'Can I also convert the plain text to Sentence case?', answer: 'Yes, click Sentence case right after converting to plain text.' },
    ],
    relatedToolSlugs: ['remove-text-formatting', 'markdown-formatter', 'remove-spaces', 'sentence-case-converter'],
    relatedGuidePaths: [
      { title: 'MS Word Case Guide', path: '/guides/microsoft-word-case-converter/', summary: 'Fix Word casing after stripping formatting.' },
      { title: 'Excel Case Guide', path: '/guides/excel-case-converter/', summary: 'Paste clean plain text into Excel cells.' },
    ],
    relatedBlogPaths: [
      { title: 'How to Remove Text Formatting When Copying', path: '/blog/remove-text-formatting-copy-paste/', summary: 'Why plain text prevents broken CMS styling.' },
      { title: 'Cleaning Dirty CSV & Markdown Text', path: '/blog/clean-csv-markdown-ai-text-workflow/', summary: 'Editorial cleanup workflow.' },
    ],
    heroImgSlug: 'hero-plain-text',
    sectionImgSlug: 'plain-text',
    beforeSample: '<p>Rich <em>Text</em></p>',
    afterSample: 'Rich Text',
  },
  {
    slug: 'remove-spaces',
    canonicalPath: '/remove-spaces/',
    name: 'Remove Extra Spaces',
    silo: 'Clean & Code',
    siloAnchor: '/sitemap/#clean-code',
    mode: 'remove_spaces',
    titleTag: 'Remove Extra Spaces Online — Clean Whitespace & Line Breaks',
    metaDescription:
      'Strip double spaces, leading/trailing tabs, and excessive blank lines from PDF copy-paste in 1 click.',
    h1: 'Remove Extra Spaces & Whitespace Online',
    heroSubtitle:
      'Strip double spaces, leading tabs, and excessive blank lines from PDFs and CSVs in one click.',
    primaryKeyword: 'remove spaces online',
    secondaryKeywords: ['online space remover', 'remove extra spaces', 'whitespace cleaner'],
    answerCapsule:
      'A Remove Extra Spaces tool collapses consecutive spaces and tabs into single word spaces, trims leading and trailing whitespace on every line, and normalizes triple+ blank lines down to clean paragraph breaks. It is essential for cleaning copy-paste text from PDFs, spreadsheets, and OCR scans.',
    examples: [
      { input: '  Hello     world   from   PDF  ', output: 'Hello world from PDF', note: 'Preserves single spaces between words' },
    ],
    howToSteps: [
      { name: 'Paste Input Text', text: 'Paste spaced-out PDF paragraphs or messy CSV values.' },
      { name: 'Select Case Mode', text: 'Click Remove Extra Spaces to collapse double spaces and trim lines.' },
      { name: 'Copy or Export', text: 'Copy the tightened text or download as .txt.' },
    ],
    useCases: [
      { persona: 'PDF & Research Readers', description: 'Fix jagged spaces from justified academic PDFs.' },
      { persona: 'Excel & CSV Analysts', description: 'Equivalent to Excel =TRIM() across multi-line blocks.' },
      { persona: 'SEO & Content Editors', description: 'Eliminate accidental double spaces before publishing.' },
      { persona: 'Developers', description: 'Normalize indented logs or copied terminal output.' },
      { persona: 'OCR Reviewers', description: 'Clean scanned document spacing artifacts fast.' },
      { persona: 'Copywriters', description: 'Tighten draft copy without losing paragraph structure.' },
    ],
    rulesHeading: 'Whitespace Cleanup Rules',
    rulesColumns: ['Whitespace Type', 'Action Taken', 'Result'],
    rulesRows: [
      { dimension: 'Multiple inline spaces / tabs', primaryValue: 'Collapsed to 1 space', comparisonValue: '"a   b" → "a b"' },
      { dimension: 'Leading / trailing line spaces', primaryValue: 'Trimmed cleanly', comparisonValue: '"  line  " → "line"' },
      { dimension: '3+ consecutive empty lines', primaryValue: 'Collapsed to 1 blank line', comparisonValue: 'Preserves paragraph breaks' },
    ],
    faqs: [
      {
        question: 'How do I remove extra spaces while preserving single word spacing?',
        answer: 'Click Remove Extra Spaces—it collapses runs of two or more spaces into a single space while keeping words cleanly separated.',
      },
      { question: 'Is this equivalent to Excel =TRIM()?', answer: 'Yes, it behaves just like =TRIM() across every line in your text.' },
      { question: 'Does it preserve paragraph breaks?', answer: 'Yes, single blank lines between paragraphs are kept intact while excessive empty gaps are collapsed.' },
      { question: 'Can I also remove underscores?', answer: 'Yes, use our Remove Underscores tool in the quick bar.' },
      { question: 'Does it work on huge 50K+ character documents?', answer: 'Yes, large inputs run in our Web Worker without freezing the browser.' },
    ],
    relatedToolSlugs: ['remove-underscores', 'remove-text-formatting', 'plain-text-converter', 'sentence-case-converter'],
    relatedGuidePaths: [
      { title: 'Excel Case Guide', path: '/guides/excel-case-converter/', summary: 'Combine TRIM and PROPER/UPPER workflows.' },
      { title: 'MS Word Case Guide', path: '/guides/microsoft-word-case-converter/', summary: 'Clean up Word spacing and casing.' },
    ],
    relatedBlogPaths: [
      { title: 'Cleaning Dirty CSV, Markdown & AI-Generated Text', path: '/blog/clean-csv-markdown-ai-text-workflow/', summary: 'Trim spaces and strip formatting in 4 steps.' },
      { title: 'How to Remove Text Formatting', path: '/blog/remove-text-formatting-copy-paste/', summary: 'Clean PDF and ChatGPT copy-paste.' },
    ],
    heroImgSlug: 'hero-remove-spaces',
    sectionImgSlug: 'remove-spaces',
    beforeSample: '  extra   spaces  ',
    afterSample: 'extra spaces',
  },
  {
    slug: 'remove-underscores',
    canonicalPath: '/remove-underscores/',
    name: 'Remove Underscores',
    silo: 'Clean & Code',
    siloAnchor: '/sitemap/#clean-code',
    mode: 'remove_underscores',
    titleTag: 'Remove Underscores From Text Online — Case Converted',
    metaDescription:
      'Replace underscores (_) with clean spaces in 1 click. Convert file_names and snake_case variables into readable titles.',
    h1: 'Remove Underscores From Text Online',
    heroSubtitle:
      'Convert file_names, image_assets, and snake_case variables into clean, human-readable text in one click.',
    primaryKeyword: 'remove underscore from text',
    secondaryKeywords: ['remove underscores online', 'replace underscore with space', 'snake_case to words'],
    answerCapsule:
      'A Remove Underscores tool replaces every underscore character (_) or consecutive underscore run with a clean single space. It lets writers, SEOs, and analysts instantly convert snake_case identifiers, database column headers, and exported filenames (like annual_sales_report) into readable prose ready for Title Case or kebab-case.',
    examples: [
      { input: 'annual_sales_report_2026', output: 'annual sales report 2026', note: 'Turns filenames into readable phrases' },
    ],
    howToSteps: [
      { name: 'Paste Input Text', text: 'Paste filenames, SQL columns, or underscored tags.' },
      { name: 'Select Case Mode', text: 'Click Remove Underscores to replace underscores with spaces.' },
      { name: 'Copy or Export', text: 'Optionally click Title Case or kebab-case, then Copy Output.' },
    ],
    useCases: [
      { persona: 'SEOs & Webmasters', description: 'Convert old underscore URL slugs into space-separated text or kebab-case.' },
      { persona: 'Data & BI Analysts', description: 'Turn SQL column names like total_gross_margin into chart labels.' },
      { persona: 'Photographers & Media Teams', description: 'Convert camera and asset filenames into clean captions.' },
      { persona: 'Developers', description: 'Turn snake_case variable lists into documentation headings.' },
      { persona: 'E-Commerce Ops', description: 'Clean product SKU tags into readable names.' },
      { persona: 'Writers', description: 'Prepare underscored outlines for Title Case formatting.' },
    ],
    rulesHeading: 'Underscore Replacement Workflow',
    rulesColumns: ['Step', 'Input', 'Output'],
    rulesRows: [
      { dimension: '1. Remove Underscores', primaryValue: 'annual_sales_report', comparisonValue: 'annual sales report' },
      { dimension: '2. Optional Title Case', primaryValue: 'annual sales report', comparisonValue: 'Annual Sales Report' },
      { dimension: '3. Optional kebab-case', primaryValue: 'annual_sales_report', comparisonValue: 'annual-sales-report' },
    ],
    faqs: [
      { question: 'Can I turn removed underscores straight into Title Case?', answer: 'Yes! Click Remove Underscores, then click Title Case in the same editor.' },
      { question: 'What happens to double underscores like __init__?', answer: 'Consecutive underscores collapse cleanly into a single space.' },
      { question: 'Why replace underscores in URLs with hyphens?', answer: 'Google treats hyphens as word separators, whereas underscores join tokens together.' },
      { question: 'Does it alter numbers or hyphens?', answer: 'No, only underscore characters are replaced.' },
      { question: 'Can I process hundreds of filenames at once?', answer: 'Yes, multi-line lists convert instantaneously.' },
    ],
    relatedToolSlugs: ['snake-case-converter', 'kebab-case-converter', 'remove-spaces', 'title-case-converter'],
    relatedGuidePaths: [
      { title: 'Programming Case Guide', path: '/guides/programming-case-conversion/', summary: 'Convert between snake_case and readable identifiers.' },
      { title: 'Excel Case Guide', path: '/guides/excel-case-converter/', summary: 'Clean exported column names cleanly.' },
    ],
    relatedBlogPaths: [
      { title: 'How URL Slug Casing Impacts SEO & Crawl Budget', path: '/blog/url-slug-lowercase-kebab-case-seo/', summary: 'Why hyphens outperform underscores in URLs.' },
      { title: 'camelCase vs. snake_case vs. kebab-case', path: '/blog/camelcase-vs-snakecase-vs-kebabcase/', summary: 'Choose the right naming convention.' },
    ],
    heroImgSlug: 'hero-remove-underscores',
    sectionImgSlug: 'remove-underscores',
    beforeSample: 'my_file_name',
    afterSample: 'my file name',
  },
  {
    slug: 'binary-code-translator',
    canonicalPath: '/binary-code-translator/',
    name: 'Binary Code Translator',
    silo: 'Clean & Code',
    siloAnchor: '/sitemap/#clean-code',
    mode: 'binary_encode',
    titleTag: 'Binary Code Translator — Text to 8-Bit Binary & Decode',
    metaDescription:
      'Encode ASCII/UTF-8 text into 8-bit binary (01000001) or decode binary back into readable text cleanly inside your browser.',
    h1: 'Binary Code Translator — Encode & Decode UTF-8 Binary',
    heroSubtitle:
      'Decode or encode ASCII/UTF-8 strings into 8-bit binary bytes cleanly in your browser with zero server uploads.',
    primaryKeyword: 'translate kode biner',
    secondaryKeywords: ['binary code translator', 'text to binary', 'binary to text'],
    answerCapsule:
      'A Binary Code Translator encodes UTF-8 text characters into space-separated 8-bit binary bytes (for example, "A" becomes 01000001 and "a" becomes 01100001) and decodes valid 8-bit binary sequences back into plain text. Notice how toggling bit 5 (32) transforms uppercase ASCII letters directly into lowercase.',
    examples: [
      { input: 'Aa', output: '01000001 01100001', note: 'Uppercase A vs lowercase a differ by bit 5 (value 32)' },
      { input: '01001000 01101001', output: 'Hi', note: 'Decodes 8-bit binary back to UTF-8 text' },
    ],
    howToSteps: [
      { name: 'Paste Input Text', text: 'Paste plain text or space-separated 8-bit binary bytes.' },
      { name: 'Select Case Mode', text: 'Click Text to Binary to encode, or Binary to Text in the mode chips to decode.' },
      { name: 'Copy or Export', text: 'Copy the binary or decoded string in one click.' },
    ],
    useCases: [
      { persona: 'Computer Science Students', description: 'Visualize how ASCII uppercase and lowercase letters are stored in binary.' },
      { persona: 'CTF & Security Learners', description: 'Decode binary challenge payloads safely offline.' },
      { persona: 'Embedded & Protocol Engineers', description: 'Inspect byte-level UTF-8 encodings for serial protocols.' },
      { persona: 'Educators', description: 'Demonstrate the 32-offset ASCII bit trick in classrooms.' },
      { persona: 'Developers', description: 'Verify multibyte UTF-8 encoding of accented characters and emojis.' },
      { persona: 'Puzzle Creators', description: 'Encode short clues into binary strings.' },
    ],
    rulesHeading: 'ASCII Bit-Level Uppercase vs. Lowercase Comparison',
    rulesColumns: ['Character', 'Decimal Code', '8-Bit Binary'],
    rulesRows: [
      { dimension: 'Uppercase "A"', primaryValue: '65', comparisonValue: '01000001' },
      { dimension: 'Lowercase "a"', primaryValue: '97 (65 + 32)', comparisonValue: '01100001' },
      { dimension: 'Uppercase "Z"', primaryValue: '90', comparisonValue: '01011010' },
      { dimension: 'Lowercase "z"', primaryValue: '122 (90 + 32)', comparisonValue: '01111010' },
    ],
    faqs: [
      {
        question: 'How do 8-bit binary numbers map to letters?',
        answer:
          'Each byte represents a decimal value 0–255 in ASCII/UTF-8. Uppercase A–Z occupy 65–90, and lowercase a–z occupy 97–122 (exactly +32, which is bit 5).',
      },
      {
        question: 'What is the difference between ASCII and UTF-8?',
        answer:
          'ASCII covers 128 English characters in 1 byte each, while UTF-8 is backward-compatible with ASCII and uses 2–4 bytes for accented letters, global scripts, and emojis.',
      },
      {
        question: 'Can this tool decode binary back to text?',
        answer: 'Yes! Select Binary to Text in the mode bar to decode space-separated 8-bit binary.',
      },
      { question: 'Does it support emojis and non-English letters?', answer: 'Yes, it uses the browser\'s native TextEncoder/TextDecoder for full UTF-8 support.' },
      { question: 'Is my input sent to an API?', answer: 'No, all bit encoding runs locally in browser memory.' },
    ],
    relatedToolSlugs: ['hex-to-text-converter', 'utf8-encoding', 'lowercase-converter', 'uppercase-converter'],
    relatedGuidePaths: [
      { title: 'Programming Case Guide', path: '/guides/programming-case-conversion/', summary: 'String encoding and locale-safe case handling.' },
      { title: 'Title Capitalization Rules', path: '/guides/title-capitalization-rules/', summary: 'Typography standards beyond raw bytes.' },
    ],
    relatedBlogPaths: [
      { title: 'Binary, Hexadecimal & UTF-8 Encoding: How Computers Store Letter Case', path: '/blog/binary-hex-utf8-ascii-letter-case/', summary: 'Explore the 32-offset bit trick and UTF-8 multibyte casing.' },
      { title: 'How to Convert String Case in Java & C++', path: '/blog/java-cpp-string-case-conversion/', summary: 'Avoid byte and locale bugs in C++ and Java.' },
    ],
    heroImgSlug: 'hero-binary',
    sectionImgSlug: 'binary',
    beforeSample: 'Aa',
    afterSample: '01000001 01100001',
  },
  {
    slug: 'hex-to-text-converter',
    canonicalPath: '/hex-to-text-converter/',
    name: 'Hex to Text Converter',
    silo: 'Clean & Code',
    siloAnchor: '/sitemap/#clean-code',
    mode: 'hex_decode',
    titleTag: 'Hex to Text Converter — Translate Hexadecimal to Text',
    metaDescription:
      'Translate hexadecimal (hex) byte strings to readable UTF-8 text or encode text to hex in 1 click inside your browser.',
    h1: 'Hex to Text Converter — Translate Hexadecimal Online',
    heroSubtitle:
      'Translate hexadecimal strings to readable UTF-8 text or encode plain strings to hex bytes locally.',
    primaryKeyword: 'translate hexadecimal to text',
    secondaryKeywords: ['hex to text converter', 'text to hex', 'hexadecimal decoder'],
    answerCapsule:
      'A Hex to Text Converter decodes base-16 hexadecimal byte pairs (like 48 65 6c 6c 6f or 0x4869) into readable UTF-8 text and also encodes text strings into hexadecimal notation. Developers use it to inspect API payloads, memory dumps, URL percent escapes, and character encodings safely.',
    examples: [
      { input: '48 65 6c 6c 6f', output: 'Hello', note: 'Decodes space-separated or continuous hex bytes' },
      { input: 'Hi', output: '48 69', note: 'Encodes text to hexadecimal using Text to Hex' },
    ],
    howToSteps: [
      { name: 'Paste Input Text', text: 'Paste hex bytes (with or without spaces or 0x) or plain text.' },
      { name: 'Select Case Mode', text: 'Click Hex to Text to decode, or Text to Hex in the quick bar to encode.' },
      { name: 'Copy or Export', text: 'Copy your decoded text or hex payload in one click.' },
    ],
    useCases: [
      { persona: 'Backend & API Developers', description: 'Inspect hex-encoded tokens and webhook headers locally.' },
      { persona: 'Security Analysts', description: 'Decode obfuscated hex strings without touching external web APIs.' },
      { persona: 'Network Engineers', description: 'Read packet payload hex dumps as plain UTF-8 text.' },
      { persona: 'CS Students', description: 'Verify ASCII-to-hex conversions in homework and labs.' },
      { persona: 'Database Admins', description: 'Decode hex-stored BLOB text snippets.' },
      { persona: 'QA Engineers', description: 'Verify multi-byte character hex representations.' },
    ],
    rulesHeading: 'ASCII Letter Case in Hexadecimal vs. Binary',
    rulesColumns: ['Character', 'Hexadecimal', 'Binary'],
    rulesRows: [
      { dimension: 'A', primaryValue: '0x41', comparisonValue: '01000001' },
      { dimension: 'a', primaryValue: '0x61 (+0x20)', comparisonValue: '01100001' },
      { dimension: 'Space', primaryValue: '0x20', comparisonValue: '00100000' },
    ],
    faqs: [
      { question: 'Does Hex to Text handle 0x prefixes and continuous strings?', answer: 'Yes! Both "48 69", "0x48 0x69", and "4869" decode accurately.' },
      { question: 'Can I convert plain text into hexadecimal too?', answer: 'Yes, click Text to Hex in the quick mode strip.' },
      { question: 'Does it support UTF-8 emojis and accented characters?', answer: 'Yes, multi-byte UTF-8 hex sequences decode cleanly via TextDecoder.' },
      { question: 'Why is hex preferred over binary for debugging?', answer: 'One byte takes 2 hex digits instead of 8 binary digits, making payloads 4x more compact.' },
      { question: 'Is any pasted payload logged?', answer: 'Never—conversion is 100% client-side.' },
    ],
    relatedToolSlugs: ['binary-code-translator', 'utf8-encoding', 'lowercase-converter', 'plain-text-converter'],
    relatedGuidePaths: [
      { title: 'Programming Case Guide', path: '/guides/programming-case-conversion/', summary: 'String and byte conventions across languages.' },
      { title: 'Excel Case Guide', path: '/guides/excel-case-converter/', summary: 'Clean decoded text for spreadsheets.' },
    ],
    relatedBlogPaths: [
      { title: 'Binary, Hexadecimal & UTF-8 Encoding', path: '/blog/binary-hex-utf8-ascii-letter-case/', summary: 'How hex and binary encode uppercase and lowercase letters.' },
      { title: 'How to Convert String Case in Java & C++', path: '/blog/java-cpp-string-case-conversion/', summary: 'Avoid char signedness and locale bugs.' },
    ],
    heroImgSlug: 'hero-hex',
    sectionImgSlug: 'hex',
    beforeSample: '48 65 6c 6c 6f',
    afterSample: 'Hello',
  },
  {
    slug: 'utf8-encoding',
    canonicalPath: '/utf8-encoding/',
    name: 'UTF-8 Encoding Converter',
    silo: 'Clean & Code',
    siloAnchor: '/sitemap/#clean-code',
    mode: 'utf8_encode',
    titleTag: 'UTF-8 Encoding Tool — URL & String Percent Encoder',
    metaDescription:
      'Encode strings to UTF-8 percent-encoded URL-safe format cleanly in your browser. Zero server uploads.',
    h1: 'UTF-8 Encoding Converter — Safe String & URL Encoder',
    heroSubtitle:
      'Encode Unicode strings, spaces, and special symbols into clean UTF-8 percent-encoded output instantly.',
    primaryKeyword: 'utf encode',
    secondaryKeywords: ['utf-8 encoding', 'utf8 url encoder', 'percent encode text'],
    answerCapsule:
      'A UTF-8 Encoding converter encodes non-ASCII characters, spaces, and reserved URL symbols into RFC 3986 percent-encoded UTF-8 sequences (e.g., spaces become %20 and accented characters encode as multi-byte %XX sequences). It ensures international text transmits safely across query parameters, APIs, and headers.',
    examples: [
      { input: 'Case Converted & Café', output: 'Case%20Converted%20%26%20Caf%C3%A9', note: 'Safe UTF-8 percent encoding' },
    ],
    howToSteps: [
      { name: 'Paste Input Text', text: 'Paste query values, Unicode phrases, or filenames.' },
      { name: 'Select Case Mode', text: 'Click UTF-8 Percent Encode to generate RFC-safe encoded output.' },
      { name: 'Copy or Export', text: 'Copy your encoded string directly into URLs or API requests.' },
    ],
    useCases: [
      { persona: 'Web & API Developers', description: 'Encode query parameters safely before testing REST endpoints.' },
      { persona: 'SEO Engineers', description: 'Inspect how non-ASCII characters percent-encode in URLs.' },
      { persona: 'QA Testers', description: 'Test internationalized input handling across forms.' },
      { persona: 'Email Marketers', description: 'Encode UTM parameters and mailto links cleanly.' },
      { persona: 'Localization Engineers', description: 'Verify UTF-8 byte lengths of translated strings.' },
      { persona: 'Security Testers', description: 'Inspect percent-encoded payloads offline.' },
    ],
    rulesHeading: 'UTF-8 Encoding vs. Plain Text Normalization',
    rulesColumns: ['Tool', 'Purpose', 'Example Output'],
    rulesRows: [
      { dimension: 'UTF-8 Percent Encode', primaryValue: 'URL/API-safe transmission', comparisonValue: 'Caf%C3%A9' },
      { dimension: 'Plain Text Converter', primaryValue: 'Readable unstyled text', comparisonValue: 'Cafe' },
      { dimension: 'Hex Converter', primaryValue: 'Raw byte inspection', comparisonValue: '43 61 66 c3 a9' },
    ],
    faqs: [
      { question: 'Why does UTF-8 encode "é" as two bytes (%C3%A9)?', answer: 'Characters outside 7-bit ASCII require 2 to 4 bytes in UTF-8, and each byte is percent-encoded individually.' },
      { question: 'Does UTF-8 casing differ from ASCII?', answer: 'Yes! Unicode SpecialCasing handles multi-character mappings like German ß → SS and Turkish dotted İ.' },
      { question: 'Is this tool using standard encodeURIComponent?', answer: 'Yes, it follows standard ECMAScript UTF-8 RFC 3986 encoding.' },
      { question: 'Should I use UTF-8 percent encoding or kebab-case for SEO slugs?', answer: 'Always prefer clean ASCII lowercase kebab-case for readable SEO URL slugs.' },
      { question: 'Does any pasted string leave my browser?', answer: 'Never.' },
    ],
    relatedToolSlugs: ['hex-to-text-converter', 'binary-code-translator', 'kebab-case-converter', 'plain-text-converter'],
    relatedGuidePaths: [
      { title: 'Programming Case Guide', path: '/guides/programming-case-conversion/', summary: 'Locale-safe casing in Java, C++, Python, and JS.' },
      { title: 'Excel Case Guide', path: '/guides/excel-case-converter/', summary: 'Fix CSV UTF-8 encoding and casing issues.' },
    ],
    relatedBlogPaths: [
      { title: 'Binary, Hexadecimal & UTF-8 Encoding', path: '/blog/binary-hex-utf8-ascii-letter-case/', summary: 'ASCII vs UTF-8 multibyte casing explained.' },
      { title: 'How to Convert String Case in Java & C++', path: '/blog/java-cpp-string-case-conversion/', summary: 'Why Locale.ROOT prevents Turkish-I bugs.' },
    ],
    heroImgSlug: 'hero-utf8',
    sectionImgSlug: 'utf8',
    beforeSample: 'Café & Text',
    afterSample: 'Caf%C3%A9%20%26%20Text',
  },
  {
    slug: 'markdown-formatter',
    canonicalPath: '/markdown-formatter/',
    name: 'Markdown Formatter',
    silo: 'Clean & Code',
    siloAnchor: '/sitemap/#clean-code',
    mode: 'markdown_formatter',
    titleTag: 'Markdown to Plain Text Formatter — Case Converted',
    metaDescription:
      'Strip Markdown hashes, bold asterisks, backticks, blockquotes, and links into clean plain text in 1 click.',
    h1: 'Markdown to Plain Text Formatter Online',
    heroSubtitle:
      'Convert .md Markdown syntax (# headings, **bold**, [links]()) into clean plain text ready for email or docs.',
    primaryKeyword: '.md to text',
    secondaryKeywords: ['markdown formatter', 'strip markdown', 'markdown to plain text'],
    answerCapsule:
      'A Markdown Formatter strips Markdown syntax characters—such as # headings, **bold** and *italic* asterisks, inline `code` backticks, > blockquotes, and [anchor](url) brackets—leaving clean, readable plain text. It is ideal for pasting AI responses or README docs into emails, slides, and Word documents.',
    examples: [
      { input: '## **Case Converted** [Docs](https://www.caseconverted.online/)', output: 'Case Converted Docs', note: 'Removes Markdown syntax while keeping readable text' },
    ],
    howToSteps: [
      { name: 'Paste Input Text', text: 'Paste Markdown from GitHub, Obsidian, Notion, or AI assistants.' },
      { name: 'Select Case Mode', text: 'Click Markdown to Plain to strip syntax markers instantly.' },
      { name: 'Copy or Export', text: 'Copy the clean prose or apply Title Case / Sentence case.' },
    ],
    useCases: [
      { persona: 'Developers & Maintainers', description: 'Turn GitHub READMEs and changelogs into clean release emails.' },
      { persona: 'AI Workflow Users', description: 'Remove ** and ### markers from AI-generated drafts.' },
      { persona: 'Content Managers', description: 'Prep Markdown articles for plain-text CMS fields or social posts.' },
      { persona: 'Product Managers', description: 'Move Notion/Linear specs cleanly into slide decks.' },
      { persona: 'Students', description: 'Convert Obsidian study notes into clean essays.' },
      { persona: 'Technical Writers', description: 'Measure true word counts without Markdown syntax inflation.' },
    ],
    rulesHeading: 'Markdown Elements Stripped Automatically',
    rulesColumns: ['Markdown Syntax', 'Raw Input', 'Plain Output'],
    rulesRows: [
      { dimension: 'Headings (#..######)', primaryValue: '## Title Case', comparisonValue: 'Title Case' },
      { dimension: 'Bold / Italic (** / *)', primaryValue: '**important** *note*', comparisonValue: 'important note' },
      { dimension: 'Links ([text](url))', primaryValue: '[Case Converted](/)', comparisonValue: 'Case Converted' },
    ],
    faqs: [
      { question: 'Does stripping Markdown keep the link anchor text?', answer: 'Yes! [Link Text](https://...) becomes "Link Text" while removing the raw URL syntax.' },
      { question: 'Can I also remove extra blank lines left after stripping headings?', answer: 'Yes, click Remove Extra Spaces right after Markdown to Plain.' },
      { question: 'Does this support .md file uploads?', answer: 'Yes! Click Upload .TXT and select any .md or .txt file.' },
      { question: 'Can I convert the stripped Markdown to Sentence case?', answer: 'Yes, all core case modes remain one click away in the toolbar.' },
      { question: 'Is any uploaded .md file sent to a server?', answer: 'No, FileReader reads your file 100% locally.' },
    ],
    relatedToolSlugs: ['remove-text-formatting', 'plain-text-converter', 'remove-spaces', 'sentence-case-converter'],
    relatedGuidePaths: [
      { title: 'MS Word Case Guide', path: '/guides/microsoft-word-case-converter/', summary: 'Paste cleaned Markdown into Word effortlessly.' },
      { title: 'Title Capitalization Rules', path: '/guides/title-capitalization-rules/', summary: 'Polish stripped Markdown headings.' },
    ],
    relatedBlogPaths: [
      { title: 'Cleaning Dirty CSV, Markdown & AI-Generated Text', path: '/blog/clean-csv-markdown-ai-text-workflow/', summary: '4-step cleanup pipeline before publishing.' },
      { title: 'How to Remove Text Formatting', path: '/blog/remove-text-formatting-copy-paste/', summary: 'Strip rich text and AI formatting cleanly.' },
    ],
    heroImgSlug: 'hero-markdown',
    sectionImgSlug: 'markdown',
    beforeSample: '## **Hello** World',
    afterSample: 'Hello World',
  },
];
