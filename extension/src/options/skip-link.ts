/** Move keyboard focus to the main settings container when the skip link is activated. */
export function wireSkipLink(link: HTMLAnchorElement, main: HTMLElement): void {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    main.focus();
  });
}
