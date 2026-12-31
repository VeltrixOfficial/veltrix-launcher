"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { englishFooterNav, footerNav, isEnglish } from "@/config/navigation";
import { siteConfig } from "@/config/site.config";


export function Footer() {
  const english = isEnglish(usePathname());
  return (
    <footer className="site-footer" lang={english ? "en" : "ru"}>
      <div className="wrap flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <img src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/festive-mark.svg`} alt="" width="32" height="32" />
          <span className="pixel text-lg">{siteConfig.name}</span>
          <span className="mono muted text-xs">v{siteConfig.version} · {english ? siteConfig.stage : "Релиз"}</span>
        </div>
        <nav className="flex flex-wrap gap-5">
          {(english ? englishFooterNav : footerNav).map((l) => <Link key={l.href} href={l.href} className="nav-link">{l.label}</Link>)}
        </nav>
      </div>
      <div className="wrap pb-8 text-sm">
        <p className="font-medium" lang="en">{siteConfig.disclaimer}</p>
        <p className="muted mt-2">
          {english ? "Publisher" : "Издатель"} · {siteConfig.publisher} ·{" "}
          <Link className="underline" href={english ? "/en/support" : "/support"}>{english ? "Contact" : "Связаться"}</Link>
        </p>
      </div>
    </footer>
  );
}
