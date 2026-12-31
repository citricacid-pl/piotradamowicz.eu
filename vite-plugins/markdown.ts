import { marked } from 'marked';
import type { Plugin } from 'vite';
import { parse } from 'yaml';

const FRONTMATTER = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/;

export function parseMarkdown(source: string, file: string) {
  const match = FRONTMATTER.exec(source);
  const meta = match ? parse(match[1]) : null;
  for (const field of ['title', 'description']) {
    if (typeof meta?.[field] !== 'string') {
      throw new Error(`${file}: frontmatter needs a "${field}" text`);
    }
  }
  return { meta, html: marked.parse(source.slice(match![0].length), { async: false }) };
}

/**
 * `entry.md` exports the rendered text as `html`; `entry.md?meta` exports only the frontmatter,
 * so a list of entries does not pull their texts into its chunk.
 */
export default function markdown(): Plugin {
  return {
    name: 'content-markdown',
    transform(code, id) {
      const [file, query] = id.split('?');
      if (!file.endsWith('.md')) {
        return null;
      }
      const { meta, html } = parseMarkdown(code, file);
      return {
        code: query?.split('&').includes('meta')
          ? `export default ${JSON.stringify(meta)};`
          : `export const html = ${JSON.stringify(html)};`,
        map: null,
        moduleType: 'js',
      };
    },
  };
}
