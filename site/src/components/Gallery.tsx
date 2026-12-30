"use client";

import { Maximize2, X } from "lucide-react";
import { useRef, useState } from "react";
import { gallery } from "@/config/site.config";
import { Card } from "./ui";

export function Gallery({ english = false }: { english?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState<(typeof gallery)[number] | null>(null);
  const available = gallery.filter(item => item.src).map((item, i) => ({...item, title: english && i === 0 ? "Home screen · Festive interface 0.9.3 Beta (Russian UI)" : item.title}));
  return (
    <>
      <div className={available.length === 1 ? "mx-auto max-w-4xl" : "grid gap-6 sm:grid-cols-2"}>
        {available.map((item) => (
          <Card key={item.title} texture className="p-3">
            <button type="button" className="shot" onClick={() => {
              setCurrent(item);
              dialog.current?.showModal();
            }} aria-label={`${english ? "Open" : "Открыть"}: ${item.title}`}>
              <img src={item.src} alt={item.title} loading="lazy" />
              <span className="shot-zoom"><Maximize2 size={16} /></span>
            </button>
            <p className="mono mt-3 text-sm">{item.title}</p>
          </Card>
        ))}
      </div>
      <dialog ref={dialog} className="lightbox" aria-label={english ? "Launcher screenshot" : "Скриншот лаунчера"} onClick={() => dialog.current?.close()}>
        <button type="button" className="icon-btn ml-auto" aria-label={english ? "Close" : "Закрыть"}><X size={18} /></button>
        {current && <img src={current.src} alt={current.title} />}
      </dialog>
    </>
  );
}
