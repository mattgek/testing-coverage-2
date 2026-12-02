import {
  capitalize,
  truncate,
  slugify,
  minify,
} from '../src/strings.js';

describe('capitalize', () => {
  it('capitalizes the first character', () => {
    expect(capitalize('hello')).toBe('Hello');
  });

  it('returns an empty string for falsy input', () => {
    expect(capitalize('')).toBe('');
  });
});

describe('truncate', () => {
  it('truncates strings longer than the limit', () => {
    expect(truncate('hello world', 5)).toBe('hello...');
  });

  it('leaves shorter strings unchanged', () => {
    expect(truncate('hello', 5)).toBe('hello');
  });
});

describe('slugify', () => {
  it('converts text to a lowercase hyphenated slug', () => {
    expect(slugify(' Hello, World! ')).toBe('hello-world');
  });
});

describe('minify', () => {
  it('removes surrounding whitespace and lowercases text', () => {
    expect(minify(' Hello, World! ')).toBe('hello, world!');
  });

  it('returns an empty string for falsy input', () => {
    expect(minify(null)).toBe('');
  });
});