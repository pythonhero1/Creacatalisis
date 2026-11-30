import { mkdir, readFile, rename, stat, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const manifest = new URL('../src/data/image-sources.json', import.meta.url);
const destination = new URL('../public/images/', import.meta.url);
const sources = Object.entries(JSON.parse(await readFile(manifest, 'utf8')));
await mkdir(destination, { recursive: true });

async function prepare([name, [source, size, crop]]) {
  const output = new URL(encodeURIComponent(name) + '.webp', destination);
  if ((await stat(output).catch(() => null))?.size > 500) return;

  let lastError;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const response = await fetch(source, { signal: AbortSignal.timeout(25000) });
      if (!response.ok) throw new Error('HTTP ' + response.status);
      let image = sharp(Buffer.from(await response.arrayBuffer())).autoOrient();
      if (crop) {
        const [left, top, right, bottom] = crop;
        image = image.extract({ left, top, width: right - left, height: bottom - top });
      }
      const imageData = await image.resize(size, size, { fit: 'inside', withoutEnlargement: true }).webp({ quality: 84 }).toBuffer();
      const temporary = new URL(output.href + '.tmp');
      await writeFile(temporary, imageData);
      await rename(temporary, output);
      return;
    } catch (error) {
      lastError = error;
    }
  }
  throw new Error('Could not prepare the Catálisis image ' + name, {cause: lastError});
}

let next = 0;
const workers = Array.from({ length: 12 }, async () => {
  while (next < sources.length) {
    const entry = sources[next++];
    await prepare(entry);
  }
});
await Promise.all(workers);
console.log('Prepared ' + sources.length + ' Catálisis images.');
