// Pre-generates every photo in public/images at the widths the site asks for,
// so pages serve ready-made static files instead of resizing on each request.
// Output: public/images/opt/<name>-<width>.webp (existing files are skipped).
// Keep WIDTHS in sync with src/lib/image-loader.ts and next.config.ts.
import { mkdir, readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const WIDTHS = [128, 256, 384, 640, 828, 1080, 1440, 1920];
const SRC_DIR = "public/images";
const OUT_DIR = "public/images/opt";
const QUALITY = 78;

await mkdir(OUT_DIR, { recursive: true });

const files = (await readdir(SRC_DIR)).filter((file) =>
  /\.(webp|png|jpe?g)$/i.test(file),
);

let made = 0;
for (const file of files) {
  const input = path.join(SRC_DIR, file);
  const name = file.replace(/\.[^.]+$/, "");
  for (const width of WIDTHS) {
    const output = path.join(OUT_DIR, `${name}-${width}.webp`);
    const exists = await stat(output).then(
      () => true,
      () => false,
    );
    if (exists) continue;
    await sharp(input)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: QUALITY, effort: 5 })
      .toFile(output);
    made += 1;
  }
}

console.log(`optimize-images: ${made} new file(s) in ${OUT_DIR}`);
