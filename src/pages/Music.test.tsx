import { fireEvent, render, screen } from '@testing-library/react';
import { createMemoryRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { expect, test } from 'vitest';
import { playerUrl, serviceName, type Track } from '../content/music';
import { createRoutes } from '../routes';

const track: Track = { id: 'a', title: 'A', year: 2026, genre: 'Synthwave', description: '' };

test('a chosen track shows its details', async () => {
  render(<RouterProvider router={createMemoryRouter(createRoutes(), { initialEntries: ['/en/music/'] })} />);
  const button = await screen.findByRole('button', { name: /Example track/ });
  expect(screen.queryByRole('region', { name: 'Example track' })).toBeNull();

  fireEvent.click(button);
  expect(button).toHaveAttribute('aria-expanded', 'true');
  expect(screen.getByRole('region', { name: 'Example track' })).toBeVisible();
  expect(screen.queryByText('Choose a track to play it here.')).toBeNull();

  // Both the button by the player and the track itself close it.
  fireEvent.click(screen.getByRole('button', { name: 'Go back to the list' }));
  expect(button).toHaveAttribute('aria-expanded', 'false');
  expect(button).toHaveFocus();
  fireEvent.click(button);
  fireEvent.click(button);
  expect(screen.queryByRole('region', { name: 'Example track' })).toBeNull();
});

test('SoundCloud plays from the address of the track, Bandcamp from its embed code', () => {
  const soundCloud = 'https://soundcloud.com/someone/song';
  const src = new URL(playerUrl({ ...track, url: soundCloud })!);
  expect(src.origin).toBe('https://w.soundcloud.com');
  expect(src.searchParams.get('url')).toBe(soundCloud);
  expect(serviceName(soundCloud)).toBe('SoundCloud');

  const bandcamp = 'https://someone.bandcamp.com/track/song';
  const player = 'https://bandcamp.com/EmbeddedPlayer/track=1/';
  expect(playerUrl({ ...track, url: bandcamp })).toBeUndefined();
  expect(playerUrl({ ...track, url: bandcamp, player })).toBe(player);
  expect(serviceName(bandcamp)).toBe('Bandcamp');
});
