import en from '../../content/en/music.json';
import pl from '../../content/pl/music.json';
import type { Lang } from '../i18n';
import { createCollection } from './collection';

export type Track = {
  /** Joins the language versions of a track. */
  id: string;
  title: string;
  year: number;
  genre: string;
  description: string;
  cover?: string;
  /** SoundCloud or Bandcamp page. */
  url?: string;
  /** Bandcamp only: the `src` of the iframe from "Share / Embed". SoundCloud needs only `url`. */
  player?: string;
  example?: boolean;
};

const toItems = (lang: Lang, tracks: Track[]) => tracks.map((data) => ({ lang, slug: data.id, data }));

export const music = createCollection<Track>([...toItems('en', en), ...toItems('pl', pl)]);

const isSoundCloud = (url: string) => /(^|\.)soundcloud\.com$/.test(new URL(url).hostname);

export const serviceName = (url: string) => (isSoundCloud(url) ? 'SoundCloud' : 'Bandcamp');

/** Address of the embedded player, if the track has one. */
export function playerUrl({ url, player }: Track): string | undefined {
  if (player || !url || !isSoundCloud(url)) {
    return player;
  }
  const params = new URLSearchParams({ url, color: '#ED277E', auto_play: 'true', show_teaser: 'false' });
  return `https://w.soundcloud.com/player/?${params}`;
}
