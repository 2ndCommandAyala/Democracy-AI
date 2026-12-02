import { transform } from 'esbuild';
import { readFile, writeFile } from 'node:fs/promises';
for (const file of ['style.css', 'app.js', 'lab.css', 'lab.js', 'ledger.css', 'ledger.js', 'city.css']) {
  const loader = file.endsWith('.css') ? 'css' : 'js';
  const { code } = await transform(await readFile(new URL('../site/' + file, import.meta.url), 'utf8'), { loader, minify: true, target: loader === 'css' ? 'chrome100' : 'es2020', legalComments: 'none' });
  await writeFile(new URL('../site/' + file.replace(/\.(css|js)$/, '.min.$1'), import.meta.url), code);
}
console.log('Built seven minified assets.');
