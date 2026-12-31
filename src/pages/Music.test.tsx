import { fireEvent, render, screen } from '@testing-library/react';
import { createMemoryRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { expect, test } from 'vitest';
import { albumTracks, playerUrl, serviceName, type Track } from '../content/music';
import { createRoutes } from '../routes';

const track: Track = { id: 'a', title: 'A', year: 2026, genre: 'Synthwave', description: '' };

test('a chosen track shows its details', async () => {
  render(<RouterProvider router={createMemoryRouter(createRoutes(), { initialEntries: ['/en/music/trip-nr-1/'] })} />);
  const button = await screen.findByRole('button', { name: /^Love/ });
  expect(screen.queryByRole('region', { name: 'Love' })).toBeNull();
  expect(document.querySelector('iframe')).toBeNull();

  fireEvent.click(button);
  expect(button).toHaveAttribute('aria-expanded', 'true');
  expect(screen.getByRole('region', { name: 'Love' })).toBeVisible();
  expect(document.querySelector('iframe')?.src).toContain('02-citric-acid-pl-love');

  // Both the button by the player and the track itself close it.
  fireEvent.click(screen.getByRole('button', { name: 'Stop and go back to the list' }));
  expect(button).toHaveAttribute('aria-expanded', 'false');
  expect(button).toHaveFocus();
  expect(document.querySelector('iframe')).toBeNull();
  fireEvent.click(button);
  fireEvent.click(button);
  expect(screen.queryByRole('region', { name: 'Love' })).toBeNull();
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

test('an album opens on its own page, with a way back', async () => {
  const router = createMemoryRouter(createRoutes(), { initialEntries: ['/en/music/'] });
  render(<RouterProvider router={router} />);
  fireEvent.click(await screen.findByRole('link', { name: /Trip Nr 1/ }));
  expect(await screen.findByRole('heading', { level: 1, name: 'Trip Nr 1' })).toBeInTheDocument();
  expect(router.state.location.pathname).toBe('/en/music/trip-nr-1/');
  expect(screen.getAllByRole('button', { name: /1999/ })).toHaveLength(10);

  fireEvent.click(screen.getByRole('link', { name: 'All music' }));
  expect(await screen.findByRole('link', { name: /Trip Nr 1/ })).toBeInTheDocument();
});

test('tracks take the year, genre and cover from their album', () => {
  const [plain, own] = albumTracks({
    id: 'b', title: 'B', year: 2025, genre: 'Synthwave', cover: '/b.webp',
    tracks: [{ id: 'one', title: 'One' }, { id: 'two', title: 'Two', genre: 'Techno' }],
  });
  expect(plain).toMatchObject({ year: 2025, genre: 'Synthwave', cover: '/b.webp' });
  expect(own).toMatchObject({ year: 2025, genre: 'Techno' });
});
