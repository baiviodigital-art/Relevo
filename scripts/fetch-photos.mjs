// Descarga las fotos provisionales de Unsplash a public/images/<key>.jpg
// Uso: npm run photos
import { mkdir, writeFile, readFile } from "node:fs/promises";
import { existsSync } from "node:fs";

const src = await readFile(new URL("../src/data/photos.ts", import.meta.url), "utf8");
const entries = [...src.matchAll(/key: "([^"]+)", id: "([^"]+)"/g)].map(([, key, id]) => ({ key, id }));
const dir = new URL("../public/images/", import.meta.url);
await mkdir(dir, { recursive: true });

let ok = 0;
for (const { key, id } of entries) {
  const out = new URL(`${key}.jpg`, dir);
  if (existsSync(out)) {
    console.log(`= ${key} (ya existe)`);
    ok++;
    continue;
  }
  try {
    const res = await fetch(`https://unsplash.com/photos/${id}/download?w=2400`, { redirect: "follow" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    await writeFile(out, Buffer.from(await res.arrayBuffer()));
    console.log(`✓ ${key} ← ${id}`);
    ok++;
  } catch (e) {
    console.log(`✗ ${key} ← ${id}: ${e.message}`);
  }
}
console.log(`${ok}/${entries.length} fotos disponibles en public/images/`);
