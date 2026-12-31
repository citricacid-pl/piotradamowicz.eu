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
  example?: boolean;
};

const toItems = (lang: Lang, tracks: Track[]) => tracks.map((data) => ({ lang, slug: data.id, data }));

export const music = createCollection<Track>([...toItems('en', en), ...toItems('pl', pl)]);
