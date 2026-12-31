import { renderToString } from 'react-dom/server';
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from 'react-router';
import { ServerStyleSheet } from 'styled-components';
import App from './App';
import { learning } from './content/learning';
import { albumSlugs } from './content/music';
import { projects } from './content/projects';
import { HeadCollector, headToHtml, type PageHead } from './head';
import { LANGS } from './i18n';
import { homePath, SECTIONS, sectionPath, SITE_URL } from './paths';
import { createRoutes } from './routes';

/** Every page to prerender. Entries without a translation get a page in both languages too. */
export function getPaths(): string[] {
  return ['/', ...LANGS.flatMap((lang) => [
    homePath(lang),
    ...SECTIONS.map((section) => sectionPath(lang, section)),
    ...learning.slugs.map((slug) => sectionPath(lang, 'learning', slug)),
    ...albumSlugs.map((slug) => sectionPath(lang, 'music', slug)),
    ...projects.slugs.map((slug) => sectionPath(lang, 'projects', slug)),
  ])];
}

export async function render(path: string) {
  const { query, dataRoutes } = createStaticHandler(createRoutes());
  const context = await query(new Request(SITE_URL + path));
  if (context instanceof Response || context.statusCode !== 200 || context.errors) {
    const cause = context instanceof Response ? undefined : Object.values(context.errors ?? {})[0];
    throw new Error(`Cannot prerender ${path}`, { cause });
  }

  let head: PageHead | undefined;
  const sheet = new ServerStyleSheet();
  try {
    const html = renderToString(sheet.collectStyles(
      <HeadCollector value={(value) => { head = value; }}>
        <App>
          <StaticRouterProvider router={createStaticRouter(dataRoutes, context)} context={context} />
        </App>
      </HeadCollector>,
    ));
    if (!head) {
      throw new Error(`${path} does not render <Head>`);
    }
    return {
      html,
      head: `${headToHtml(head)}\n    ${sheet.getStyleTags()}`,
      lang: head.lang,
      styles: context.matches.flatMap(({ route }): string[] => route.handle?.styles ?? []),
    };
  } finally {
    sheet.seal();
  }
}
