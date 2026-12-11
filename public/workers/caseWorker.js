/* Dedicated Web Worker for large-text (>50,000 chars) case conversions */
const ARTICLES = new Set(['a', 'an', 'the']);
const CONJ = new Set(['and', 'but', 'for', 'nor', 'or', 'so', 'yet']);
const SHORT_PREP = new Set(['at', 'by', 'for', 'in', 'of', 'on', 'to', 'up', 'as', 'per', 'via', 'off', 'out']);
const LONG_PREP = new Set(['with', 'from', 'into', 'over', 'upon', 'onto', 'near', 'like', 'than', 'down', 'past', 'amid']);

const SMART_PRESERVE_TERMS = {
  nasa: 'NASA',
  api: 'API',
  apis: 'APIs',
  seo: 'SEO',
  usa: 'USA',
  uk: 'UK',
  eu: 'EU',
  html: 'HTML',
  css: 'CSS',
  sql: 'SQL',
  json: 'JSON',
  xml: 'XML',
  http: 'HTTP',
  https: 'HTTPS',
  url: 'URL',
  urls: 'URLs',
  uuid: 'UUID',
  pdf: 'PDF',
  pdfs: 'PDFs',
  csv: 'CSV',
  crm: 'CRM',
  ui: 'UI',
  ux: 'UX',
  ai: 'AI',
  llm: 'LLM',
  llms: 'LLMs',
  cpu: 'CPU',
  gpu: 'GPU',
  ram: 'RAM',
  sdk: 'SDK',
  ide: 'IDE',
  cli: 'CLI',
  faq: 'FAQ',
  faqs: 'FAQs',
  ascii: 'ASCII',
  utf: 'UTF',
  mla: 'MLA',
  apa: 'APA',
  saas: 'SaaS',
  iphone: 'iPhone',
  ipad: 'iPad',
  macos: 'macOS',
  ios: 'iOS',
  chatgpt: 'ChatGPT',
  openai: 'OpenAI',
  youtube: 'YouTube',
  github: 'GitHub',
  linkedin: 'LinkedIn',
  javascript: 'JavaScript',
  typescript: 'TypeScript',
  postgresql: 'PostgreSQL',
  mysql: 'MySQL',
  powerpoint: 'PowerPoint',
  wordpress: 'WordPress',
  ebay: 'eBay',
  tiktok: 'TikTok',
  instagram: 'Instagram',
};

function isMinor(word, style) {
  if (ARTICLES.has(word) || CONJ.has(word) || SHORT_PREP.has(word)) return true;
  if (style === 'MLA' || style === 'Chicago') return LONG_PREP.has(word);
  return false;
}

function applySmartPreserve(word) {
  const m = word.match(/^([^A-Za-z0-9]*)([A-Za-z0-9]+)([^A-Za-z0-9]*)$/);
  if (!m) return null;
  const p = SMART_PRESERVE_TERMS[m[2].toLowerCase()];
  return p ? m[1] + p + m[3] : null;
}

function capWord(word) {
  const smart = applySmartPreserve(word);
  if (smart) return smart;
  const m = word.match(/^([^A-Za-zÀ-ÖØ-öø-ÿ]*)([A-Za-zÀ-ÖØ-öø-ÿ])(.*)$/);
  return m ? m[1] + m[2].toUpperCase() + m[3].toLowerCase() : word;
}

function toTitleCase(input, style) {
  return input
    .split(/(\r?\n)/)
    .map((line) => {
      if (line === '\n' || line === '\r\n') return line;
      const tokens = line.split(/(\s+)/);
      const idxs = [];
      for (let i = 0; i < tokens.length; i++) {
        if (tokens[i].trim() && /[A-Za-zÀ-ÖØ-öø-ÿ]/.test(tokens[i])) idxs.push(i);
      }
      if (!idxs.length) return line;
      const first = idxs[0];
      const last = idxs[idxs.length - 1];
      return tokens
        .map((tok, i) => {
          if (!/[A-Za-zÀ-ÖØ-öø-ÿ]/.test(tok)) return tok;
          const clean = tok.replace(/^[^A-Za-z]+|[^A-Za-z]+$/g, '').toLowerCase();
          const prevTok = i >= 2 ? tokens[i - 2] : '';
          const afterColon = /[:?!.]$/.test(prevTok.trim());
          if (i === first || i === last || afterColon || !isMinor(clean, style)) return capWord(tok);
          return tok.toLowerCase();
        })
        .join('');
    })
    .join('');
}

function isNoisyMixedCaseWord(sub) {
  if (/^[a-z][A-Z]{2,}[a-z]*$/.test(sub)) return true;
  const parts = sub
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
    .split(' ')
    .filter(Boolean);
  return (
    (parts.length >= 3 && parts.filter((p) => p.length === 1).length >= 2) ||
    (parts.length >= 3 && parts.every((p) => p.length <= 2))
  );
}

