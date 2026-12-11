import { describe, expect, it } from 'vitest';
import {
  binaryToText,
  convertText,
  getTextStats,
  hexToText,
  textToBinary,
  textToHex,
  toTitleCase,
} from './caseConverters';

describe('Case Converted Engine', () => {
  it('passes all 8 P0 regression tests from developer fix brief', () => {
    const mixedSentence = 'hELLo wORLD, tHIS is A tEST of CASE conversion.';

    // 1. snake_case on mixed/shouty input
    expect(convertText(mixedSentence, 'snake_case')).toBe(
      'hello_world_this_is_a_test_of_case_conversion'
    );
    // 2. camelCase on mixed/shouty input
    expect(convertText(mixedSentence, 'camel_case')).toBe(
      'helloWorldThisIsATestOfCaseConversion'
    );
    // 3. Title Case (AP) on mixed/shouty input
    expect(convertText(mixedSentence, 'title_case', 'AP')).toBe(
      'Hello World, This Is a Test of Case Conversion.'
    );
    // 4. Sentence case on ALL CAPS
    expect(convertText('ACCIDENTAL CAPS LOCK EMAIL', 'sentence_case')).toBe(
      'Accidental caps lock email'
    );
    // 5. user_first_name -> camelCase
    expect(convertText('user_first_name', 'camel_case')).toBe('userFirstName');
    // 6. Quarterly Sales Report -> UPPER CASE
    expect(convertText('Quarterly Sales Report', 'uppercase')).toBe('QUARTERLY SALES REPORT');
    // 7. how to get text case converted -> Title Case (AP)
    expect(convertText('how to get text case converted', 'title_case', 'AP')).toBe(
      'How to Get Text Case Converted'
    );
    // 8. Sentence case preserving NASA and iPhone
    expect(convertText('The NASA guide to iPhone users', 'sentence_case')).toBe(
      'The NASA guide to iPhone users'
    );
  });

  it('converts lowercase, uppercase, and toggle case accurately', () => {
    expect(convertText('Hello WORLD', 'lowercase')).toBe('hello world');
    expect(convertText('Hello world', 'uppercase')).toBe('HELLO WORLD');
    expect(convertText('hELLO wORLD', 'toggle_case')).toBe('Hello World');
  });

  it('applies AP, MLA, Chicago, and APA Title Case rules', () => {
    const sample = 'how to convert text with a tool in the browser';
    expect(toTitleCase(sample, 'AP')).toBe('How to Convert Text With a Tool in the Browser');
    expect(toTitleCase(sample, 'MLA')).toBe('How to Convert Text with a Tool in the Browser');
    expect(toTitleCase('guide on seo for developers', 'Chicago')).toBe('Guide on SEO for Developers');
    expect(toTitleCase('working with case converted text', 'APA')).toBe('Working With Case Converted Text');
  });

  it('handles Sentence case and preserves pronoun I', () => {
    expect(convertText("HELLO WORLD. i AM READY! are you?", 'sentence_case')).toBe(
      "Hello world. I am ready! Are you?"
    );
  });

  it('converts developer naming conventions cleanly across lines', () => {
    expect(convertText('user_first_name', 'camel_case')).toBe('userFirstName');
    expect(convertText('user_first_name', 'pascal_case')).toBe('UserFirstName');
    expect(convertText('userFirstName', 'snake_case')).toBe('user_first_name');
    expect(convertText('userFirstName', 'screaming_snake_case')).toBe('USER_FIRST_NAME');
    expect(convertText('User First Name', 'kebab_case')).toBe('user-first-name');
    expect(convertText('User First Name', 'dot_case')).toBe('user.first.name');
  });

  it('strips rich formatting, HTML entities, markdown, extra spaces, and underscores', () => {
    expect(convertText('<p>Hello <b>World</b></p>', 'remove_formatting')).toBe('Hello World');
    expect(convertText('<p>Hello &amp; <b>*World*</b> **Test**</p>', 'remove_formatting')).toBe(
      'Hello & World Test'
    );
    expect(convertText('## **Title** _sub_ [Link](https://example.com) snake_case_var', 'markdown_formatter')).toBe(
      'Title sub Link snake_case_var'
    );
    expect(convertText('  hello   world  ', 'remove_spaces')).toBe('hello world');
    expect(convertText('my_file_name', 'remove_underscores')).toBe('my file name');
  });

  it('encodes and decodes binary and hex cleanly', () => {
    const bin = textToBinary('Hi');
    expect(bin).toBe('01001000 01101001');
    expect(binaryToText(bin)).toBe('Hi');

    const hex = textToHex('Hi');
    expect(hex).toBe('48 69');
    expect(hexToText(hex)).toBe('Hi');
  });

  it('computes accurate word counts for prose, Unicode outputs, snake_case, kebab-case, and camelCase', () => {
    const stats = getTextStats('Hello world.\nSecond line!');
    expect(stats).toEqual({
      characters: 25,
      charactersNoSpaces: 22,
      words: 4,
      sentences: 2,
      lines: 2,
    });

    expect(getTextStats('hello_world_this_is_a_test_of_case').words).toBe(8);
    expect(getTextStats('helloWorldThisIsATestOfCase').words).toBe(8);
    expect(getTextStats('hello-world-kebab-slug').words).toBe(4);
    expect(getTextStats(convertText('Hello World', 'small_text')).words).toBe(2);
    expect(getTextStats(convertText('Hello World', 'upside_down')).words).toBe(2);
    expect(getTextStats(convertText('Hello World', 'strikethrough')).words).toBe(2);
    expect(getTextStats(convertText('Hello World', 'alternating_case')).words).toBe(2);
    expect(getTextStats(convertText('Hello World', 'unicode_fancy')).words).toBe(2);
  });
});
