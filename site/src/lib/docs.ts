import { readFileSync } from "node:fs";
import path from "node:path";

export type Doc = { id: string; title: string; body: string };

/** Разделы в docs.md начинаются со строки "# Название {id}" */
export function getDocs(english = false): Doc[] {
  const source = readFileSync(path.join(process.cwd(), english ? "src/content/docs.en.md" : "src/content/docs.md"), "utf8");
  return source
    .split(/^# /m)
    .filter((part) => part.trim())
    .map((part) => {
      const [head, ...rest] = part.split("\n");
      const match = head.match(/^(.*?)\s*\{([\w-]+)\}\s*$/);
      const id = match?.[2] ?? head.trim();
      return { id, title: match?.[1] ?? head.trim(), body: rest.join("\n").trim() };
    });
}
