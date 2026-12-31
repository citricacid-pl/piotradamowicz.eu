// Writes every route to its own index.html in build/. Runs after both Vite builds (npm run build).
import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { getPaths, render } from '../node_modules/.prerender/entry-server.js';

const buildDir = join(dirname(fileURLToPath(import.meta.url)), '..', 'build');
const template = await readFile(join(buildDir, 'index.html'), 'utf8');

function fill(html, placeholder, value) {
  if (!html.includes(placeholder)) {
    throw new Error(`index.html: missing ${placeholder}`);
  }
  // A function, so that "$" in the content is not read as a replacement pattern.
  return html.replace(placeholder, () => value);
}

const paths = getPaths();
for (const path of paths) {
  const { html, head, lang } = await render(path);
  let page = fill(template, '<html lang="en">', `<html lang="${lang}">`);
  page = fill(page, '<!--head-->', head);
  page = fill(page, '<!--app-->', html);
  const file = join(buildDir, path, 'index.html');
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, page);
}

// www/arti on the server is a separate game; uploading build/arti would overwrite it.
if (existsSync(join(buildDir, 'arti'))) {
  throw new Error('build/arti must not exist: it would overwrite the Arti game on the server');
}
console.log(`Prerendered ${paths.length} pages`);
