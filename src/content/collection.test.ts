import { expect, test } from 'vitest';
import { parseMarkdown } from '../../vite-plugins/markdown';
import { createTextCollection } from './collection';

const entries = createTextCollection(
  {
    '/content/en/learning/both.md': { title: 'Both' },
    '/content/pl/learning/both.md': { title: 'Oba' },
    '/content/pl/learning/only-pl.md': { title: 'Tylko PL' },
  },
  {
    '/content/en/learning/both.md': async () => 'en',
    '/content/pl/learning/both.md': async () => 'pl',
    '/content/pl/learning/only-pl.md': async () => 'only pl',
  },
);

test('lists each entry once, in the page language when it can', () => {
  expect(entries.list('en').map(({ data }) => data.title)).toEqual(['Both', 'Tylko PL']);
  expect(entries.list('pl').map(({ data }) => data.title)).toEqual(['Oba', 'Tylko PL']);
});

test('loads the available version of an untranslated entry', async () => {
  expect(await entries.load('en', 'only-pl')).toMatchObject({ lang: 'pl', langs: ['pl'], html: 'only pl' });
  expect(await entries.load('en', 'missing')).toBeNull();
});

test('reads frontmatter and text', () => {
  const { meta, html } = parseMarkdown('---\ntitle: T\ndescription: D\ndate: 2026-12-31\n---\n\n**x**\n', 'a.md');
  expect(meta).toEqual({ title: 'T', description: 'D', date: '2026-12-31' });
  expect(html).toBe('<p><strong>x</strong></p>\n');
  expect(() => parseMarkdown('no frontmatter', 'a.md')).toThrow('a.md: frontmatter needs a "title"');
});
