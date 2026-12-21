// Exporte tous les formats du logo depuis brand/logo-geometry.json : npm run brand:export
import { mkdir, readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";

const { paths, lockups } = JSON.parse(await readFile("brand/logo-geometry.json", "utf8"));
const GOLD = "#b49057", INK = "#1f1c18", IVORY = "#f6f5f1", WHITE = "#ffffff";

const body = (v, color) =>
  `<g fill="${color}" fill-rule="evenodd">${lockups[v].parts.map((p) => `<path${p.transform ? ` transform="${p.transform}"` : ""} d="${paths[p.path]}"/>`).join("")}</g>`;
const box = (v) => lockups[v].viewBox.split(" ").map(Number);
const svg = (v, color) => {
  const [, , w, h] = box(v);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${lockups[v].viewBox}" width="${w}" height="${h}" role="img" aria-label="Must Construction"><title>Must Construction</title>${body(v, color)}</svg>\n`;
};
/** Logo centré sur un fond W×H ; `fill` = part du cadre occupée au maximum. */
const canvas = (v, color, bg, W, H, fill, radius = 0) => {
  const [x, y, w, h] = box(v);
  const s = Math.min((W * fill) / w, (H * fill) / h);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${bg ? `<rect width="${W}" height="${H}" rx="${radius}" fill="${bg}"/>` : ""}<g transform="translate(${(W - w * s) / 2 - x * s} ${(H - h * s) / 2 - y * s}) scale(${s})">${body(v, color)}</g></svg>\n`;
};
const png = (s) => sharp(Buffer.from(s)).png({ compressionLevel: 9 }).toBuffer();
const pngAt = (v, color, width) => {
  const [, , w] = box(v);
  return sharp(Buffer.from(svg(v, color)), { density: (72 * width) / w }).resize({ width }).png({ compressionLevel: 9 }).toBuffer();
};

for (const d of ["brand/svg", "brand/png", "brand/social", "public"]) await mkdir(d, { recursive: true });

for (const v of ["stacked", "horizontal", "mark"])
  for (const [name, color] of Object.entries({ gold: GOLD, ink: INK, white: WHITE })) {
    await writeFile(`brand/svg/logo-${v}-${name}.svg`, svg(v, color));
    await writeFile(`brand/png/logo-${v}-${name}.png`, await pngAt(v, color, 2000));
  }

await writeFile("brand/social/avatar-ivory-1080.png", await png(canvas("mark", GOLD, IVORY, 1080, 1080, 0.56)));
await writeFile("brand/social/avatar-ink-1080.png", await png(canvas("mark", GOLD, INK, 1080, 1080, 0.56)));
await writeFile("brand/social/logo-ivory-2048.jpg", await sharp(Buffer.from(canvas("stacked", GOLD, IVORY, 2048, 2048, 0.62))).jpeg({ quality: 95, chromaSubsampling: "4:4:4" }).toBuffer());

// Site : icônes attendues à la racine
// Onglet du navigateur : variante "icon" sans les traits fins du toit, illisibles à 16 px
const tile = (size, fill, r = 0, v = "mark") => png(canvas(v, GOLD, INK, size, size, fill, r));
await writeFile("public/icon.svg", canvas("icon", GOLD, INK, 64, 64, 0.76, 10));
await writeFile("public/apple-touch-icon.png", await tile(180, 0.68));
await writeFile("public/icon-192.png", await tile(192, 0.72));
await writeFile("public/icon-512.png", await tile(512, 0.72));
await writeFile("public/icon-maskable-512.png", await tile(512, 0.54));
await writeFile("public/og.png", await png(canvas("horizontal", GOLD, IVORY, 1200, 630, 0.66)));

const sizes = [16, 32, 48];
const imgs = await Promise.all(sizes.map((s) => tile(s, s === 16 ? 0.86 : 0.78, s * 0.14, "icon")));
const head = Buffer.alloc(6 + 16 * sizes.length);
head.writeUInt16LE(1, 2);
head.writeUInt16LE(sizes.length, 4);
let offset = head.length;
imgs.forEach((b, i) => {
  const o = 6 + 16 * i;
  head.writeUInt8(sizes[i], o);
  head.writeUInt8(sizes[i], o + 1);
  head.writeUInt16LE(1, o + 4);
  head.writeUInt16LE(32, o + 6);
  head.writeUInt32LE(b.length, o + 8);
  head.writeUInt32LE(offset, o + 12);
  offset += b.length;
});
await writeFile("public/favicon.ico", Buffer.concat([head, ...imgs]));

const icon = (src, size, purpose) => ({ src, sizes: `${size}x${size}`, type: "image/png", purpose });
await writeFile("public/site.webmanifest", JSON.stringify({
  name: "Must Construction", short_name: "Must", lang: "fr", start_url: "/", display: "standalone",
  background_color: IVORY, theme_color: IVORY,
  icons: [icon("/icon-192.png", 192, "any"), icon("/icon-512.png", 512, "any"), icon("/icon-maskable-512.png", 512, "maskable")],
}, null, 2) + "\n");
console.log("Logo exporté dans brand/ et public/");
