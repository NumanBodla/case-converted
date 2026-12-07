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
  it('converts lowercase, uppercase, and toggle case accurately', () => {
    expect(convertText('Hello WORLD', 'lowercase')).toBe('hello world');
    expect(convertText('Hello world', 'uppercase')).toBe('HELLO WORLD');
    expect(convertText('hELLO wORLD', 'toggle_case')).toBe('Hello World');
  });

  it('applies AP, MLA, Chicago, and APA Title Case rules', () => {
    const sample = 'how to convert text with a tool in the browser';
    expect(toTitleCase(sample, 'AP')).toBe('How to Convert Text With a Tool in the Browser');
    expect(toTitleCase(sample, 'MLA')).toBe('How to Convert Text with a Tool in the Browser');
    expect(toTitleCase('guide on seo for developers', 'Chicago')).toBe('Guide on Seo for Developers');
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

  it('strips rich formatting, markdown, extra spaces, and underscores', () => {
    expect(convertText('<p>Hello <b>World</b></p>', 'remove_formatting')).toBe('Hello World');
    expect(convertText('## **Title** [Link](https://example.com)', 'markdown_formatter')).toBe('Title Link');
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

  it('computes accurate live text statistics', () => {
    const stats = getTextStats('Hello world.\nSecond line!');
    expect(stats).toEqual({
      characters: 25,
      charactersNoSpaces: 22,
      words: 4,
      sentences: 2,
      lines: 2,
    });
  });
});