function splitWords(line) {
  const words = [];
  const rawTokens = line.trim().split(/\s+/).filter(Boolean);
  for (const rawTok of rawTokens) {
    const trimmed = rawTok.replace(/^[^a-zA-Z0-9]+|[^a-zA-Z0-9]+$/g, '');
    if (!trimmed) continue;
    const subTokens = trimmed.split(/[_\-.]+/).filter(Boolean);
    for (const sub of subTokens) {
      const clean = sub.replace(/[^a-zA-Z0-9]/g, '');
      if (!clean) continue;
      if (isNoisyMixedCaseWord(clean)) {
        words.push(clean.toLowerCase());
      } else {
        const camelParts = clean
          .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
          .replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
          .split(' ')
          .filter(Boolean);
        words.push(...camelParts);
      }
    }
  }
  return words;
}

function transformLines(input, fn) {
  return input
    .split(/\r?\n/)
    .map((line) => (line.trim() === '' ? '' : fn(line)))
    .join('\n');
}

function convert(input, mode, titleStyle) {
  switch (mode) {
    case 'lowercase':
      return input.toLowerCase();
    case 'uppercase':
    case 'all_caps':
      return input.toUpperCase();
    case 'title_case':
      return toTitleCase(input, titleStyle || 'AP');
    case 'sentence_case':
      return input
        .toLowerCase()
        .replace(/(^\s*|[.!?]\s+|\n\s*)([a-zà-öø-ÿ])/g, (_, p, c) => p + c.toUpperCase())
        .replace(/\bi(?=('m|'ve|'ll|'d|\b))/g, 'I')
        .replace(/\b[A-Za-z0-9]+\b/g, (w) => SMART_PRESERVE_TERMS[w.toLowerCase()] || w);
    case 'capitalized_case':
      return input.toLowerCase().replace(/(^|[\s\-_/("'])([a-zà-öø-ÿ])/g, (_, s, c) => s + c.toUpperCase());
    case 'toggle_case':
      return Array.from(input, (c) => (c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase())).join('');
    case 'camel_case':
      return transformLines(input, (l) =>
        splitWords(l)
          .map((w, i) => {
            const c = w.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
            return i === 0 ? c : c.charAt(0).toUpperCase() + c.slice(1);
          })
          .join('')
      );
    case 'pascal_case':
      return transformLines(input, (l) =>
        splitWords(l)
          .map((w) => {
            const c = w.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
            return c ? c.charAt(0).toUpperCase() + c.slice(1) : '';
          })
          .join('')
      );
    case 'snake_case':
      return transformLines(input, (l) =>
        splitWords(l)
          .map((w) => w.replace(/[^a-zA-Z0-9]/g, '').toLowerCase())
          .filter(Boolean)
          .join('_')
      );
    case 'screaming_snake_case':
      return transformLines(input, (l) =>
        splitWords(l)
          .map((w) => w.replace(/[^a-zA-Z0-9]/g, '').toUpperCase())
          .filter(Boolean)
          .join('_')
      );
    case 'kebab_case':
      return transformLines(input, (l) =>
        splitWords(l)
          .map((w) => w.replace(/[^a-zA-Z0-9]/g, '').toLowerCase())
          .filter(Boolean)
          .join('-')
      );
    case 'dot_case':
      return transformLines(input, (l) =>
        splitWords(l)
          .map((w) => w.replace(/[^a-zA-Z0-9]/g, '').toLowerCase())
          .filter(Boolean)
          .join('.')
      );
    case 'remove_formatting':
    case 'plain_text':
      return input
        .replace(/<[^>]+>/g, '')
        .replace(/&nbsp;/gi, ' ')
        .replace(/&amp;/gi, '&')
        .replace(/&lt;/gi, '<')
        .replace(/&gt;/gi, '>')
        .replace(/&quot;/gi, '"')
        .replace(/&#39;|&apos;/gi, "'")
        .replace(/^#{1,6}\s+/gm, '')
        .replace(/!\[([^\]]*)\]\([^)]+\)/g, '$1')
        .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
        .replace(/`{1,3}([^`]+)`{1,3}/g, '$1')
        .replace(/(\*\*|__)(.*?)\1/g, '$2')
        .replace(/\*([^*\n]+?)\*/g, '$1')
        .replace(/(^|\s)_([^_\n]+?)_(?=\s|$|[.,!?;:])/g, '$1$2')
        .replace(/[\u200B-\u200D\uFEFF\u0300-\u036f]/g, '')
        .replace(/[\u2018\u2019]/g, "'")
        .replace(/[\u201C\u201D]/g, '"')
        .replace(/\u00A0/g, ' ');
    case 'remove_spaces':
      return input
        .split(/\r?\n/)
        .map((l) => l.replace(/[ \t]+/g, ' ').trim())
        .join('\n')
        .replace(/\n{3,}/g, '\n\n')
        .trim();
    case 'remove_underscores':
      return input.replace(/_+/g, ' ');
    default:
      return input;
  }
}

self.onmessage = function (e) {
  const { id, text, mode, titleStyle } = e.data;
  const output = convert(text, mode, titleStyle);
  self.postMessage({ id, output });
};
