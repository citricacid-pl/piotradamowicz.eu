import { LANGS, type Lang } from '../i18n';

type Item<T> = { lang: Lang; slug: string; data: T };

/** Entries that share a slug are translations of each other. */
export function createCollection<T>(items: Item<T>[]) {
  const slugs = [...new Set(items.map((item) => item.slug))];

  /** The entry in the given language or, when there is no translation, in the one it exists in. */
  function find(lang: Lang, slug: string) {
    const versions = items.filter((item) => item.slug === slug);
    return versions.find((item) => item.lang === lang) ?? versions[0];
  }

  return {
    slugs,
    find,
    list: (lang: Lang) => slugs.map((slug) => find(lang, slug)),
    langs: (slug: string) => LANGS.filter((lang) => items.some((item) => item.slug === slug && item.lang === lang)),
  };
}

export type TextModules = Record<string, () => Promise<string>>;

/** A collection of Markdown files, content/<lang>/<folder>/<slug>.md. Texts load on demand. */
export function createTextCollection<T>(metas: Record<string, T>, texts: TextModules) {
  const items = Object.entries(metas).map(([file, data]) => {
    const [lang, , name] = file.split('/').slice(-3);
    return { lang: lang as Lang, slug: name.replace(/\.md$/, ''), data, file };
  });
  const collection = createCollection(items);

  return {
    ...collection,
    async load(lang: Lang, slug: string) {
      const found = collection.find(lang, slug);
      if (!found) {
        return null;
      }
      const file = items.find((item) => item.slug === slug && item.lang === found.lang)!.file;
      return { ...found, langs: collection.langs(slug), html: await texts[file]() };
    },
  };
}
