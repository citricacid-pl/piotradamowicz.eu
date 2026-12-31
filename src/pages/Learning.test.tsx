import { fireEvent, render, screen } from '@testing-library/react';
import { createMemoryRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { expect, test } from 'vitest';
import { createRoutes } from '../routes';

test('an entry opens on the tablet, with a way back to the list', async () => {
  render(<RouterProvider router={createMemoryRouter(createRoutes(), { initialEntries: ['/en/learning/'] })} />);
  const open = await screen.findByRole('link', { name: 'Open: Example entry' });
  const tablet = screen.getByRole('main');

  fireEvent.click(open);
  expect(await screen.findByRole('heading', { level: 1, name: 'Example entry' })).toBeInTheDocument();
  expect(screen.getByRole('main')).toBe(tablet);

  fireEvent.click(screen.getByRole('link', { name: 'All entries' }));
  expect(await screen.findByRole('heading', { level: 1, name: 'Learning' })).toBeInTheDocument();
});
