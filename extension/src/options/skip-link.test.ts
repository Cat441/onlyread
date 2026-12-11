// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest';
import { wireSkipLink } from './skip-link';

describe('wireSkipLink', () => {
  it('moves focus to main without adding a permanent tab stop to main', () => {
    const link = document.createElement('a');
    link.href = '#main-content';
    link.textContent = 'Skip to settings';

    const main = document.createElement('main');
    main.id = 'main-content';
    main.tabIndex = -1;
    const control = document.createElement('button');
    control.type = 'button';
    main.append(control);

    document.body.append(link, main);
    link.focus();
    wireSkipLink(link, main);

    link.click();
    expect(document.activeElement).toBe(main);
    expect(main.getAttribute('tabindex')).toBe('-1');

    link.remove();
    main.remove();
  });
});
