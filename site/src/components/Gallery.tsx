"use client";

import { Maximize2, X } from "lucide-react";
import { useRef, useState } from "react";
import { gallery } from "@/config/site.config";
import { Card } from "./ui";

export function Gallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState<(typeof gallery)[number] | null>(null);
  const available = gallery.filter(item => item.src);
  return (
    <>
      <div className={available.length === 1 ? "mx-auto max-w-4xl" : "grid gap-6 sm:grid-cols-2"}>
        {available.map((item) => (
          <Card key={item.title} texture className="p-3">
            <button type="button" className="shot" onClick={() => {
              setCurrent(item);
              dialog.current?.showModal();
            }} aria-label={`Открыть: ${item.title}`}>
              <img src={item.src} alt={item.title} loading="lazy" />
              <span className="shot-zoom"><Maximize2 size={16} /></span>
            </button>
            <p className="mono mt-3 text-sm">{item.title}</p>
          </Card>
        ))}
      </div>
      <dialog ref={dialog} className="lightbox" aria-label="Скриншот лаунчера" onClick={() => dialog.current?.close()}>
        <button type="button" className="icon-btn ml-auto" aria-label="Закрыть"><X size={18} /></button>
        {current && <img src={current.src} alt={current.title} />}
      </dialog>
    </>
  );
}
