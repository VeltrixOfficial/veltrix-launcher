"use client";

import { Menu, Moon, Sun, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { englishNav, isEnglish, mainNav } from "@/config/navigation";
import { siteConfig } from "@/config/site.config";
import { SnowSwitch } from "./Winter";

function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = next;
  try {
    localStorage.setItem("veltrix-theme", next);
  } catch {
    // The theme still works for the current page.
  }
}

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname().replace(/\/$/, "") || "/";
  const english = isEnglish(pathname);
  const lang = english ? "en" : "ru";
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  const alternate = english ? (pathname === "/en/authentication" ? "/docs#microsoft" : pathname.slice(3) || "/") :
    ["/privacy", "/terms", "/support", "/download", "/docs", "/releases"].includes(pathname) ? "/en" + pathname : "/en";
  const links = (english ? englishNav : mainNav).map((item) => (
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
    <header className="site-header" lang={lang}>
      <div className="wrap flex h-16 items-center justify-between gap-3">
        <Link href={english ? "/en" : "/"} className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <img src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/festive-mark.svg`} alt="" width="38" height="38" />
          <span className="pixel text-xl font-bold tracking-wide">{siteConfig.name}</span>
        </Link>
        <nav className="hidden gap-6 lg:flex" aria-label={english ? "Main navigation" : "Основная навигация"}>{links}</nav>
        <div className="flex items-center gap-2">
          <Link href={alternate} hrefLang={english ? "ru" : "en"} className="btn btn-ghost btn-sm" onClick={() => setOpen(false)}>
            <span className="hidden sm:inline">{english ? "Русский" : "English"}</span>
            <span className="sm:hidden">{english ? "RU" : "EN"}</span>
          </Link>
          <SnowSwitch english={english} />
          <button type="button" className="icon-btn" onClick={toggleTheme} aria-label={english ? "Toggle theme" : "Переключить тему"}>
            <Sun size={18} className="only-dark" />
            <Moon size={18} className="only-light" />
          </button>
          <button type="button" className="icon-btn lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={english ? "Menu" : "Меню"}>
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="mobile-menu wrap flex flex-col gap-1 pb-4 lg:hidden" aria-label={english ? "Mobile navigation" : "Мобильная навигация"}>
          {links}
        </nav>
      )}
    </header>
  );
}
