import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import sharp from "sharp";

const root = "public/images/saha";
const output = "public/images/field-covers";
await mkdir(output, { recursive: true });
const covers = {};
for (const entry of await readdir(root, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  const dir = root + "/" + entry.name;
  const files = await readdir(dir);
  if (!files.includes("siralama.json")) continue;
  const order = JSON.parse(await readFile(dir + "/siralama.json", "utf8"));
  const first = order.find(name => files.includes(name) && /\.(jpe?g|png|webp)$/i.test(name));
  if (!first) continue;
  const input = await readFile(dir + "/" + first);
  const image = sharp(input).autoOrient();
  const { width } = (await image.metadata()).autoOrient;
  const variants = [];
  for (const size of [...new Set([Math.min(width, 640), Math.min(width, 1440)])]) {
    const bytes = await image.clone().resize({ width: size }).webp({ quality: 85 }).toBuffer();
    const hash = createHash("sha256").update(bytes).digest("hex").slice(0, 12);
    const file = entry.name + "-" + hash + ".webp";
    await writeFile(output + "/" + file, bytes);
    variants.push({ width: size, src: "/images/field-covers/" + file });
  }
  covers["/images/saha/" + entry.name + "/" + encodeURIComponent(first)] = variants;
}
await writeFile("src/data/field-covers.json", JSON.stringify(covers, null, 2) + "\n");
