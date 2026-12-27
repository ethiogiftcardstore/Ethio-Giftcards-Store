// Run in your website folder:  npm i sharp  &&  node optimize-images.mjs
// Makes a .webp next to every PNG/JPG in /assets (originals are kept).
import { readdir } from "node:fs/promises";
import sharp from "sharp";
for (const f of await readdir("assets")) {
  if (!/\.(png|jpe?g)$/i.test(f)) continue;
  const out = "assets/" + f.replace(/\.(png|jpe?g)$/i, ".webp");
  await sharp("assets/" + f).rotate()
    .resize({ width: /poster/.test(f) ? 1600 : 800, withoutEnlargement: true })
    .webp({ quality: 80 }).toFile(out);
  console.log(out);
}
