// One-off: node scripts/generate-icons.mjs  (uses sharp, which ships with Next)
import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const BONE = "#FAF7F2", INK = "#3D332A", PEACH = "#ECCEAB";

// scale = fraction of canvas used by the monogram block (maskable keeps within 80% safe zone)
const svg = (size, scale) => {
  const fs = size * 0.40 * scale;
  const cx = size / 2;
  const base = size / 2 + fs * 0.34;
  const lineY = base + fs * 0.14;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <rect width="${size}" height="${size}" fill="${BONE}"/>
  <circle cx="${cx}" cy="${size / 2}" r="${size * 0.36 * scale}" fill="${PEACH}" opacity="0.55"/>
  <text x="${cx}" y="${base}" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="700" font-size="${fs}" letter-spacing="${-fs * 0.04}" fill="${INK}">VM</text>
  <rect x="${cx - fs * 0.5}" y="${lineY}" width="${fs}" height="${Math.max(2, fs * 0.04)}" rx="${fs * 0.02}" fill="${INK}"/>
</svg>`;
};

await mkdir("public/icons", { recursive: true });
const out = [
  ["icon-192.png", 192, 1],
  ["icon-512.png", 512, 1],
  ["icon-maskable-512.png", 512, 0.78],
  ["apple-touch-icon.png", 180, 1],
];
for (const [name, size, scale] of out) {
  await sharp(Buffer.from(svg(size, scale))).png().toFile(`public/icons/${name}`);
  console.log("wrote", name);
}
