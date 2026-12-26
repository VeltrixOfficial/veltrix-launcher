import Link from "next/link";
import { footerNav } from "@/config/navigation";
import { siteConfig } from "@/config/site.config";
import { LogoMark } from "./PixelArt";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <LogoMark size={26} />
          <span className="pixel text-lg">{siteConfig.name}</span>
          <span className="mono muted text-xs">v{siteConfig.version} · {siteConfig.stage}</span>
        </div>
        <nav className="flex flex-wrap gap-5">
          {footerNav.map((l) => <Link key={l.href} href={l.href} className="nav-link">{l.label}</Link>)}
        </nav>
      </div>
      <p className="wrap muted pb-8 text-xs">
        NOT AN OFFICIAL MINECRAFT PRODUCT. NOT APPROVED BY OR ASSOCIATED WITH MOJANG OR MICROSOFT.
      </p>
    </footer>
  );
}
