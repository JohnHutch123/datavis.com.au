// Builds every logo image the site uses from the source logos in assets/logo/.
// Run after changing a source logo or the wording below:  npm run images
//
//   assets/logo/logo-light-source.png  logo on white  -> header in light mode
//   assets/logo/logo-dark-source.png   logo on grey   -> header in dark mode
//
// The source files have solid backgrounds; this script removes them (keeping
// smooth edges) and writes:
//   public/images/logo-light.png  public/images/logo-dark.png   transparent wordmarks
//
// The browser-tab icon is drawn separately in assets/logo/icon.svg (the logo's
// header wordmark is too wide to read at 16 px), and this script writes:
//   public/favicon.svg            browser tab icon (modern browsers)
//   public/favicon.ico            16, 32 and 48 px tab icon (older browsers, bookmarks)
//   public/apple-touch-icon.png   180x180 iPhone/iPad home-screen icon
//   public/images/icon-512.png    512x512 icon (Android, search results)
//   public/images/og.png          1200x630 link-preview card
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';
import { readFile, writeFile } from 'node:fs/promises';

const here = (p) => fileURLToPath(new URL(p, import.meta.url));
const SRC_LIGHT = here('../assets/logo/logo-light-source.png');
const SRC_DARK = here('../assets/logo/logo-dark-source.png');
const SRC_ICON = here('../assets/logo/icon.svg');
const OUT = (p) => here(`../public/${p}`);

/** Turn the background colour (read from the top-left pixel) into transparency. */
async function removeBackground(file) {
  const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const bg = [data[0], data[1], data[2]];
  for (let i = 0; i < data.length; i += 4) {
    // Alpha = how far the pixel is from the background, relative to how far it could be.
    let a = 0;
    for (let c = 0; c < 3; c++) {
      const v = data[i + c];
      const d = v > bg[c] ? (v - bg[c]) / (255 - bg[c] || 1) : (bg[c] - v) / (bg[c] || 1);
      if (d > a) a = d;
    }
    if (a < 0.04) a = 0;
    if (a === 0) {
      data[i + 3] = 0;
      continue;
    }
    // Recover the logo colour that was blended with the background at the edges.
    for (let c = 0; c < 3; c++) {
      data[i + c] = Math.max(0, Math.min(255, Math.round((data[i + c] - bg[c] * (1 - a)) / a)));
    }
    data[i + 3] = Math.round(a * 255);
  }
  return sharp(data, { raw: info }).png().toBuffer().then((b) => sharp(b).trim({ threshold: 1 }).png().toBuffer());
}

const light = await removeBackground(SRC_LIGHT);
const dark = await removeBackground(SRC_DARK);

// Header wordmarks: 640 px wide (sharp on high-density screens at the header size).
for (const [name, buf] of [['logo-light', light], ['logo-dark', dark]]) {
  const out = await sharp(buf).resize({ width: 640 }).png({ compressionLevel: 9, palette: false }).toFile(OUT(`images/${name}.png`));
  console.log(`images/${name}.png ${out.width}x${out.height}`);
}

// Browser-tab and home-screen icons, from assets/logo/icon.svg.
const iconSvg = await readFile(SRC_ICON);
const iconPng = (size) => sharp(iconSvg, { density: 72 * (size / 32) * 4 }).resize(size, size).png({ compressionLevel: 9 }).toBuffer();
await writeFile(OUT('favicon.svg'), iconSvg);
// favicon.ico: a header plus one PNG per size (supported by every current browser).
const icoSizes = [16, 32, 48];
const pngs = await Promise.all(icoSizes.map(iconPng));
const header = Buffer.alloc(6 + 16 * pngs.length);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(pngs.length, 4);
let offset = header.length;
pngs.forEach((png, i) => {
  const e = 6 + 16 * i;
  header.writeUInt8(icoSizes[i], e);
  header.writeUInt8(icoSizes[i], e + 1);
  header.writeUInt16LE(1, e + 4); // colour planes
  header.writeUInt16LE(32, e + 6); // bits per pixel
  header.writeUInt32LE(png.length, e + 8);
  header.writeUInt32LE(offset, e + 12);
  offset += png.length;
});
await writeFile(OUT('favicon.ico'), Buffer.concat([header, ...pngs]));
// Home-screen icons are square: iOS and Android round the corners themselves.
const squareSvg = Buffer.from(iconSvg.toString().replace(/ rx="[\d.]+"/, ''));
const square = (size) => sharp(squareSvg, { density: 72 * (size / 32) * 2 }).resize(size, size).flatten({ background: '#0001ff' }).png({ compressionLevel: 9 });
await square(180).toFile(OUT('apple-touch-icon.png'));
await square(512).toFile(OUT('images/icon-512.png'));
console.log('favicon.svg, favicon.ico (16/32/48), apple-touch-icon.png 180x180, images/icon-512.png 512x512');

