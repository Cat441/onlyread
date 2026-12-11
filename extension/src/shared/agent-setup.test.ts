import { describe, expect, it } from 'vitest';
import { browserNameOf } from './agent-setup';

describe('browserNameOf', () => {
  it('returns undefined for non-string inputs and strings with no printable text', () => {
    for (const input of [undefined, null, 42, {}, [], true, '', '   \t\n ', '\x00\x1f\x7f']) {
      expect(browserNameOf(input)).toBeUndefined();
    }
  });

  it('keeps a short, clean name unchanged', () => {
    expect(browserNameOf('Work Chrome')).toBe('Work Chrome');
  });

  it('strips ASCII control characters, collapses whitespace, and trims', () => {
    expect(browserNameOf(' \x00Work\t\n\r  Browser\x1f \x7f ')).toBe('Work Browser');
  });

  it('caps the cleaned name at 40 characters', () => {
    const fifty = 'a'.repeat(50);
    expect(browserNameOf(fifty)).toBe('a'.repeat(40));
    expect(browserNameOf(`  ${'b'.repeat(45)}  `)).toBe('b'.repeat(40));
  });
});
