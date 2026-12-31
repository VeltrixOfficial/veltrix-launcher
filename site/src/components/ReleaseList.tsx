"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { categoryLabels, formatDate, type Category, type Release } from "@/lib/releases";
import { Card } from "./ui";

const categories = Object.keys(categoryLabels) as Category[];
const categoryLabelsRu: Record<Category, string> = { new: "Новое", improvements: "Улучшения", fixes: "Исправления" };

export function ReleaseList({ releases, filters = false, english = false }: { releases: Release[]; filters?: boolean; english?: boolean }) {
  const labels = english ? categoryLabels : categoryLabelsRu;
  const [filter, setFilter] = useState<Category | "all">("all");
  const [open, setOpen] = useState<string | null>(null);
  const visible = releases.filter((r) => filter === "all" || r.changes[filter]?.length);

  return (
    <div>
      {filters && releases.some(r => Object.keys(r.changes).length > 0) && (
        <div className="mb-8 flex flex-wrap gap-2">
          {(["all", ...categories] as const).map((c) => (
            <button key={c} type="button" className="chip chip-btn" aria-pressed={filter === c} onClick={() => setFilter(c)}>
              {c === "all" ? (english ? "All" : "Все") : labels[c]}
            </button>
          ))}
        </div>
      )}
      {!visible.length && <p className="muted">{english ? "No entries have been published in this category yet." : "Пока нет опубликованных записей в этой категории."}</p>}
      <div className="flex flex-col gap-6">
        {visible.map((release) => {
          const shown = open === release.version;
          const present = categories.filter((c) => release.changes[c]?.length && (filter === "all" || filter === c));
          return (
            <Card key={release.version} id={`v${release.version}`} className="p-5 md:p-7">
              <div className="grid gap-4 md:grid-cols-[180px_1fr_auto] md:items-start">
                <div>
                  <p className="pixel text-3xl">v{release.version}</p>
                  {release.date && <p className="mono muted text-xs">{formatDate(release.date, english)}</p>}
                </div>
                <div>
                  <p>{release.summary}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {present.length ? (
                      present.map((c) => <span key={c} className="chip">{labels[c]}</span>)
                    ) : (
                      <span className="chip">{english ? "Beta" : "Бета"}</span>
                    )}
                  </div>
                </div>
                {present.length > 0 && <button type="button" className="btn btn-ghost btn-sm" aria-expanded={shown} onClick={() => setOpen(shown ? null : release.version)}>
                  {english ? "Details" : "Подробнее"} <ChevronDown size={16} className={shown ? "rotate-180" : ""} />
                </button>}
              </div>
              {shown && (
                <div className="details-body mt-5">
                  {present.length ? (
                    present.map((c) => (
                      <div key={c} className="mb-3">
                        <p className="pixel">{labels[c]}</p>
                        <ul className="blocks mt-2">{release.changes[c]!.map((t) => <li key={t}>{t}</li>)}</ul>
                      </div>
                    ))
                  ) : (
                    <p className="muted text-sm">{english ? "The detailed changelog has not been published yet." : "Подробный список изменений ещё не опубликован."}</p>
                  )}
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}
