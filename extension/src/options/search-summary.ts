/** Format separate match counts for guarded sites and Popular sites suggestions. */
export function formatSearchSummary(query: string, guardedCount: number, suggestionCount: number): string {
  if (!query.trim()) return '';
  if (guardedCount === 0 && suggestionCount === 0) return 'No matching sites or suggestions';
  const guarded = `${guardedCount} guarded ${guardedCount === 1 ? 'site' : 'sites'}`;
  const suggestions = `${suggestionCount} ${suggestionCount === 1 ? 'suggestion' : 'suggestions'}`;
  return `${guarded}, ${suggestions}`;
}

/** Update the polite status element only when text changes so refreshes do not re-announce unchanged counts. */
export function updateSearchSummary(el: HTMLElement, text: string): void {
  if (el.textContent !== text) el.textContent = text;
}
