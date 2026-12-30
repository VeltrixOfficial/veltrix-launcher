"use client";

import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import type { Doc } from "@/lib/docs";
import { Markdown } from "./Markdown";
import { Card } from "./ui";

export function DocsView({ docs, english = false }: { docs: Doc[]; english?: boolean }) {
  const [active, setActive] = useState(docs[0]?.id ?? "");
  const [query, setQuery] = useState("");

  useEffect(() => {
    const sync = () => {
      const id = window.location.hash.split("#").pop();
      if (docs.some((d) => d.id === id)) setActive(id!);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [docs]);

  const needle = query.trim().toLowerCase();
  const found = docs.filter((d) => !needle || `${d.title}\n${d.body}`.toLowerCase().includes(needle));
  const doc = found.find((d) => d.id === active) ?? found[0];

  return (
    <div className="wrap grid gap-8 py-10 md:grid-cols-[240px_minmax(0,1fr)]">
      <aside>
        <label className="search">
          <Search size={16} />
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={english ? "Search" : "Поиск"} aria-label={english ? "Search documentation" : "Поиск по документации"} />
        </label>
        <nav className="mt-4 flex flex-col gap-1">
          {found.map((d) => (
            <button
              key={d.id}
              type="button"
              className="doc-link"
              aria-current={doc?.id === d.id ? "page" : undefined}
              onClick={() => {
                setActive(d.id);
                window.history.replaceState(null, "", `#${d.id}`);
              }}
            >
              {d.title}
            </button>
          ))}
        </nav>
      </aside>
      <Card className="min-w-0 p-6 md:p-10">
        {doc ? (
          <>
            <h2 className="pixel mb-6 text-3xl">{doc.title}</h2>
            <Markdown source={doc.body} english={english} />
          </>
        ) : (
          <p className="muted">{english ? "No results. Try a different query." : "Ничего не найдено. Попробуйте другой запрос."}</p>
        )}
      </Card>
    </div>
  );
}
