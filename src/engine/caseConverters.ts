export type CaseMode =
  | 'lowercase'
  | 'uppercase'
  | 'all_caps'
  | 'title_case'
  | 'sentence_case'
  | 'capitalized_case'
  | 'toggle_case'
  | 'alternating_case'
  | 'spongebob_case'
  | 'camel_case'
  | 'pascal_case'
  | 'snake_case'
  | 'screaming_snake_case'
  | 'kebab_case'
  | 'dot_case'
  | 'remove_formatting'
  | 'plain_text'
  | 'remove_spaces'
  | 'remove_underscores'
  | 'markdown_formatter'
  | 'binary_encode'
  | 'binary_decode'
  | 'hex_encode'
  | 'hex_decode'
  | 'utf8_encode'
  | 'small_text'
  | 'superscript'
  | 'subscript'
  | 'strikethrough'
  | 'underline'
  | 'mirror_text'
  | 'upside_down'
  | 'invisible_text'
  | 'unicode_fancy';

export type TitleStyle = 'AP' | 'MLA' | 'Chicago' | 'APA';

export interface TextStats {
  characters: number;
  charactersNoSpaces: number;
  words: number;
  sentences: number;
  lines: number;
}

export const MODE_LABELS: Record<CaseMode, string> = {
  lowercase: 'lower case',
  uppercase: 'UPPER CASE',
  all_caps: 'ALL CAPS',
  title_case: 'Title Case',
  sentence_case: 'Sentence case',
  capitalized_case: 'Capitalized Case',
  toggle_case: 'tOGGLE cASE',
  alternating_case: 'aLtErNaTiNg cAsE',
  spongebob_case: 'SpOnGeBoB CaSe',
  camel_case: 'camelCase',
  pascal_case: 'PascalCase',
  snake_case: 'snake_case',
  screaming_snake_case: 'SCREAMING_SNAKE_CASE',
  kebab_case: 'kebab-case',
  dot_case: 'dot.case',
  remove_formatting: 'Remove Formatting',
  plain_text: 'Plain Text',
  remove_spaces: 'Remove Extra Spaces',
  remove_underscores: 'Remove Underscores',
  markdown_formatter: 'Markdown to Plain',
  binary_encode: 'Text to Binary',
  binary_decode: 'Binary to Text',
  hex_encode: 'Text to Hex',
  hex_decode: 'Hex to Text',
  utf8_encode: 'UTF-8 Percent Encode',
  small_text: 'ˢᵐᵃˡˡ ᵀᵉˣᵗ',
  superscript: 'ˢᵘᵖᵉʳˢᶜʳⁱᵖᵗ',
  subscript: 'ₛᵤbₛcᵣᵢₚₜ',
  strikethrough: 'S̶t̶r̶i̶k̶e̶t̶h̶r̶o̶u̶g̶h̶',
  underline: 'U̲n̲d̲e̲r̲l̲i̲n̲e̲',
  mirror_text: 'ɈxɘT ɿoɿɿiM',
  upside_down: 'uʍoᗡ ǝpᴉsd∩',
  invisible_text: 'Invisible Text (U+200B)',
  unicode_fancy: '𝐔𝐧𝐢𝐜𝐨𝐝𝐞 𝐁𝐨𝐥𝐝',
};

const ARTICLES = new Set(['a', 'an', 'the']);
const COORDINATING_CONJUNCTIONS = new Set(['and', 'but', 'for', 'nor', 'or', 'so', 'yet']);
const SHORT_PREPOSITIONS = new Set([
  'at',
  'by',
  'for',
  'in',
  'of',
  'on',
  'to',
  'up',
  'as',
  'per',
  'via',
  'off',
  'out',
]);
const LONG_PREPOSITIONS = new Set([
  'with',
  'from',
  'into',
  'over',
  'upon',
  'onto',
  'near',
  'like',
  'than',
  'down',
  'past',
  'amid',
]);

function isMinorWord(wordLower: string, style: TitleStyle): boolean {
  if (ARTICLES.has(wordLower) || COORDINATING_CONJUNCTIONS.has(wordLower)) {
    return true;
  }
  if (SHORT_PREPOSITIONS.has(wordLower)) {
    return true;
  }
  if (style === 'MLA' || style === 'Chicago') {
    return LONG_PREPOSITIONS.has(wordLower);
  }
  // AP and APA capitalize prepositions of 4+ letters (e.g., "With", "From", "Into")
  return false;
}

