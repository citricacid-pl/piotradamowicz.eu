import { createTextCollection } from './collection';

export type LearningEntry = {
  title: string;
  description: string;
  /** YYYY-MM-DD */
  date: string;
  tags?: string[];
  example?: boolean;
};

const collection = createTextCollection<LearningEntry>(
  import.meta.glob<LearningEntry>('/content/*/learning/*.md', { query: '?meta', import: 'default', eager: true }),
  import.meta.glob<string>('/content/*/learning/*.md', { import: 'html' }),
);

export const learning = {
  ...collection,
  /** Newest first. */
  list: (lang: Parameters<typeof collection.list>[0]) =>
    collection.list(lang).sort((a, b) => b.data.date.localeCompare(a.data.date)),
};
