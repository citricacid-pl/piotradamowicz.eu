import { createTextCollection } from './collection';

export type Project = {
  title: string;
  description: string;
  categories: string[];
  technologies?: string[];
  links?: { label: string; url: string }[];
  screenshot?: string;
  example?: boolean;
};

export const projects = createTextCollection<Project>(
  import.meta.glob<Project>('/content/*/projects/*.md', { query: '?meta', import: 'default', eager: true }),
  import.meta.glob<string>('/content/*/projects/*.md', { import: 'html' }),
);
