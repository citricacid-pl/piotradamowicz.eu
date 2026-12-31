import { render, screen } from '@testing-library/react';
import { createMemoryRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { expect, test } from 'vitest';
import { qrPath } from '../../vite-plugins/contact';
import { createRoutes } from '../routes';

test('every link has its own QR code', async () => {
  render(<RouterProvider router={createMemoryRouter(createRoutes(), { initialEntries: ['/en/contact/'] })} />);
  const gitHub = 'https://github.com/citricacid-pl';
  const code = await screen.findByRole('img', { name: `QR code: ${gitHub}` });
  expect(code.querySelector('path')).toHaveAttribute('d', qrPath(gitHub).path);
  expect(screen.getByRole('link', { name: 'citricacid-pl' })).toHaveAttribute('href', gitHub);
  expect(screen.getAllByRole('img', { name: /^QR code: / })).toHaveLength(2);
});
