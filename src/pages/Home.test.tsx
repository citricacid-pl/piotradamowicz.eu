import { render, screen, waitFor } from '@testing-library/react';
import { createMemoryRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { beforeEach, expect, test } from 'vitest';
import { createRoutes } from '../routes';
import { flightMiddleware, resetFlight } from '../scenes/stage/flight';

function open(path: string, delay = 0) {
  const routes = createRoutes();
  routes[0].middleware = [flightMiddleware, async (_, next) => {
    await new Promise((resolve) => { setTimeout(resolve, delay); });
    return next();
  }];
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  render(<RouterProvider router={router} />);
  return router;
}

const stage = () => document.querySelector('.Stage');

beforeEach(resetFlight);

test('intro plays only for the first page of a visit', async () => {
  const router = open('/en/');
  expect(await screen.findByText('Skip intro')).toBeInTheDocument();

  router.navigate('/en/contact/');
  await screen.findByText('citricacid-pl');
  router.navigate('/en/');
  expect(await screen.findByText("Hi, I'm Piotr.")).toBeInTheDocument();
  expect(screen.queryByText('Skip intro')).toBeNull();
});

test('changing the language is not a flight', async () => {
  const router = open('/en/');
  await screen.findByText('Skip intro');
  router.navigate('/pl/');
  expect(await screen.findByText('Pomiń intro')).toBeInTheDocument();
  expect(stage()).not.toHaveClass('Stage_flying');
});

test('the rider waits for a slow page, then leaves with the afterburner', async () => {
  const router = open('/en/', 100);
  await screen.findByText("Hi, I'm Piotr.");
  const seen: string[] = [];
  const observer = new MutationObserver(() => {
    const phase = /Stage_(cover|cruise|depart)/.exec(stage()?.className ?? '')?.[1];
    if (phase && seen.at(-1) !== phase) seen.push(phase);
  });
  observer.observe(document.body, { subtree: true, childList: true, attributes: true });

  router.navigate('/en/contact/');
  expect(await screen.findByText('citricacid-pl')).toBeInTheDocument();
  await waitFor(() => expect(stage()).toBeNull());
  observer.disconnect();
  expect(seen).toEqual(['cover', 'cruise', 'depart']);
});

test('turning back during a flight ends on the last chosen page', async () => {
  const router = open('/en/', 50);
  await screen.findByText("Hi, I'm Piotr.");
  router.navigate('/en/contact/');
  router.navigate('/en/projects/');
  expect(await screen.findByText('Arti')).toBeInTheDocument();
  await waitFor(() => expect(stage()).toBeNull());
  expect(router.state.location.pathname).toBe('/en/projects/');
});
