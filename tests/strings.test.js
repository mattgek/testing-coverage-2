import {
    capitalize,
    reverse,
    truncate,
    slugify,
    countWords
  } from '../src/strings.js';
  
  describe('capitalize', () => {
    it('capitalizes the first character of a string', () => {
      expect(capitalize('hello')).toBe('Hello');
    });
    it('returns an empty string for an empty string', () => {
      expect(capitalize('')).toBe('');
    });
    it('returns an empty string for a falsy value', () => {
      expect(capitalize(null)).toBe('');
    });
    it('leaves an already-capitalized string unchanged', () => {
      expect(capitalize('Hello')).toBe('Hello');
    });
  });
  
  describe('reverse', () => {
    it('reverses the characters in a string', () => {
      expect(reverse('hello')).toBe('olleh');
    });
    it('handles an empty string', () => {
      expect(reverse('')).toBe('');
    });
  });
  
  describe('truncate', () => {
    it('truncates strings longer than the maximum length', () => {
      expect(truncate('hello world', 5)).toBe('hello...');
    });
    it('leaves strings at or below the maximum length unchanged', () => {
      expect(truncate('hello', 5)).toBe('hello');
    });
  });
  
  describe('slugify', () => {
    it('normalizes spaces, punctuation, and casing', () => {
      expect(slugify(' Hello, World! ')).toBe('hello-world');
    });
    it('removes leading and trailing separators', () => {
      expect(slugify('--hello__world--')).toBe('hello-world');
    });
  });
  
  describe('countWords', () => {
    it('counts words separated by arbitrary whitespace', () => {
      expect(countWords('  one   two\nthree  ')).toBe(3);
    });
    it('returns zero for an empty string', () => {
      expect(countWords('')).toBe(0);
    });
  });
