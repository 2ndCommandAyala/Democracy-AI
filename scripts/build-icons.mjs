import { chromium } from 'playwright-core';
import { readFile, writeFile } from 'node:fs/promises';
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium', headless: true, args: ['--no-sandbox'] });
try {
  const svg = await readFile(new URL('../site/favicon.svg', import.meta.url), 'utf8');
  const images = [];
  for (const size of [16, 32, 48, 64]) {
    const page = await browser.newPage({ viewport: { width: size, height: size }, deviceScaleFactor: 1 });
    await page.setContent('<style>html,body{margin:0;width:100%;height:100%}svg{display:block;width:100%;height:100%}</style>' + svg);
    images.push({ size, png: await page.screenshot({ omitBackground: true }) });
    await page.close();
  }
  const header = Buffer.alloc(6 + 16 * images.length);
  header.writeUInt16LE(1, 2); header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach(({ size, png }, index) => {
    const at = 6 + index * 16;
    header[at] = size; header[at + 1] = size;
    header.writeUInt16LE(1, at + 4); header.writeUInt16LE(32, at + 6);
    header.writeUInt32LE(png.length, at + 8); header.writeUInt32LE(offset, at + 12);
    offset += png.length;
  });
  await writeFile(new URL('../site/favicon.ico', import.meta.url), Buffer.concat([header, ...images.map(item => item.png)]));
  console.log('Built 16/32/48/64px ICO from the existing SVG logo.');
} finally { await browser.close(); }
