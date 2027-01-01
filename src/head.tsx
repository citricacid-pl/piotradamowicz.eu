import { createContext, useContext, useEffect } from 'react';
import { countPage } from './analytics';
import { LANGS, type Lang } from './i18n';
import { SITE_URL, translatePath } from './paths';

export type PageHead = {
  title: string;
  description: string;
  lang: Lang;
  /** Path of the page in its own language. */
  path: string;
  /** Languages the page really exists in. */
  langs?: readonly Lang[];
};

/** Lets the prerendering read the head of the rendered page. */
export const HeadCollector = createContext<((head: PageHead) => void) | null>(null);

type Tag = { name: 'title' | 'meta' | 'link'; attrs: Record<string, string>; text?: string };

function headTags({ title, description, lang, path, langs = LANGS }: PageHead): Tag[] {
  // An untranslated entry points to the version it was written in.
  const canonicalLang = langs.includes(lang) ? lang : langs[0];
  const url = (target: Lang) => SITE_URL + translatePath(path, target);
  const alternate = (hreflang: string, target: Lang): Tag => (
    { name: 'link', attrs: { rel: 'alternate', hreflang, href: url(target) } }
  );
  return [
    { name: 'title', attrs: {}, text: title },
    { name: 'meta', attrs: { name: 'description', content: description } },
    { name: 'link', attrs: { rel: 'canonical', href: url(canonicalLang) } },
    ...langs.map((target) => alternate(target, target)),
    alternate('x-default', langs[0]),
  ];
}

const escapeHtml = (text: string) => text
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function headToHtml(head: PageHead) {
  return headTags(head).map(({ name, attrs, text }) => {
    const open = [name, ...Object.entries(attrs).map(([key, value]) => `${key}="${escapeHtml(value)}"`), 'data-head'];
    return `<${open.join(' ')}>${text === undefined ? '' : `${escapeHtml(text)}</${name}>`}`;
  }).join('\n    ');
}

function applyHead(head: PageHead) {
  document.documentElement.lang = head.lang;
  document.head.querySelectorAll('[data-head]').forEach((element) => element.remove());
  headTags(head).forEach(({ name, attrs, text }) => {
    const element = document.createElement(name);
    Object.entries(attrs).forEach(([key, value]) => element.setAttribute(key, value));
    element.setAttribute('data-head', '');
    element.textContent = text ?? '';
    document.head.append(element);
  });
}

export function Head(head: PageHead) {
  const collect = useContext(HeadCollector);
  collect?.(head);
  const key = JSON.stringify(head);
  useEffect(() => {
    applyHead(JSON.parse(key));
    countPage();
  }, [key]);
  return null;
}
