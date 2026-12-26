"use client";

import { Download, Menu, Moon, Sun, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { mainNav } from "@/config/navigation";
import { siteConfig } from "@/config/site.config";
import { LogoMark } from "./PixelArt";

function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = next;
  try {
    localStorage.setItem("veltrix-theme", next);
  } catch {
    // хранилище недоступно: тема живёт до перезагрузки
  }
}

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const links = mainNav.map((item) => (
    <Link
      key={item.href}
      href={item.href}
      className="nav-link"
      aria-current={pathname === item.href ? "page" : undefined}
      onClick={() => setOpen(false)}
    >
      {item.label}
    </Link>
  ));

  return (
    <header className="site-header">
      <div className="wrap flex h-16 items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <LogoMark size={30} />
          <span className="pixel text-xl font-bold tracking-wide">{siteConfig.name}</span>
        </Link>
        <nav className="hidden gap-6 lg:flex" aria-label="Основная навигация">{links}</nav>
        <div className="flex items-center gap-2">
          <button type="button" className="icon-btn" onClick={toggleTheme} aria-label="Переключить тему">
            <Sun size={18} className="only-dark" />
            <Moon size={18} className="only-light" />
          </button>
          <Link href="/download" className="btn btn-primary btn-sm hidden sm:inline-flex">
            <Download size={16} /> Download
          </Link>
          <button type="button" className="icon-btn lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Меню">
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="mobile-menu wrap flex flex-col gap-1 pb-4 lg:hidden" aria-label="Мобильная навигация">
          {links}
          <Link href="/download" className="btn btn-primary mt-2" onClick={() => setOpen(false)}>Download</Link>
        </nav>
      )}
    </header>
  );
}
