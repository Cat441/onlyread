/** Wire a "Copy version" button beside the displayed extension version. */
export function wireCopyVersion(
  button: HTMLButtonElement,
  status: HTMLElement,
  getVersion: () => string,
  writeClipboard: (text: string) => Promise<void> = (text) => navigator.clipboard.writeText(text),
): void {
  button.addEventListener('click', async () => {
    const version = getVersion().trim();
    if (!version) return;
    try {
      await writeClipboard(version);
      status.textContent = 'Copied';
    } catch {
      status.textContent = 'Could not copy — select the version text to copy.';
    }
  });
}
