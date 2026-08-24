import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = join(root, "public/assets/logo/faza-logo.png");

const { data, info } = await sharp(src)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

const { width, height, channels } = info;
const pixels = new Uint8Array(data);

function saturation(r, g, b) {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  return max === 0 ? 0 : (max - min) / max;
}

function luminance(r, g, b) {
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function process(mode) {
  const out = new Uint8Array(pixels);
  for (let i = 0; i < out.length; i += channels) {
    const r = out[i];
    const g = out[i + 1];
    const b = out[i + 2];
    const lum = luminance(r, g, b);
    const sat = saturation(r, g, b);

    if (lum < 22) {
      out[i + 3] = 0;
      continue;
    }

    const isWordmark = sat < 0.14 && lum > 90;
    if (isWordmark) {
      const t = Math.min(1, Math.max(0, (lum - 90) / 140));
      if (mode === "dark") {
        out[i] = 22;
        out[i + 1] = 28;
        out[i + 2] = 36;
      } else {
        out[i] = 255;
        out[i + 1] = 255;
        out[i + 2] = 255;
      }
      out[i + 3] = Math.round(t * 255);
      continue;
    }

    out[i + 3] = lum > 36 ? 255 : Math.round((lum / 36) * 255);
  }
  return out;
}

async function trimAndSave(raw, dest) {
  const png = await sharp(raw, { raw: { width, height, channels: 4 } })
    .png()
    .trim({ threshold: 8 })
    .toBuffer();
  writeFileSync(dest, png);
  const meta = await sharp(png).metadata();
  console.log(dest.replace(root + "/", ""), meta.width, "x", meta.height);
}

await trimAndSave(process("dark"), join(root, "public/assets/logo/logo-dark.png"));
await trimAndSave(process("light"), join(root, "public/assets/logo/logo-light.png"));
