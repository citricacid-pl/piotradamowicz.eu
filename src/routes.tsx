import type { RouteObject } from 'react-router';
import { DEFAULT_LANG, LANGS, type Lang } from './i18n';
import Home from './pages/Home';
import { ErrorPage, RootPage } from './pages/Root';
import { SECTION_SLUGS } from './paths';

function langRoutes(lang: Lang): RouteObject {
  const slugs = SECTION_SLUGS[lang];
  return {
    path: lang,
    children: [
      { index: true, element: <Home lang={lang} /> },
      {
        path: slugs.learning,
        lazy: () => import('./pages/LearningScene'),
        // The prerendered page links the styles of this file, so that it never shows without them.
        handle: { styles: 'src/pages/LearningScene.tsx' },
        children: [
          { index: true, lazy: () => import('./pages/Learning') },
          { path: ':slug', lazy: () => import('./pages/LearningEntry') },
        ],
      },
      {
        path: slugs.music,
        lazy: () => import('./pages/MusicScene'),
        handle: { styles: 'src/pages/MusicScene.tsx' },
        children: [
          { index: true, lazy: () => import('./pages/Music') },
          { path: ':slug', lazy: () => import('./pages/MusicAlbum') },
        ],
      },
      {
        path: slugs.projects,
        lazy: () => import('./pages/ProjectsScene'),
        handle: { styles: 'src/pages/ProjectsScene.tsx' },
        children: [
          { index: true, lazy: () => import('./pages/Projects') },
          { path: ':slug', lazy: () => import('./pages/ProjectDetails') },
        ],
      },
      {
        path: slugs.contact,
        lazy: () => import('./pages/Contact'),
        handle: { styles: 'src/pages/Contact.tsx' },
      },
    ],
  };
}

// No catch-all route: /arti is a separate game on the same server and must stay outside the router.
export const createRoutes = (): RouteObject[] => [
  {
    path: '/',
    element: <RootPage />,
    // The flight middleware makes the router treat this route as one with data. Without an entry in
    // the prerendered data it would show the fallback instead of hydrating the page.
    loader: () => null,
    errorElement: <ErrorPage />,
    // Shown only by the dev server, while the first page loads; the build has prerendered HTML.
    hydrateFallbackElement: <></>,
    children: [
      // Nested like /en and /pl, so that changing the language keeps the running scene.
      { path: '', children: [{ index: true, element: <Home lang={DEFAULT_LANG} /> }] },
      ...LANGS.map(langRoutes),
    ],
  },
];
