"use client";

import { Maximize2, X } from "lucide-react";
import { useRef, useState } from "react";
import { gallery } from "@/config/site.config";
import { Card } from "./ui";

export function Gallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState<(typeof gallery)[number] | null>(null);

  const open = (item: (typeof gallery)[number]) => {
    setCurrent(item);
    dialog.current?.showModal();
  };

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {gallery.map((item, i) => (
          <Card key={item.title} texture className={`p-3 ${i === 0 ? "flex flex-col justify-center sm:col-span-2 lg:row-span-2" : ""}`}>
            {item.src ? (
              <button type="button" className="shot" onClick={() => open(item)} aria-label={`Открыть: ${item.title}`}>
                <img src={item.src} alt={item.title} loading="lazy" />
                <span className="shot-zoom"><Maximize2 size={16} /></span>
              </button>
            ) : (
              <div className="placeholder">
                <span className="pixel">Скриншот скоро</span>
              </div>
            )}
            <p className="mono mt-3 text-sm">{item.title}</p>
          </Card>
        ))}
      </div>
      <dialog ref={dialog} className="lightbox" onClick={() => dialog.current?.close()}>
        <button type="button" className="icon-btn ml-auto" aria-label="Закрыть"><X size={18} /></button>
        {current && <img src={current.src} alt={current.title} />}
      </dialog>
    </>
  );
}
