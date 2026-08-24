import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = join(root, "public/assets/logo/faza-logo.png");

const { data, info } = await sharp(src).raw().toBuffer({ resolveWithObject: true });
const { width, height, channels } = info;

function sat(r, g, b) {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  return max === 0 ? 0 : (max - min) / max;
}

let minX = width;
let minY = height;
let maxX = 0;
let maxY = 0;

for (let y = 0; y < Math.floor(height * 0.48); y++) {
  for (let x = 0; x < width; x++) {
    const i = (y * width + x) * channels;
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    if (r > 80 && r > g && r > b && sat(r, g, b) > 0.35) {
      if (x < minX) minX = x;
      if (y < minY) minY = y;
      if (x > maxX) maxX = x;
      if (y > maxY) maxY = y;
    }
  }
}

const pad = 28;
minX = Math.max(0, minX - pad);
minY = Math.max(0, minY - pad);
maxX = Math.min(width - 1, maxX + pad);
maxY = Math.min(height - 1, maxY + pad);

const cropW = maxX - minX + 1;
const cropH = maxY - minY + 1;
console.log("icon crop", { minX, minY, cropW, cropH });

const icon = await sharp(src)
  .extract({ left: minX, top: minY, width: cropW, height: cropH })
  .png()
  .toBuffer();

const size = 512;
const fit = Math.round(size * 0.72);
const resized = await sharp(icon)
  .resize(fit, fit, { fit: "contain", background: { r: 17, g: 17, b: 17, alpha: 1 } })
  .png()
  .toBuffer();

const left = Math.round((size - fit) / 2);
const square = await sharp({
  create: { width: size, height: size, channels: 3, background: "#111111" },
})
  .composite([{ input: resized, left, top: left }])
  .png()
  .toBuffer();

function pngToIco(pngs) {
  const count = pngs.length;
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(count, 4);

  const entries = [];
  const images = [];
  let offset = 6 + 16 * count;

  for (const png of pngs) {
    const dim = png.meta.width >= 256 ? 0 : png.meta.width;
    const entry = Buffer.alloc(16);
    entry.writeUInt8(dim, 0);
    entry.writeUInt8(dim, 1);
    entry.writeUInt8(0, 2);
    entry.writeUInt8(0, 3);
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(png.buffer.length, 8);
    entry.writeUInt32LE(offset, 12);
    entries.push(entry);
    images.push(png.buffer);
    offset += png.buffer.length;
  }

  return Buffer.concat([header, ...entries, ...images]);
}

async function resize(px) {
  return sharp(square).resize(px, px).png().toBuffer();
}

const png16 = await resize(16);
const png32 = await resize(32);
const png48 = await resize(48);
const png180 = await resize(180);
const png192 = await resize(192);
const png512 = await resize(512);

const ico = pngToIco([
  { buffer: png16, meta: { width: 16 } },
  { buffer: png32, meta: { width: 32 } },
  { buffer: png48, meta: { width: 48 } },
]);

writeFileSync(join(root, "app/favicon.ico"), ico);
writeFileSync(join(root, "public/favicon.ico"), ico);
writeFileSync(join(root, "app/icon.png"), png32);
writeFileSync(join(root, "app/apple-icon.png"), png180);
writeFileSync(join(root, "public/assets/logo/favicon-32.png"), png32);
writeFileSync(join(root, "public/assets/logo/favicon-192.png"), png192);
writeFileSync(join(root, "public/assets/logo/favicon-512.png"), png512);
writeFileSync(join(root, "public/assets/logo/apple-touch-icon.png"), png180);
writeFileSync(join(root, "public/assets/logo/icon-mark.png"), square);

console.log("Favicon updated from original logo mark");
