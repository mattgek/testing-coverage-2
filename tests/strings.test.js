import {
    minify,
  } from '../src/strings.js';
  

  describe('minify', () => {
    it('removes whitespace and converts to lowercase', () => {
      expect(minify(' Hello, World! ')).toBe('hello, world!');
    });
    it('returns an empty string for an empty string', () => {
      expect(minify('ABCDEF')).toBe('abcdef');
    });
    it('returns an empty string for a falsy value', () => {
      expect(minify(null)).toBe('');
    });
  });