// @vitest-environment happy-dom
import { describe, expect, it, vi } from 'vitest';
import { wireCopyVersion } from './version';

describe('wireCopyVersion', () => {
  const setup = (version: string, writeClipboard: (text: string) => Promise<void>) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = 'Copy version';
    const status = document.createElement('span');
    document.body.append(button, status);
    button.focus();
    wireCopyVersion(button, status, () => version, writeClipboard);
    return { button, status };
  };

  it('copies only the displayed version, shows a short success message, and keeps focus', async () => {
    const write = vi.fn().mockResolvedValue(undefined);
    const { button, status } = setup('1.2.3', write);
    button.click();
    await vi.waitFor(() => expect(status.textContent).toBe('Copied'));
    expect(write).toHaveBeenCalledWith('1.2.3');
    expect(document.activeElement).toBe(button);
    button.remove();
    status.remove();
  });

  it('shows a clear fallback message when clipboard write rejects', async () => {
    const write = vi.fn().mockRejectedValue(new Error('denied'));
    const { button, status } = setup('1.2.3', write);
    button.click();
    await vi.waitFor(() => expect(status.textContent).toContain('Could not copy'));
    expect(document.activeElement).toBe(button);
    button.remove();
    status.remove();
  });
});
