import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import App from './App';
import ScrollWatchContextProvider from './context/ScrollWatchContext';

test('renders the header', () => {
  render(
    <ScrollWatchContextProvider>
      <App />
    </ScrollWatchContextProvider>,
  );
  expect(screen.getByAltText('Piotr Adamowicz')).toBeInTheDocument();
  expect(screen.getByText(/JavaScript\/TypeScript web and mobile/)).toBeInTheDocument();
});
