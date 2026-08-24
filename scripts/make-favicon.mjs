import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const mark = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <rect width="512" height="512" rx="96" fill="#111111"/>
  <defs>
    <linearGradient id="g" x1="96" y1="64" x2="400" y2="280" gradientUnits="userSpaceOnUse">
      <stop stop-color="#FFB020"/>
      <stop offset="0.5" stop-color="#FF6A12"/>
      <stop offset="1" stop-color="#E23A10"/>
    </linearGradient>
  </defs>
  <g fill="none" stroke="url(#g)" stroke-width="52" stroke-linecap="round" stroke-linejoin="round">
    <path d="M150 400 V128 H318 L398 232"/>
    <path d="M150 256 H290"/>
    <path d="M356 128 V72 H412 V168"/>
  </g>
</svg>`;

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
    const size = png.meta.width >= 256 ? 0 : png.meta.width;
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size, 0);
    entry.writeUInt8(size, 1);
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

const svg = Buffer.from(mark);

const png16 = await sharp(svg).resize(16, 16).png().toBuffer();
const png32 = await sharp(svg).resize(32, 32).png().toBuffer();
const png48 = await sharp(svg).resize(48, 48).png().toBuffer();
const png180 = await sharp(svg).resize(180, 180).png().toBuffer();
const png192 = await sharp(svg).resize(192, 192).png().toBuffer();
const png512 = await sharp(svg).resize(512, 512).png().toBuffer();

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
writeFileSync(join(root, "public/assets/logo/favicon.svg"), mark.replace('width="512" height="512"', 'width="32" height="32"'));

console.log("Favicon files written");