// Link-preview card.
const lines = ['Graphics, simulation and', 'engineering software'];
const chips = ['Vulkan', 'MuJoCo', 'Delphi', 'Robotics', 'Motorsport', 'Mining'];
const font = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif";
let x = 96;
const chipSvg = chips
  .map((c) => {
    const w = 28 + c.length * 13.5;
    const s =
      `<g transform="translate(${x},468)"><rect width="${w}" height="44" rx="22" fill="#1c2538" stroke="#263049"/>` +
      `<text x="${w / 2}" y="29" text-anchor="middle" font-family="${font}" font-size="21" fill="#c9d2e3">${c}</text></g>`;
    x += w + 12;
    return s;
  })
  .join('');
const card = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs>
    <radialGradient id="a" cx="15%" cy="0%" r="70%"><stop offset="0" stop-color="#4cc2ff" stop-opacity=".28"/><stop offset="1" stop-color="#4cc2ff" stop-opacity="0"/></radialGradient>
    <radialGradient id="b" cx="95%" cy="15%" r="60%"><stop offset="0" stop-color="#8b7bff" stop-opacity=".26"/><stop offset="1" stop-color="#8b7bff" stop-opacity="0"/></radialGradient>
    <linearGradient id="t" x1="0" x2="1"><stop offset="0" stop-color="#4cc2ff"/><stop offset="1" stop-color="#8b7bff"/></linearGradient>
  </defs>
  <rect width="1200" height="630" fill="#0b0f17"/>
  <rect width="1200" height="630" fill="url(#a)"/>
  <rect width="1200" height="630" fill="url(#b)"/>
  <text x="96" y="310" font-family="${font}" font-size="64" font-weight="700" fill="url(#t)">${lines[0]}</text>
  <text x="96" y="390" font-family="${font}" font-size="64" font-weight="700" fill="#e6eaf2">${lines[1]}</text>
  ${chipSvg}
  <text x="1104" y="566" text-anchor="end" font-family="${font}" font-size="24" fill="#9aa5ba">www.datavis.com.au · Pty Ltd</text>
  <rect x="0" y="622" width="1200" height="8" fill="url(#t)"/>
</svg>`;
// Logo panel: the light logo on a white rounded card, as the brand was designed.
const logoW = 380;
const logoImg = await sharp(light).resize({ width: logoW }).toBuffer();
const logoH = (await sharp(logoImg).metadata()).height ?? 85;
const panel = await sharp({
  create: { width: logoW + 56, height: logoH + 40, channels: 4, background: { r: 255, g: 255, b: 255, alpha: 1 } },
})
  .composite([
    { input: logoImg, left: 28, top: 20 },
    // Round the panel's corners.
    {
      input: Buffer.from(`<svg width="${logoW + 56}" height="${logoH + 40}"><rect width="100%" height="100%" rx="18" fill="#fff"/></svg>`),
      blend: 'dest-in',
    },
  ])
  .png()
  .toBuffer();
await sharp(Buffer.from(card)).composite([{ input: panel, left: 96, top: 72 }]).png().toFile(OUT('images/og.png'));
console.log('images/og.png 1200x630');
