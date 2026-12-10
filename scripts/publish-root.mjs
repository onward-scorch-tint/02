import { mkdir, readFile, writeFile } from "node:fs/promises";

const builtHtml = await readFile(new URL("../docs/index.html", import.meta.url), "utf8");
const rootHtml = builtHtml
  .replaceAll("./assets/", "./docs/assets/")
  .replaceAll("./forma-mark.svg", "./docs/forma-mark.svg");

await mkdir(new URL("../docs/", import.meta.url), { recursive: true });
await writeFile(new URL("../docs/.nojekyll", import.meta.url), "");
await writeFile(new URL("../index.html", import.meta.url), rootHtml);
console.log("Published the compiled entry point at the repository root.");
