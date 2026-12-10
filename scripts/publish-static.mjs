import { cp, mkdir, readdir, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const output = path.join(root, "out");

const entries = await readdir(output);
const generatedNames = new Set([
  "_next", "docs", "india", "world", "business", "climate", "technology",
  "story", "404.html", "index.html", "favicon.ico", "robots.txt",
  "sitemap.xml", "opengraph-image.png", "twitter-image.png",
  "icon.svg"
]);

for (const name of generatedNames) {
  await rm(path.join(root, name), { recursive: true, force: true });
}

for (const name of entries) {
  const source = path.join(output, name);
  const destination = path.join(root, name);
  const info = await stat(source);
  if (info.isDirectory()) {
    await cp(source, destination, { recursive: true });
  } else {
    await cp(source, destination);
  }
}

await mkdir(root, { recursive: true });
await writeFile(path.join(root, ".nojekyll"), "");
console.log(`Published ${entries.length} static output entries to the repository root.`);
