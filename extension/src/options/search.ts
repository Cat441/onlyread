/** Wire input and Escape-to-clear behavior on the Sites search box. */
export function wireSearchInput(input: HTMLInputElement, onSearch: () => void): void {
  input.addEventListener('input', onSearch);
  input.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !input.value) return;
    e.preventDefault();
    input.value = '';
    onSearch();
  });
}
