// Shared links for the calculators. A tool's settings can arrive in the query
// string (?cpu=...&gpu=..., the form the address bar shows) or in the fragment
// (#cpu=...&gpu=...). Links inside the site use the fragment, because search
// engines ignore everything after # and so count the link toward the tool's one
// canonical URL instead of a parameter URL that canonicalizes elsewhere.

/** Settings from the query string, with any #key=value fragment layered on top. */
export function readUrlParams(): URLSearchParams {
  const params = new URLSearchParams(window.location.search);
  if (hashIsState()) {
    new URLSearchParams(window.location.hash.slice(1)).forEach((value, key) => params.set(key, value));
  }
  return params;
}

/** True when the fragment carries settings rather than naming a section. */
export function hashIsState(): boolean {
  return window.location.hash.slice(1).includes('=');
}

/** Address for history.replaceState: keeps a plain #section, drops a settings fragment once read. */
export function stateUrl(query: string): string {
  const hash = hashIsState() ? '' : window.location.hash;
  return `${window.location.pathname}${query ? `?${query}` : ''}${hash}`;
}

/** Re-reads settings when a same page link changes only the fragment, then shows the tool. */
export function onStateHashChange(apply: () => void, scrollToId?: string): () => void {
  const handler = () => {
    if (!hashIsState()) return;
    apply();
    if (scrollToId) document.getElementById(scrollToId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  window.addEventListener('hashchange', handler);
  return () => window.removeEventListener('hashchange', handler);
}
