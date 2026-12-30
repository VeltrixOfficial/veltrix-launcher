import Link from "next/link";
import type { ReactNode } from "react";

function inline(text: string): ReactNode[] {
  return text.split(/(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    if (part.startsWith("`")) return <code key={i}>{part.slice(1, -1)}</code>;
    if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      return link[2].startsWith("/") ? (
        <Link key={i} href={link[2]}>{link[1]}</Link>
      ) : (
        <a key={i} href={link[2]} rel="noreferrer">{link[1]}</a>
      );
    }
    return part;
  });
}

const cells = (line: string) => line.replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
const special = /^(#{2,3} |```|\||> |- |\d+\. |!\[)/;

export function Markdown({ source, english = false }: { source: string; english?: boolean }) {
  const lines = source.split(/\r?\n/);
  const out: ReactNode[] = [];
  let i = 0;
  const take = (test: RegExp) => {
    const found: string[] = [];
    while (i < lines.length && test.test(lines[i])) found.push(lines[i++]);
    return found;
  };

  while (i < lines.length) {
    const line = lines[i];
    const key = i;
    if (!line.trim()) {
      i++;
    } else if (line.startsWith("```")) {
      i++;
      const code: string[] = [];
      while (i < lines.length && !lines[i].startsWith("```")) code.push(lines[i++]);
      i++;
      out.push(<pre key={key}><code>{code.join("\n")}</code></pre>);
    } else if (/^#{2,3} /.test(line)) {
      const Tag = line.startsWith("###") ? "h3" : "h2";
      out.push(<Tag key={key}>{inline(line.replace(/^#+ /, ""))}</Tag>);
      i++;
    } else if (line.startsWith("|")) {
      const [head, , ...rows] = take(/^\|/);
      out.push(
        <div key={key} className="table-wrap">
          <table>
            <thead><tr>{cells(head).map((c, n) => <th key={n}>{inline(c)}</th>)}</tr></thead>
            <tbody>
              {rows.map((r, n) => <tr key={n}>{cells(r).map((c, m) => <td key={m}>{inline(c)}</td>)}</tr>)}
            </tbody>
          </table>
        </div>,
      );
    } else if (line.startsWith(">")) {
      const quote = take(/^>/).map((l) => l.replace(/^>\s?/, ""));
      const kind = quote[0]?.match(/^\[!(WARNING|NOTE)\]/)?.[1];
      if (kind) quote.shift();
      out.push(
        <aside key={key} className={kind === "WARNING" ? "callout callout-warn" : "callout"}>
          <b>{kind === "WARNING" ? (english ? "Warning" : "Внимание") : (english ? "Note" : "Заметка")}</b>
          <p>{inline(quote.join(" "))}</p>
        </aside>,
      );
    } else if (line.startsWith("- ")) {
      out.push(<ul key={key}>{take(/^- /).map((l, n) => <li key={n}>{inline(l.slice(2))}</li>)}</ul>);
    } else if (/^\d+\. /.test(line)) {
      out.push(<ol key={key}>{take(/^\d+\. /).map((l, n) => <li key={n}>{inline(l.replace(/^\d+\. /, ""))}</li>)}</ol>);
    } else if (line.startsWith("![")) {
      const image = line.match(/^!\[([^\]]*)\]\(([^)]+)\)/);
      if (image) out.push(<img key={key} src={image[2].startsWith("/") ? (process.env.NEXT_PUBLIC_BASE_PATH || "") + image[2] : image[2]} alt={image[1]} loading="lazy" />);
      i++;
    } else {
      const text = [lines[i++]];
      while (i < lines.length && lines[i].trim() && !special.test(lines[i])) text.push(lines[i++]);
      out.push(<p key={key}>{inline(text.join(" "))}</p>);
    }
  }
  return <div className="prose">{out}</div>;
}
