import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { createMemoryRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { beforeEach, expect, test } from 'vitest';
import { createRoutes } from '../routes';
import { flightMiddleware, resetFlight } from '../scenes/stage/flight';

function open(path: string) {
  const routes = createRoutes();
  routes[0].middleware = [flightMiddleware];
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  render(<RouterProvider router={router} />);
  return router;
}

const cards = () => screen.getAllByRole('heading', { level: 2 }).map((heading) => heading.textContent);

beforeEach(resetFlight);

test('filters come from the categories and stay chosen on the way back from a project', async () => {
  open('/en/projects/');
  const games = await screen.findByRole('button', { name: 'Games' });
  expect(cards()).toEqual(['Arti', 'This website']);

  fireEvent.click(games);
  expect(cards()).toEqual(['Arti']);
  expect(games).toHaveAttribute('aria-pressed', 'true');

  fireEvent.click(screen.getByRole('link', { name: 'Details: Arti' }));
  expect(await screen.findByRole('heading', { level: 1, name: 'Arti' })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('link', { name: 'All projects' }));
  await screen.findByRole('button', { name: 'Games' });
  expect(cards()).toEqual(['Arti']);
});

test('project links with a full address open in a new tab', async () => {
  const router = open('/en/projects/this-website/');
  expect(await screen.findByRole('link', { name: 'Source code on GitHub' })).toHaveAttribute('target', '_blank');

  router.navigate('/en/projects/arti/');
  expect(await screen.findByRole('link', { name: 'Play Arti' })).toHaveAttribute('target', '_blank');
});

test('a visit straight from a link has no entrance', async () => {
  open('/en/projects/');
  await screen.findByRole('button', { name: 'Games' });
  expect(document.querySelector('.Projects_entering')).toBeNull();
});

test('a flight from the home page starts the entrance, which ends at once without animations', async () => {
  const router = open('/en/');
  await screen.findByText("Hi, I'm Piotr.");
  let entered = false;
  const observer = new MutationObserver(() => {
    entered ||= Boolean(document.querySelector('.Projects_entering'));
  });
  observer.observe(document.body, { subtree: true, childList: true, attributes: true });

  router.navigate('/en/projects/');
  await screen.findByRole('button', { name: 'Games' });
  await waitFor(() => expect(document.querySelector('.Projects_entering')).toBeNull());
  observer.disconnect();
  expect(entered).toBe(true);
});
