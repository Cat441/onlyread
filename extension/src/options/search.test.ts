// @vitest-environment happy-dom
import { describe, expect, it, vi } from 'vitest';
import { wireSearchInput } from './search';

describe('wireSearchInput', () => {
  const setup = (value = '') => {
    const input = document.createElement('input');
    input.value = value;
    document.body.append(input);
    input.focus();
    const onSearch = vi.fn();
    wireSearchInput(input, onSearch);
    return { input, onSearch };
  };

  it('clears a non-empty query on Escape, calls onSearch, and keeps focus', () => {
    const { input, onSearch } = setup('other');
    const event = new KeyboardEvent('keydown', { key: 'Escape', cancelable: true });
    input.dispatchEvent(event);

    expect(event.defaultPrevented).toBe(true);
    expect(input.value).toBe('');
    expect(onSearch).toHaveBeenCalledTimes(1);
    expect(document.activeElement).toBe(input);
    input.remove();
  });

  it('does nothing on Escape when the search box is already empty', () => {
    const { input, onSearch } = setup('');
    const event = new KeyboardEvent('keydown', { key: 'Escape', cancelable: true });
    input.dispatchEvent(event);

    expect(event.defaultPrevented).toBe(false);
    expect(onSearch).not.toHaveBeenCalled();
    input.remove();
  });
});
