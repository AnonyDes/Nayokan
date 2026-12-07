// Builds responsive WebP variants for the product showcase photos.
//   source:   art-source/products/<name>.jpg   (originals; not served)
//   output:   public/assets/photos/products/<name>-<w>.webp
//   manifest: src/ui/media/products-manifest.json
// Run after adding or replacing a source photo: npm run images:optimize:products
// Videos are encoded separately: scripts/encode-product-videos.sh
import { mkdir, readdir, writeFile, rm } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SRC = "art-source/products";
const OUT = "public/assets/photos/products";
const WIDTHS = [480, 800, 1280];
const QUALITY = 74;

await rm(OUT, { recursive: true, force: true });
await mkdir(OUT, { recursive: true });

const manifest = {};
let total = 0;
for (const file of (await readdir(SRC)).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).sort()) {
  const name = path.parse(file).name;
  // .rotate() applies EXIF orientation; read the oriented size from the output.
  const oriented = await sharp(path.join(SRC, file)).rotate().toBuffer({ resolveWithObject: true });
  const { width, height } = oriented.info;
  const variants = [];
  const widths = [...new Set(WIDTHS.map((w) => Math.min(w, width)))];
  for (const w of widths) {
    const out = path.join(OUT, `${name}-${w}.webp`);
    const info = await sharp(oriented.data).resize({ width: w }).webp({ quality: QUALITY, effort: 5 }).toFile(out);
    variants.push({ w, bytes: info.size });
    total += info.size;
  }
  manifest[name] = { width, height, variants };
  console.log(name.padEnd(30), `${width}x${height}`, variants.map((v) => `${v.w}:${Math.round(v.bytes / 1024)}KB`).join(" "));
}
await writeFile("src/ui/media/products-manifest.json", JSON.stringify(manifest, null, 2) + "\n");
console.log(`total served: ${(total / 1024 / 1024).toFixed(2)} MB`);
