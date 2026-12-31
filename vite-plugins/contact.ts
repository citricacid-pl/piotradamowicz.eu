import { readFile } from 'node:fs/promises';
import qrcode from 'qrcode-generator';
import type { Plugin } from 'vite';

const ID = 'virtual:contact';

/** QR code as one SVG path, a square per module, with the four modules of margin that readers need. */
export function qrPath(text: string) {
  const qr = qrcode(0, 'M');
  qr.addData(text);
  qr.make();
  const count = qr.getModuleCount();
  let path = '';
  for (let row = 0; row < count; row += 1) {
    for (let column = 0; column < count; column += 1) {
      if (qr.isDark(row, column)) path += `M${column + 4} ${row + 4}h1v1h-1z`;
    }
  }
  return { size: count + 8, path };
}

/** `virtual:contact` exports the links of content/contact.json with their QR codes, drawn during the build. */
export default function contact(): Plugin {
  let file = '';
  return {
    name: 'content-contact',
    configResolved({ root }) {
      file = `${root}/content/contact.json`;
    },
    resolveId: (id) => (id === ID ? `\0${ID}` : null),
    async load(id) {
      if (id !== `\0${ID}`) {
        return null;
      }
      this.addWatchFile(file);
      const links: { url: string }[] = JSON.parse(await readFile(file, 'utf8'));
      return `export default ${JSON.stringify(links.map((link) => ({ ...link, qr: qrPath(link.url) })))};`;
    },
  };
}
