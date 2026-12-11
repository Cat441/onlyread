// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest';
import { formatSearchSummary, updateSearchSummary } from './search-summary';

describe('formatSearchSummary', () => {
  it('clears the summary for empty or whitespace-only queries', () => {
    expect(formatSearchSummary('', 3, 2)).toBe('');
    expect(formatSearchSummary('   ', 3, 2)).toBe('');
  });

  it('formats separate counts for guarded sites and suggestions', () => {
    expect(formatSearchSummary('git', 1, 1)).toBe('1 guarded site, 1 suggestion');
    expect(formatSearchSummary('mail', 2, 0)).toBe('2 guarded sites, 0 suggestions');
    expect(formatSearchSummary('lin', 0, 3)).toBe('0 guarded sites, 3 suggestions');
  });

  it('shows clear text when neither guarded sites nor suggestions match', () => {
    expect(formatSearchSummary('zzzz', 0, 0)).toBe('No matching sites or suggestions');
  });
});

describe('updateSearchSummary', () => {
  it('skips DOM mutation when the summary text is unchanged', () => {
    const el = document.createElement('span');
    el.textContent = '1 guarded site, 2 suggestions';
    let mutations = 0;
    const observer = new MutationObserver(() => { mutations++; });
    observer.observe(el, { childList: true, characterData: true, subtree: true });

    updateSearchSummary(el, '1 guarded site, 2 suggestions');
    expect(mutations).toBe(0);

    updateSearchSummary(el, '2 guarded sites, 1 suggestion');
    expect(el.textContent).toBe('2 guarded sites, 1 suggestion');
    observer.disconnect();
  });
});
