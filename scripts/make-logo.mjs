import sharp from "sharp";

const input = "public/images/logo-original.webp";
const output = "public/images/logo.png";

const trimmed = sharp(input).trim({ threshold: 14 });
const meta = await trimmed.metadata();
const { data, info } = await trimmed
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

const { width, height, channels } = info;
const bg = [data[0], data[1], data[2]];

for (let i = 0; i < data.length; i += channels) {
  const r = data[i];
  const g = data[i + 1];
  const b = data[i + 2];
  const dr = Math.abs(r - bg[0]);
  const dg = Math.abs(g - bg[1]);
  const db = Math.abs(b - bg[2]);
  const a = Math.max(dr, dg, db) / 255;

  if (a < 0.06) {
    data[i + 3] = 0;
  } else if (a >= 0.72) {
    data[i + 3] = 255;
  } else {
    data[i + 3] = Math.round(a * 255);
    const inv = 1 - a;
    data[i] = Math.max(0, Math.min(255, Math.round((r - inv * bg[0]) / a)));
    data[i + 1] = Math.max(0, Math.min(255, Math.round((g - inv * bg[1]) / a)));
    data[i + 2] = Math.max(0, Math.min(255, Math.round((b - inv * bg[2]) / a)));
  }
}

await sharp(data, { raw: { width, height, channels } }).png().toFile(output);

console.log(`source: ${meta.width}x${meta.height}`);
console.log(`wrote ${output}: ${width}x${height}`);
