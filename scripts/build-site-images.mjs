import { createHash } from "node:crypto";
import { access, mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const source = "public/images";
const output = "public/images/site-webp";
const widths = [256, 768, 1440];
const quality = 85;
const manifest = {};
const files = [];
const conversions = new Map();

for (const entry of await readdir(source, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile() || !/\.(jpe?g|png|webp)$/i.test(entry.name)) continue;
  const file = path.join(entry.parentPath, entry.name);
  const relative = path.relative(source, file).split(path.sep);
  if (["field-covers", "site-webp"].includes(relative[0])) continue;
  files.push({ file, url: "/images/" + relative.map(encodeURIComponent).join("/") });
}
files.sort((a, b) => a.url < b.url ? -1 : a.url > b.url ? 1 : 0);

await mkdir(output, { recursive: true });
for (let offset = 0; offset < files.length; offset += 4) {
  const batch = await Promise.all(files.slice(offset, offset + 4).map(async ({ file, url }) => {
    const bytes = await readFile(file);
    const image = sharp(bytes, { failOn: "error" });
    const { autoOrient, pages } = await image.metadata();
    if (pages > 1) return null;

    const hash = createHash("sha256").update(`webp-${quality}-auto-orient-v2:`).update(bytes)
      .digest("hex").slice(0, 16);
    const sizes = [...new Set(widths.map((width) => Math.min(width, autoOrient.width)))];
    if (!conversions.has(hash)) {
      conversions.set(hash, Promise.all(sizes.map(async (width) => {
        const destination = path.join(output, `${hash}-${width}.webp`);
        const exists = await access(destination).then(() => true, () => false);
        if (!exists) {
          const webp = await image.clone().autoOrient().resize({ width }).webp({ quality }).toBuffer();
          await writeFile(destination, webp);
        }
      })));
    }
    await conversions.get(hash);
    return { url, hash, sizes };
  }));
  for (const entry of batch) {
    if (entry) manifest[entry.url] = { hash: entry.hash, sizes: entry.sizes };
  }
}
const rows = Object.entries(manifest).map(([url, variant]) =>
  `  ${JSON.stringify(url)}: ${JSON.stringify(variant)}`,
);
await writeFile("src/data/site-image-variants.json", "{\n" + rows.join(",\n") + "\n}\n");
