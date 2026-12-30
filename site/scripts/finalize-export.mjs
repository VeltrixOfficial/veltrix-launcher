import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const f = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(f);
    else if (f.endsWith(".html")) {
      const html = await readFile(f, "utf8");
      await writeFile(f, html.replace(/<html lang="ru"/, '<html lang="en"'));
    }
  }
}
await writeFile("out/.nojekyll", "");
await walk("out/en");
