import { readFileSync } from 'node:fs';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { beforeEach, expect, test, vi } from 'vitest';
import { startAnalytics } from './analytics';
import LanguageSwitch from './components/header/LanguageSwitch';

const inlineScript = /<script>([\s\S]*?)<\/script>/.exec(readFileSync('index.html', 'utf8'))![1];

/** Runs the script from index.html and returns the address it redirects to. */
function visit(pathname: string, languages: string[], storage: Partial<Storage> = localStorage) {
  const replace = vi.fn<(url: string) => void>();
  new Function('location', 'navigator', 'localStorage', inlineScript)(
    { pathname, search: '?a=1', hash: '#b', replace }, { languages }, storage,
  );
  return replace.mock.calls[0]?.[0];
}

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
});

test('the first visit takes the first browser language the site has, and remembers it', () => {
  expect(visit('/', ['de-DE', 'pl-PL', 'en'])).toBe('/pl/?a=1#b');
  expect(localStorage.getItem('lang')).toBe('pl');
  expect(visit('/', ['en-US'])).toBe('/pl/?a=1#b');
});

test('English stays at the bare address and is the default', () => {
  expect(visit('/', ['en-GB', 'pl'])).toBeUndefined();
  localStorage.clear();
  expect(visit('/', ['de'])).toBeUndefined();
  expect(localStorage.getItem('lang')).toBe('en');
});

test('an address with a language is left alone', () => {
  expect(visit('/en/projects/', ['pl'])).toBeUndefined();
  expect(localStorage.getItem('lang')).toBeNull();
});

test('works with blocked storage', () => {
  const blocked = () => { throw new Error('blocked'); };
  expect(visit('/', ['pl'], { getItem: blocked, setItem: blocked })).toBe('/pl/?a=1#b');
});

test('the language switch overwrites the remembered language', () => {
  visit('/', ['pl']);
  render(<MemoryRouter initialEntries={['/pl/']}><LanguageSwitch className="" /></MemoryRouter>);
  fireEvent.click(screen.getByRole('link', { name: 'English' }));
  expect(localStorage.getItem('lang')).toBe('en');
  expect(visit('/', ['pl'])).toBeUndefined();
});

test('the statistics get the referrer from before the redirect', () => {
  sessionStorage.setItem('referrer', 'https://example.com/');
  startAnalytics('https://test.goatcounter.com/count');
  expect(window.goatcounter?.referrer).toBe('https://example.com/');
  expect(sessionStorage.getItem('referrer')).toBeNull();
  document.querySelector('script[data-goatcounter]')?.remove();
  delete window.goatcounter;
});
