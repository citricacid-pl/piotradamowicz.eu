// @vitest-environment node
import { matchRoutes } from 'react-router';
import { expect, test } from 'vitest';
import { getPaths, render } from './entry-server';
import { translatePath } from './paths';
import { createRoutes } from './routes';

test('no route takes /arti', () => {
  expect(matchRoutes(createRoutes(), '/arti')).toBeNull();
  expect(matchRoutes(createRoutes(), '/arti/')).toBeNull();
  expect(getPaths().filter((path) => path.startsWith('/arti'))).toEqual([]);
});

test('every page renders with a title and its own language', async () => {
  for (const path of getPaths()) {
    const page = await render(path);
    expect(page.head, path).toMatch(/<title data-head>.+<\/title>/);
    expect(page.lang, path).toBe(path.startsWith('/pl/') ? 'pl' : 'en');
  }
});

test('home page has the greeting and the menu', async () => {
  const { html, head } = await render('/');
  expect(html).toContain('Hi, I&#x27;m Piotr.');
  expect(html).toContain('href="/en/projects/"');
  expect(head).toContain('rel="canonical" href="https://piotradamowicz.eu/en/"');
});

test('language versions link to each other', async () => {
  expect(translatePath('/en/projects/arti/', 'pl')).toBe('/pl/projekty/arti/');
  expect(translatePath('/en/learning/', 'pl')).toBe('/pl/nauka/');
  expect(translatePath('/', 'pl')).toBe('/pl/');
  const { head } = await render('/pl/projekty/');
  expect(head).toContain('hreflang="en" href="https://piotradamowicz.eu/en/projects/"');
  expect(head).toContain('hreflang="pl" href="https://piotradamowicz.eu/pl/projekty/"');
});

test('the Arti game is a plain link', async () => {
  expect((await render('/en/projects/arti/')).html).toMatch(/<a [^>]*href="https:\/\/piotradamowicz\.eu\/arti"/);
});

test('unknown entry is not a page', async () => {
  await expect(render('/en/learning/nope/')).rejects.toThrow('Cannot prerender');
  // A track has no page of its own.
  await expect(render('/en/music/love/')).rejects.toThrow('Cannot prerender');
});

test('pages with a scene name the file whose styles they need', async () => {
  expect((await render('/en/projects/arti/')).styles).toEqual(['src/pages/ProjectsScene.tsx']);
  expect((await render('/en/')).styles).toEqual([]);
});
