// 원본 선화를 flood fill 해 캐릭터별 채색 스프라이트를 만든다.
// 사용: node scripts/crowd/colorize.mjs [--only c01]
import { readFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { floodFill, dilate } from "./fill.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const SOURCE = path.join(root, "public/images/profile-illustration.webp");
const OUT_DIR = path.join(root, "public/images/crowd");
const PREVIEW = path.join(root, "scratch/crowd-preview.png");

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));

const onlyIdx = process.argv.indexOf("--only");
const only = onlyIdx >= 0 ? process.argv[onlyIdx + 1] : null;

const config = JSON.parse(
  await readFile(path.join(root, "scripts/crowd/characters.json"), "utf8"),
);
const characters = config.characters.filter((c) => !only || c.id === only);
if (only && characters.length === 0) {
  console.error(`캐릭터 없음: ${only}`);
  process.exit(1);
}

const { data, info } = await sharp(SOURCE)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });
const { width, height } = info;

const gray = new Uint8Array(width * height);
for (let i = 0; i < gray.length; i++) {
  const o = i * 4;
  gray[i] = Math.round(0.299 * data[o] + 0.587 * data[o + 1] + 0.114 * data[o + 2]);
}

await mkdir(OUT_DIR, { recursive: true });
await mkdir(path.dirname(PREVIEW), { recursive: true });

const preview = Buffer.from(data);

for (const ch of characters) {
  const [bx, by, bw, bh] = ch.bbox;
  const color = new Uint8Array(width * height * 3);
  const filled = new Uint8Array(width * height);

  for (const fill of ch.fills) {
    const rgb = hex(config.palette[fill.color]);
    const mask = dilate(
      floodFill(gray, width, height, fill.seed, ch.bbox, config.threshold, ch.walls ?? []),
      width,
      height,
      ch.bbox,
    );
    for (let i = 0; i < mask.length; i++) {
      if (!mask[i]) continue;
      filled[i] = 1;
      color.set(rgb, i * 3);
    }
  }

  const sprite = Buffer.alloc(bw * bh * 4);
  for (let y = 0; y < bh; y++) {
    for (let x = 0; x < bw; x++) {
      const src = (by + y) * width + bx + x;
      if (!filled[src]) continue;
      const dst = (y * bw + x) * 4;
      sprite[dst] = color[src * 3];
      sprite[dst + 1] = color[src * 3 + 1];
      sprite[dst + 2] = color[src * 3 + 2];
      sprite[dst + 3] = 255;
      // 미리보기: 원본 x 색 multiply
      const p = src * 4;
      for (let k = 0; k < 3; k++) preview[p + k] = Math.round((data[p + k] * color[src * 3 + k]) / 255);
    }
  }

  await sharp(sprite, { raw: { width: bw, height: bh, channels: 4 } })
    .webp({ quality: 90, alphaQuality: 100 })
    .toFile(path.join(OUT_DIR, `${ch.id}.webp`));
  console.log(`${ch.id}: ${bw}x${bh}`);
}

await sharp(preview, { raw: { width, height, channels: 4 } }).png().toFile(PREVIEW);
console.log(`preview: ${path.relative(root, PREVIEW)}`);
