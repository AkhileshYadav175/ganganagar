/**
 * Image loader for the static export (`npm run export`), where there is no
 * Next.js image server. `scripts/export-images.mjs` writes a WebP copy of every
 * imported photo at each width in image-widths.json, named `<file>.w<width>.webp`;
 * this picks the right one for the srcset.
 */
export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  const m = src.match(/^(\/_next\/static\/media\/.+)\.(webp|jpe?g|png)$/);
  return m ? `${m[1]}.w${width}.webp` : src;
}