function capitalizeWordPreserveLeadingPunct(word: string): string {
  const match = word.match(/^([^A-Za-zÀ-ÖØ-öø-ÿ]*)([A-Za-zÀ-ÖØ-öø-ÿ])(.*)$/);
  if (!match) return word;
  return `${match[1]}${match[2].toUpperCase()}${match[3].toLowerCase()}`;
}

export function toTitleCase(input: string, style: TitleStyle = 'AP'): string {
  if (!input) return '';
  return input
    .split(/(\r?\n)/)
    .map((line) => {
      if (line === '\n' || line === '\r\n') return line;
      const tokens = line.split(/(\s+)/);
      const wordIndices: number[] = [];
      tokens.forEach((tok, idx) => {
        if (tok.trim().length > 0 && /[A-Za-zÀ-ÖØ-öø-ÿ]/.test(tok)) {
          wordIndices.push(idx);
        }
      });
      if (wordIndices.length === 0) return line;
      const firstWordIdx = wordIndices[0];
      const lastWordIdx = wordIndices[wordIndices.length - 1];

      return tokens
        .map((tok, idx) => {
          if (!/[A-Za-zÀ-ÖØ-öø-ÿ]/.test(tok)) return tok;

          // Handle hyphenated words per style guide rules
          if (tok.includes('-')) {
            const parts = tok.split('-');
            return parts
              .map((part, pIdx) => {
                const clean = part.replace(/^[^A-Za-z]+|[^A-Za-z]+$/g, '').toLowerCase();
                const isFirstOrLast = idx === firstWordIdx || idx === lastWordIdx;
                if (pIdx === 0) {
                  return isFirstOrLast || !isMinorWord(clean, style)
                    ? capitalizeWordPreserveLeadingPunct(part)
                    : part.toLowerCase();
                }
                // Capitalize second part unless it is a minor short word in Chicago/MLA
                return isMinorWord(clean, style) && style !== 'AP' && style !== 'APA'
                  ? part.toLowerCase()
                  : capitalizeWordPreserveLeadingPunct(part);
              })
              .join('-');
          }

          const clean = tok.replace(/^[^A-Za-z]+|[^A-Za-z]+$/g, '').toLowerCase();
          const prevToken = idx >= 2 ? tokens[idx - 2] : '';
          const afterColon = /[:?!.]$/.test(prevToken.trim());
          if (idx === firstWordIdx || idx === lastWordIdx || afterColon) {
            return capitalizeWordPreserveLeadingPunct(tok);
          }
          if (isMinorWord(clean, style)) {
            return tok.toLowerCase();
          }
          return capitalizeWordPreserveLeadingPunct(tok);
        })
        .join('');
    })
    .join('');
}

export function toSentenceCase(input: string): string {
  if (!input) return '';
  let result = input.toLowerCase();
  // Capitalize first letter of string or after sentence-ending punctuation (. ! ?) or newline
  result = result.replace(/(^\s*|[.!?]\s+|\n\s*)([a-zà-öø-ÿ])/g, (_m, prefix: string, ch: string) => {
    return `${prefix}${ch.toUpperCase()}`;
  });
  // Preserve standalone English pronoun "I" and contractions like "I'm", "I've", "I'll", "I'd"
  result = result.replace(/\bi(?=('m|'ve|'ll|'d|\b))/g, 'I');
  return result;
}

