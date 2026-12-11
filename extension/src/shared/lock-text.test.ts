// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest';
import { setLockText } from './lock-text';

describe('setLockText', () => {
  const createTarget = (): HTMLElement => document.createElement('p');

  it('renders empty and unsplit messages as plain text without bold elements', () => {
    for (const message of [
      '',
      'Locked without a period',
      'Version 1.2.3 stays unsplit',
      'Trailing period.',
    ]) {
      const target = createTarget();
      setLockText(target, message);
      expect(target.textContent).toBe(message);
      expect(target.querySelectorAll('b')).toHaveLength(0);
      expect(target.children).toHaveLength(0);
    }
  });

  it('bolds only the first sentence and period when followed by whitespace', () => {
    const target = createTarget();
    setLockText(target, 'Action blocked. Read-only mode is enabled. Try again later.');

    expect(target.children).toHaveLength(1);
    const bold = target.querySelector('b');
    expect(bold).not.toBeNull();
    expect(bold?.textContent).toBe('Action blocked.');
    expect(target.childNodes).toHaveLength(2);
    expect(target.childNodes[1]?.nodeType).toBe(Node.TEXT_NODE);
    expect(target.childNodes[1]?.textContent).toBe(' Read-only mode is enabled. Try again later.');
    expect(target.textContent).toBe('Action blocked. Read-only mode is enabled. Try again later.');
  });

  it('renders inert HTML-like text literally without creating extra elements', () => {
    const target = createTarget();
    const payload = '<img src="https://example.invalid/x.png" onerror="throw 1">. <script>window.__xss=1</script>';
    setLockText(target, payload);

    expect(target.querySelectorAll('b')).toHaveLength(1);
    expect(target.querySelector('img')).toBeNull();
    expect(target.querySelector('script')).toBeNull();
    expect(target.children).toHaveLength(1);
    expect(target.querySelector('b')?.textContent).toBe('<img src="https://example.invalid/x.png" onerror="throw 1">.');
    expect(target.childNodes[1]?.textContent).toBe(' <script>window.__xss=1</script>');
  });

  it('replaces previous nodes and text cleanly across repeated calls in both directions', () => {
    const target = createTarget();

    setLockText(target, 'First sentence. Second sentence.');
    expect(target.querySelectorAll('b')).toHaveLength(1);
    expect(target.textContent).toBe('First sentence. Second sentence.');

    setLockText(target, 'Single sentence only');
    expect(target.querySelectorAll('b')).toHaveLength(0);
    expect(target.children).toHaveLength(0);
    expect(target.textContent).toBe('Single sentence only');

    setLockText(target, 'Updated title.\tWith tab separator.');
    expect(target.querySelectorAll('b')).toHaveLength(1);
    expect(target.querySelector('b')?.textContent).toBe('Updated title.');
    expect(target.childNodes[1]?.textContent).toBe(' With tab separator.');

    setLockText(target, '');
    expect(target.childNodes).toHaveLength(0);
    expect(target.textContent).toBe('');
  });
});
