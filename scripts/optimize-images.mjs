import { mkdir, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';

const input = 'public/imagenes';
const out = 'public/opt';
await mkdir(out, { recursive: true });
await mkdir('src/data', { recursive: true });
const files = (await readdir(input)).filter(f => /\.(png|webp)$/i.test(f));
const manifest = {};
for (const file of files) {
  const img = sharp(join(input, file));
  const meta = await img.metadata();
  const base = file.replace(/\.(png|webp)$/i, '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const sizes = [...new Set([360, 720, 1200, 1600].map(w => Math.min(w, meta.width)))];
  const variants = [];
  for (const width of sizes) {
    const name = base + '-' + width + '.webp';
    const result = await sharp(join(input, file)).resize({ width, withoutEnlargement: true }).webp({ quality: 81 }).toFile(join(out, name));
    variants.push({ src: '/opt/' + name, width: result.width, height: result.height });
  }
  manifest[file] = { variants, width: meta.width, height: meta.height };
}
await writeFile('src/data/images.generated.json', JSON.stringify(manifest, null, 2));
console.log('Optimized', files.length, 'original images.');
