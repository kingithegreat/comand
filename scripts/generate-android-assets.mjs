// Builds the source art that @capacitor/assets turns into every Android
// mipmap / adaptive-icon / splash density. Derived from public/icon-512.svg
// so the launcher icon matches the PWA icon exactly.
//   node scripts/generate-android-assets.mjs
//   npx @capacitor/assets generate --android --assetPath resources
import sharp from 'sharp';
import { readFileSync, mkdirSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const out = resolve(root, 'resources');
mkdirSync(out, { recursive: true });
const BG = '#09090b';

const full = readFileSync(resolve(root, 'public', 'icon-512.svg'), 'utf8');
// Foreground layer: the reticle + brackets only (drop the backdrop rect, grid and glow).
const fg = full
  .replace(/<rect width="512" height="512" fill="url\(#bg\)"\/>/, '')
  .replace(/<g opacity="0\.07"[\s\S]*?<\/g>/, '')
  .replace(/<circle cx="256" cy="256" r="200" fill="url\(#glow\)"\/>/, '');
// Background layer: backdrop + grid + glow only.
const bg = full.replace(/<g fill="none" stroke="#fbbf24" stroke-width="10"[\s\S]*<\/svg>/, '</svg>');

const square = (svg, size) => sharp(Buffer.from(svg)).resize(size, size).png();

async function main() {
  // Legacy / round launcher icon: full-bleed art.
  await square(full, 1024).toFile(resolve(out, 'icon-only.png'));
  await square(bg, 1024).toFile(resolve(out, 'icon-background.png'));
  // Adaptive foreground: art scaled to 78% so the corner brackets stay inside
  // the 66% circular safe zone used by round launcher masks.
  const fgArt = await square(fg, 800).toBuffer();
  await sharp({ create: { width: 1024, height: 1024, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([{ input: fgArt, gravity: 'center' }]).png().toFile(resolve(out, 'icon-foreground.png'));
  // Splash: centred reticle on the game background (dark + "light" are the same; the game is dark-only).
  const logo = await square(fg, 900).toBuffer();
  for (const name of ['splash.png', 'splash-dark.png']) {
    await sharp({ create: { width: 2732, height: 2732, channels: 3, background: BG } })
      .composite([{ input: logo, gravity: 'center' }]).png().toFile(resolve(out, name));
  }
  console.log('resources/ written');
}
main();
