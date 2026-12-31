import { DEFAULT_LANG, LANGS, type Lang } from './i18n';

export const SITE_URL = 'https://piotradamowicz.eu';

export const SECTIONS = ['learning', 'music', 'projects', 'contact'] as const;
export type Section = (typeof SECTIONS)[number];

export const SECTION_SLUGS: Record<Lang, Record<Section, string>> = {
  en: { learning: 'learning', music: 'music', projects: 'projects', contact: 'contact' },
  pl: { learning: 'nauka', music: 'muzyka', projects: 'projekty', contact: 'kontakt' },
};

// Paths end with a slash: each page is a folder with index.html, and the server redirects to that form.
export function homePath(lang: Lang) {
  return `/${lang}/`;
}

export function sectionPath(lang: Lang, section: Section, entry?: string) {
  const path = `/${lang}/${SECTION_SLUGS[lang][section]}/`;
  return entry ? `${path}${entry}/` : path;
}

export function langFromPath(pathname: string): Lang {
  const first = pathname.split('/')[1];
  return LANGS.find((lang) => lang === first) ?? DEFAULT_LANG;
}

export function sectionFromPath(pathname: string): Section | undefined {
  const slugs = SECTION_SLUGS[langFromPath(pathname)];
  return SECTIONS.find((section) => slugs[section] === pathname.split('/')[2]);
}

/** The same page in another language. */
export function translatePath(pathname: string, target: Lang) {
  const entry = pathname.split('/')[3];
  const section = sectionFromPath(pathname);
  return section ? sectionPath(target, section, entry) : homePath(target);
}