export function toCapitalizedCase(input: string): string {
  if (!input) return '';
  return input.toLowerCase().replace(/(^|[\s\-_/("'])([a-zà-öø-ÿ])/g, (_m, sep: string, ch: string) => {
    return `${sep}${ch.toUpperCase()}`;
  });
}

export function toToggleCase(input: string): string {
  let out = '';
  for (const ch of input) {
    const upper = ch.toUpperCase();
    const lower = ch.toLowerCase();
    if (ch === upper && ch !== lower) {
      out += lower;
    } else if (ch === lower && ch !== upper) {
      out += upper;
    } else {
      out += ch;
    }
  }
  return out;
}

export function toAlternatingCase(input: string, deterministic = true): string {
  let out = '';
  let letterIdx = 0;
  for (const ch of input) {
    if (/[a-zA-Z]/.test(ch)) {
      if (deterministic) {
        out += letterIdx % 2 === 0 ? ch.toLowerCase() : ch.toUpperCase();
      } else {
        // Pseudo-random readable SpongeBob pattern (avoids 3 identical cases in a row)
        const pattern = [false, true, false, true, true, false, true, false];
        out += pattern[letterIdx % pattern.length] ? ch.toUpperCase() : ch.toLowerCase();
      }
      letterIdx += 1;
    } else {
      out += ch;
    }
  }
  return out;
}

function splitIdentifierWords(input: string): string[] {
  return input
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
    .replace(/[_\-.]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}

function transformLines(input: string, fn: (line: string) => string): string {
  return input
    .split(/\r?\n/)
    .map((line) => (line.trim() === '' ? '' : fn(line)))
    .join('\n');
}

export function toCamelCase(input: string): string {
  return transformLines(input, (line) => {
    const words = splitIdentifierWords(line);
    return words
      .map((w, idx) => {
        const clean = w.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
        if (!clean) return '';
        return idx === 0 ? clean : clean.charAt(0).toUpperCase() + clean.slice(1);
      })
      .join('');
  });
}

export function toPascalCase(input: string): string {
  return transformLines(input, (line) => {
    const words = splitIdentifierWords(line);
    return words
      .map((w) => {
        const clean = w.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
        return clean ? clean.charAt(0).toUpperCase() + clean.slice(1) : '';
      })
      .join('');
  });
}

export function toSnakeCase(input: string, screaming = false): string {
  return transformLines(input, (line) => {
    const words = splitIdentifierWords(line)
      .map((w) => w.replace(/[^a-zA-Z0-9]/g, ''))
      .filter(Boolean);
    const joined = words.join('_');
    return screaming ? joined.toUpperCase() : joined.toLowerCase();
  });
}

export function toKebabCase(input: string): string {
  return transformLines(input, (line) => {
    const words = splitIdentifierWords(line)
      .map((w) => w.replace(/[^a-zA-Z0-9]/g, '').toLowerCase())
      .filter(Boolean);
    return words.join('-');
  });
}

export function toDotCase(input: string): string {
  return transformLines(input, (line) => {
    const words = splitIdentifierWords(line)
      .map((w) => w.replace(/[^a-zA-Z0-9]/g, '').toLowerCase())
      .filter(Boolean);
    return words.join('.');
  });
}

export function stripFormattingToPlainText(input: string): string {
  return input
    .replace(/<[^>]+>/g, '')
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u00A0/g, ' ')
    .replace(/\r\n/g, '\n');
}

export function stripMarkdown(input: string): string {
  return input
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/`{1,3}([^`]+)`{1,3}/g, '$1')
    .replace(/(\*\*|__)(.*?)\1/g, '$2')
    .replace(/(\*|_)(.*?)\1/g, '$2')
    .replace(/^>\s?/gm, '')
    .replace(/^[-*+]\s+/gm, '')
    .replace(/^\d+\.\s+/gm, '');
}

export function removeExtraSpaces(input: string): string {
  return input
    .split(/\r?\n/)
    .map((line) => line.replace(/[ \t]+/g, ' ').trim())
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export function textToBinary(input: string): string {
  const bytes = new TextEncoder().encode(input);
  return Array.from(bytes, (b) => b.toString(2).padStart(8, '0')).join(' ');
}

export function binaryToText(input: string): string {
  const chunks = input.trim().split(/\s+/).filter(Boolean);
  if (chunks.length === 0) return '';
  if (!chunks.every((c) => /^[01]{8}$/.test(c))) {
    return input;
  }
  const bytes = new Uint8Array(chunks.map((c) => parseInt(c, 2)));
  return new TextDecoder().decode(bytes);
}

export function textToHex(input: string): string {
  const bytes = new TextEncoder().encode(input);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join(' ');
}

export function hexToText(input: string): string {
  const cleaned = input.replace(/0x/gi, '').trim();
  const chunks = cleaned.split(/\s+/).filter(Boolean);
  const bytesList: number[] = [];
  if (chunks.length === 1 && /^[0-9a-fA-F]+$/.test(chunks[0]) && chunks[0].length % 2 === 0) {
    for (let i = 0; i < chunks[0].length; i += 2) {
      bytesList.push(parseInt(chunks[0].slice(i, i + 2), 16));
    }
  } else if (chunks.every((c) => /^[0-9a-fA-F]{2}$/.test(c))) {
    for (const c of chunks) {
      bytesList.push(parseInt(c, 16));
    }
  } else {
    return input;
  }
  return new TextDecoder().decode(new Uint8Array(bytesList));
}

const SMALL_CAPS_MAP: Record<string, string> = {
  a: 'ᵃ', b: 'ᵇ', c: 'ᶜ', d: 'ᵈ', e: 'ᵉ', f: 'ᶠ', g: 'ᵍ', h: 'ʰ', i: 'ⁱ', j: 'ʲ',
  k: 'ᵏ', l: 'ˡ', m: 'ᵐ', n: 'ⁿ', o: 'ᵒ', p: 'ᵖ', q: 'ᑫ', r: 'ʳ', s: 'ˢ', t: 'ᵗ',
  u: 'ᵘ', v: 'ᵛ', w: 'ʷ', x: 'ˣ', y: 'ʸ', z: 'ᶻ',
  A: 'ᴬ', B: 'ᴮ', C: 'ᶜ', D: 'ᴰ', E: 'ᴱ', F: 'ᶠ', G: 'ᴳ', H: 'ᴴ', I: 'ᴵ', J: 'ᴶ',
  K: 'ᴷ', L: 'ᴸ', M: 'ᴹ', N: 'ᴺ', O: 'ᴼ', P: 'ᴾ', Q: 'Q', R: 'ᴿ', S: 'ˢ', T: 'ᵀ',
  U: 'ᵁ', V: 'ⱽ', W: 'ᵂ', X: 'ˣ', Y: 'ʸ', Z: 'ᶻ',
  '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹',
};

const SUBSCRIPT_MAP: Record<string, string> = {
  a: 'ₐ', e: 'ₑ', h: 'ₕ', i: 'ᵢ', j: 'ⱼ', k: 'ₖ', l: 'ₗ', m: 'ₘ', n: 'ₙ', o: 'ₒ',
  p: 'ₚ', r: 'ᵣ', s: 'ₛ', t: 'ₜ', u: 'ᵤ', v: 'ᵥ', x: 'ₓ',
  '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉',
  '+': '₊', '-': '₋', '=': '₌', '(': '₍', ')': '₎',
};

const UPSIDE_DOWN_MAP: Record<string, string> = {
  a: 'ɐ', b: 'q', c: 'ɔ', d: 'p', e: 'ǝ', f: 'ɟ', g: 'ɓ', h: 'ɥ', i: 'ᴉ', j: 'ɾ',
  k: 'ʞ', l: 'l', m: 'ɯ', n: 'u', o: 'o', p: 'd', q: 'b', r: 'ɹ', s: 's', t: 'ʇ',
  u: 'n', v: 'ʌ', w: 'ʍ', x: 'x', y: 'ʎ', z: 'z',
  A: '∀', B: '𐐒', C: 'Ɔ', D: 'ᗡ', E: 'Ǝ', F: 'Ⅎ', G: 'פ', H: 'H', I: 'I', J: 'ſ',
  K: 'ʞ', L: '˥', M: 'W', N: 'N', O: 'O', P: 'Ԁ', Q: 'Ό', R: 'ᴚ', S: 'S', T: '┴',
  U: '∩', V: 'Λ', W: 'M', X: 'X', Y: '⅄', Z: 'Z',
  '1': 'Ɩ', '2': 'ᄅ', '3': 'Ɛ', '4': 'ㄣ', '5': 'ϛ', '6': '9', '7': 'ㄥ', '8': '8', '9': '6', '0': '0',
  '.': '˙', ',': '\'', '\'': ',', '"': '„', '?': '¿', '!': '¡', '(': ')', ')': '(', '[': ']', ']': '[',
};

const MIRROR_MAP: Record<string, string> = {
  a: 'ɒ', b: 'd', c: 'ɔ', d: 'b', e: 'ɘ', f: 'ʇ', g: 'ǫ', h: 'ʜ', i: 'i', j: 'ꞁ',
  k: 'ʞ', l: 'l', m: 'm', n: 'n', o: 'o', p: 'q', q: 'p', r: 'ɿ', s: 'ƨ', t: 'ƚ',
  u: 'u', v: 'v', w: 'w', x: 'x', y: 'ʏ', z: 'z',
  A: 'A', B: 'ᗺ', C: 'Ɔ', D: 'ᗡ', E: 'Ǝ', F: 'ꟻ', G: 'Ꭾ', H: 'H', I: 'I', J: 'Ⴑ',
  K: '>|', L: '⅃', M: 'M', N: 'И', O: 'O', P: 'ꟼ', Q: 'Ọ', R: 'Я', S: 'Ƨ', T: 'T',
  U: 'U', V: 'V', W: 'W', X: 'X', Y: 'Y', Z: 'Z',
};

function mapChars(input: string, dict: Record<string, string>): string {
  return Array.from(input, (ch) => dict[ch] ?? ch).join('');
}

function addCombiningChar(input: string, combining: string): string {
  return Array.from(input, (ch) => (ch === '\n' || ch === '\r' ? ch : `${ch}${combining}`)).join('');
}

function toMathBoldUnicode(input: string): string {
  return Array.from(input, (ch) => {
    const code = ch.charCodeAt(0);
    if (code >= 65 && code <= 90) return String.fromCodePoint(0x1d400 + (code - 65));
    if (code >= 97 && code <= 122) return String.fromCodePoint(0x1d41a + (code - 97));
    if (code >= 48 && code <= 57) return String.fromCodePoint(0x1d7ce + (code - 48));
    return ch;
  }).join('');
}

export function convertText(input: string, mode: CaseMode, titleStyle: TitleStyle = 'AP'): string {
  switch (mode) {
    case 'lowercase':
      return input.toLowerCase();
    case 'uppercase':
    case 'all_caps':
      return input.toUpperCase();
    case 'title_case':
      return toTitleCase(input, titleStyle);
    case 'sentence_case':
      return toSentenceCase(input);
    case 'capitalized_case':
      return toCapitalizedCase(input);
    case 'toggle_case':
      return toToggleCase(input);
    case 'alternating_case':
      return toAlternatingCase(input, true);
    case 'spongebob_case':
      return toAlternatingCase(input, false);
    case 'camel_case':
      return toCamelCase(input);
    case 'pascal_case':
      return toPascalCase(input);
    case 'snake_case':
      return toSnakeCase(input, false);
    case 'screaming_snake_case':
      return toSnakeCase(input, true);
    case 'kebab_case':
      return toKebabCase(input);
    case 'dot_case':
      return toDotCase(input);
    case 'remove_formatting':
    case 'plain_text':
      return stripFormattingToPlainText(input);
    case 'remove_spaces':
      return removeExtraSpaces(input);
    case 'remove_underscores':
      return input.replace(/_+/g, ' ');
    case 'markdown_formatter':
      return stripMarkdown(input);
    case 'binary_encode':
      return textToBinary(input);
    case 'binary_decode':
      return binaryToText(input);
    case 'hex_encode':
      return textToHex(input);
    case 'hex_decode':
      return hexToText(input);
    case 'utf8_encode':
      return encodeURIComponent(input);
    case 'small_text':
    case 'superscript':
      return mapChars(input, SMALL_CAPS_MAP);
    case 'subscript':
      return mapChars(input.toLowerCase(), SUBSCRIPT_MAP);
    case 'strikethrough':
      return addCombiningChar(input, '\u0336');
    case 'underline':
      return addCombiningChar(input, '\u0332');
    case 'mirror_text':
      return Array.from(input, (ch) => MIRROR_MAP[ch] ?? ch).reverse().join('');
    case 'upside_down':
      return Array.from(input, (ch) => UPSIDE_DOWN_MAP[ch] ?? ch).reverse().join('');
    case 'invisible_text':
      return input.length > 0 ? '\u200B'.repeat(Math.min(input.length, 25)) : '\u200B';
    case 'unicode_fancy':
      return toMathBoldUnicode(input);
    default:
      return input;
  }
}

export function getTextStats(input: string): TextStats {
  if (!input) {
    return { characters: 0, charactersNoSpaces: 0, words: 0, sentences: 0, lines: 0 };
  }
  const characters = input.length;
  const charactersNoSpaces = input.replace(/\s/g, '').length;
  const trimmed = input.trim();
  const words = trimmed ? trimmed.split(/\s+/).length : 0;
  const sentenceMatches = trimmed.match(/[^.!?]+[.!?]+|[^.!?]+$/g);
  const sentences = trimmed ? (sentenceMatches ? sentenceMatches.length : 1) : 0;
  const lines = input.split(/\r?\n/).length;
  return { characters, charactersNoSpaces, words, sentences, lines };
}
