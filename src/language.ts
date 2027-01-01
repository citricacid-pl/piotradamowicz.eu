import type { Lang } from './i18n';

// The inline script in index.html reads and writes the same keys: it picks the language of the address "/".
const LANG_KEY = 'lang';
const REFERRER_KEY = 'referrer';

/** Remembers the language chosen by the visitor. */
export function saveLang(lang: Lang) {
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch {
    // Storage is blocked: the choice lasts only as long as the address.
  }
}

/** The page the visitor came from before the redirect from "/", or undefined when there was no redirect. */
export function takeReferrer(): string | undefined {
  try {
    const referrer = sessionStorage.getItem(REFERRER_KEY);
    sessionStorage.removeItem(REFERRER_KEY);
    return referrer ?? undefined;
  } catch {
    return undefined;
  }
}
