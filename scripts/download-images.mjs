// Copies every Framer-hosted image used in src/ into public/images and records the
// mapping in src/data/image-map.json, so the site no longer depends on Framer's CDN.
// Usage: npm run images
import { mkdir, readdir, readFile, writeFile, access } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const srcDir = path.join(root, "src");
const outDir = path.join(root, "public", "images");
const mapFile = path.join(srcDir, "data", "image-map.json");

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else if (/\.(tsx?|json)$/.test(entry.name) && full !== mapFile) yield full;
  }
}

const urls = new Set();
for await (const file of walk(srcDir)) {
  const text = await readFile(file, "utf8");
  for (const m of text.matchAll(/https:\/\/framerusercontent\.com\/images\/[A-Za-z0-9]+\.(?:png|jpe?g|webp|svg)/g)) urls.add(m[0]);
  // Project images are written as img("<id>.png") in src/data/projects.ts
  for (const m of text.matchAll(/(?:img|IMG)\("([A-Za-z0-9]+\.(?:png|jpe?g|webp|svg))"\)/g))
    urls.add(`https://framerusercontent.com/images/${m[1]}`);
}

await mkdir(outDir, { recursive: true });
const map = JSON.parse(await readFile(mapFile, "utf8").catch(() => "{}"));
let ok = 0;
let failed = 0;

for (const url of urls) {
  const name = url.split("/").pop();
  const dest = path.join(outDir, name);
  try {
    await access(dest);
  } catch {
    const res = await fetch(url);
    if (!res.ok) {
      console.warn(`✗ ${url} (${res.status})`);
      failed++;
      continue;
    }
    await writeFile(dest, Buffer.from(await res.arrayBuffer()));
  }
  map[url] = `/images/${name}`;
  ok++;
}

await writeFile(mapFile, JSON.stringify(map, null, 2) + "\n");
console.log(`Saved ${ok} images to public/images${failed ? `, ${failed} failed` : ""}.`);
