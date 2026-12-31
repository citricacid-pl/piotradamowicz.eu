import { render, screen } from '@testing-library/react';
import { createMemoryRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { expect, test } from 'vitest';
import { createRoutes } from '../routes';

const open = (path: string) => render(
  <RouterProvider router={createMemoryRouter(createRoutes(), { initialEntries: [path] })} />,
);

test('intro plays only for the first page of a visit', async () => {
  const { unmount } = open('/en/');
  expect(await screen.findByText('Skip intro')).toBeInTheDocument();
  unmount();

  open('/pl/');
  expect(await screen.findByText('Cześć, tu Piotr.')).toBeInTheDocument();
  expect(screen.queryByText('Pomiń intro')).toBeNull();
});
