import { render } from '@testing-library/react';
import { afterEach, expect, test, vi } from 'vitest';
import { startAnalytics } from './analytics';
import { Head } from './head';

const ENDPOINT = 'https://test.goatcounter.com/count';
const script = () => document.querySelector<HTMLScriptElement>('script[data-goatcounter]');
const page = (title: string, path: string) => <Head title={title} description="" lang="en" path={path} />;

afterEach(() => {
  script()?.remove();
  delete window.goatcounter;
});

test('without an endpoint no script is loaded', () => {
  startAnalytics('');
  expect(script()).toBeNull();
});

test('the script counts the first page, and each next one is counted with its own head', () => {
  startAnalytics(ENDPOINT);
  expect(script()).toHaveAttribute('data-goatcounter', ENDPOINT);

  const counted: (string | null | undefined)[][] = [];
  window.goatcounter = {
    count: vi.fn(() => {
      counted.push([document.title, document.querySelector('link[rel="canonical"]')?.getAttribute('href')]);
    }),
  };
  const { rerender } = render(page('Home', '/en/'));
  expect(counted).toEqual([]);

  rerender(page('Music', '/en/music/'));
  rerender(page('Music', '/en/music/'));
  expect(counted).toEqual([['Music', 'https://piotradamowicz.eu/en/music/']]);
  expect(window.goatcounter.count).toHaveBeenCalledWith({ referrer: '' });
});

test('a page change before the script loads does not fail', () => {
  startAnalytics(ENDPOINT);
  const { rerender } = render(page('Home', '/en/'));
  expect(() => rerender(page('Music', '/en/music/'))).not.toThrow();
});
