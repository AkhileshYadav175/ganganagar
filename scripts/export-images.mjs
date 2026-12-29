// After `STATIC_EXPORT=1 next build`: writes a WebP copy of every imported photo
// in out/_next/static/media at each width the site asks for (see
// src/lib/image-loader.ts). Run through `npm run export`.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const dir = new URL("../out/_next/static/media/", import.meta.url).pathname;
const { deviceSizes, imageSizes } = JSON.parse(readFileSync(new URL("../src/lib/image-widths.json", import.meta.url)));
const widths = [...new Set([...imageSizes, ...deviceSizes])].sort((a, b) => a - b);

const files = readdirSync(dir).filter((f) => /\.(webp|jpe?g|png)$/.test(f) && !/\.w\d+\.webp$/.test(f));
let count = 0;
let bytes = 0;
for (const f of files) {
  const src = join(dir, f);
  const { width: full } = await sharp(src).metadata();
  const base = f.replace(/\.(webp|jpe?g|png)$/, "");
  for (const w of widths) {
    // Never upscale: a request wider than the photo gets the full-size copy.
    const out = join(dir, `${base}.w${w}.webp`);
    await sharp(src)
      .resize({ width: Math.min(w, full), withoutEnlargement: true })
      .webp({ quality: w <= 384 ? 75 : 80, effort: 5 })
      .toFile(out);
    bytes += statSync(out).size;
    count++;
  }
}
console.log(`export-images: ${files.length} photos -> ${count} sized copies (${(bytes / 1e6).toFixed(1)} MB)`);
