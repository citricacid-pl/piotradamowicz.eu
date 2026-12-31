// Writes every route to its own index.html in build/. Runs after both Vite builds (npm run build).
import { existsSync } from 'node:fs';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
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

// Vite links only the styles of the entry; those of a lazy page come from its manifest.
const manifestFile = join(buildDir, 'manifest.vite.json');
const manifest = JSON.parse(await readFile(manifestFile, 'utf8'));
await rm(manifestFile);

function stylesOf(file, seen = new Set()) {
  if (seen.has(file)) {
    return [];
  }
  seen.add(file);
  const { css = [], imports = [] } = manifest[file] ?? {};
  return [...imports.flatMap((name) => stylesOf(name, seen)), ...css];
}

function styleLinks(files) {
  return files.flatMap((file) => {
    const styles = stylesOf(file).filter((style) => !template.includes(style));
    if (!styles.length) {
      throw new Error(`${file}: no styles in the Vite manifest`);
    }
    return styles.map((style) => `<link rel="stylesheet" crossorigin href="/${style}">`);
  }).join('');
}

const paths = getPaths();
for (const path of paths) {
  const { html, head, lang, styles } = await render(path);
  let page = fill(template, '<html lang="en">', `<html lang="${lang}">`);
  page = fill(page, '<!--head-->', head);
  page = fill(page, '</head>', `${styleLinks(styles)}</head>`);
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
