import { createRoot, hydrateRoot } from 'react-dom/client';
import { createBrowserRouter, matchRoutes } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { startAnalytics } from './analytics';
import App from './App';
import { createRoutes } from './routes';
import { flightMiddleware } from './scenes/stage/flight';

const routes = createRoutes();
routes[0].middleware = [flightMiddleware];

// Hydration needs the code of the current page up front; other pages stay lazy.
await Promise.all((matchRoutes(routes, window.location) ?? []).map(async ({ route }) => {
  if (typeof route.lazy === 'function') {
    Object.assign(route, await route.lazy(), { lazy: undefined });
  }
}));

const app = <App><RouterProvider router={createBrowserRouter(routes)} /></App>;
const root = document.getElementById('root')!;

startAnalytics();

// The dev server sends an empty page, the build a prerendered one.
if (root.firstElementChild) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
