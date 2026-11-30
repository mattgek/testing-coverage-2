import { describe, it, expect } from 'jest';
import { isString, isNotString, isEmptyString } from '../src/strings.js';

describe('isString', () => {
  it('should return true if the value is a string', () => {
    expect(isString('hello')).toBe(true);
  });
  it('should return false if the value is not a string', () => {
    expect(isNotString(123)).toBe(true);
  });
  it('should return true if the value is an empty string', () => {
    expect(isEmptyString('')).toBe(true);
  });
  it('should return false if the value is not an empty string', () => {
    expect(isEmptyString('hello')).toBe(false);
  });
});