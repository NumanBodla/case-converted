/* Dedicated Web Worker for large-text (>50,000 chars) case conversions */
const ARTICLES = new Set(['a', 'an', 'the']);
const CONJ = new Set(['and', 'but', 'for', 'nor', 'or', 'so', 'yet']);
const SHORT_PREP = new Set(['at', 'by', 'for', 'in', 'of', 'on', 'to', 'up', 'as', 'per', 'via', 'off', 'out']);
const LONG_PREP = new Set(['with', 'from', 'into', 'over', 'upon', 'onto', 'near', 'like', 'than', 'down', 'past', 'amid']);

function isMinor(word, style) {
  if (ARTICLES.has(word) || CONJ.has(word) || SHORT_PREP.has(word)) return true;
  if (style === 'MLA' || style === 'Chicago') return LONG_PREP.has(word);
  return false;
}

function capWord(word) {
  const m = word.match(/^([^A-Za-z]*)([A-Za-z])(.*)$/);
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
        if (tokens[i].trim() && /[A-Za-z]/.test(tokens[i])) idxs.push(i);
      }
      if (!idxs.length) return line;
      const first = idxs[0];
      const last = idxs[idxs.length - 1];
      return tokens
        .map((tok, i) => {
          if (!/[A-Za-z]/.test(tok)) return tok;
          const clean = tok.replace(/^[^A-Za-z]+|[^A-Za-z]+$/g, '').toLowerCase();
          if (i === first || i === last || !isMinor(clean, style)) return capWord(tok);
          return tok.toLowerCase();
        })
        .join('');
    })
    .join('');
}

function splitWords(line) {
  return line
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
    .replace(/[_\-.]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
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
        .replace(/(^\s*|[.!?]\s+|\n\s*)([a-z])/g, (_, p, c) => p + c.toUpperCase())
        .replace(/\bi(?=('m|'ve|'ll|'d|\b))/g, 'I');
    case 'capitalized_case':
      return input.toLowerCase().replace(/(^|[\s\-_/("'])([a-z])/g, (_, s, c) => s + c.toUpperCase());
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
      return input.replace(/<[^>]+>/g, '').replace(/[\u200B-\u200D\uFEFF]/g, '');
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
