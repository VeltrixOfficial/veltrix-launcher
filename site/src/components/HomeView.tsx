import { ArrowRight, Download, GitBranch, MessageCircle, Play, Send } from "lucide-react";
import Link from "next/link";
import community from "@/config/community.json";
import faq from "@/config/faq.json";
import { features, launcherPreview, panels, siteConfig, statusLabels } from "@/config/site.config";
import type { Release } from "@/lib/releases";
import { DownloadPanel } from "./DownloadPanel";
import { Gallery } from "./Gallery";
import { Landscape, LogoMark, PixelIcon } from "./PixelArt";
import { ReleaseList } from "./ReleaseList";
import { Reveal } from "./Reveal";
import { Card, Section } from "./ui";

const communityIcons = { discord: MessageCircle, telegram: Send, youtube: Play, github: GitBranch };

export function HomeView({ releases }: { releases: Release[] }) {
  return (
    <>
      <section className="hero">
        <Landscape className="hero-bg" />
        <div className="wrap relative grid items-center gap-10 pb-40 pt-12 md:pb-56 lg:grid-cols-[1fr_1.1fr] lg:pt-20">
          <div className="min-w-0">
            <p className="eyebrow">VELTRIX LAUNCHER</p>
            <h1 className="hero-title">
              YOUR GAME.<br />YOUR RULES.<br /><span>YOUR VELTRIX.</span>
            </h1>
            <p className="lead mt-6 max-w-xl">{siteConfig.description}</p>
            {!siteConfig.microsoftAuth && (
              <p className="mt-4 max-w-xl text-sm">
                В бета-версии {siteConfig.version} вход через Microsoft и запуск игры пока недоступны.{" "}
                <Link className="underline" href="/docs#microsoft">Подробнее</Link>
              </p>
            )}
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/download" className="btn btn-primary"><Download size={18} /> DOWNLOAD VELTRIX</Link>
              <Link href="/#features" className="btn btn-ghost">EXPLORE FEATURES <ArrowRight size={18} /></Link>
            </div>
            <ul className="mt-8 flex flex-wrap gap-2">
              {[`Version ${siteConfig.version}`, siteConfig.platform, siteConfig.arch, siteConfig.stage].map((t) => (
                <li key={t} className="chip">{t}</li>
              ))}
            </ul>
          </div>
          <div className="hero-window">
            <div className="hero-cube"><LogoMark size={56} /></div>
            <Card className="p-2">
              <img src={launcherPreview} alt="Окно VELTRIX Launcher" />
            </Card>
          </div>
        </div>
      </section>

      <Section title="WHAT IS VELTRIX?" text={siteConfig.about}>
        <Reveal className="grid gap-7 md:grid-cols-3">
          {panels.map((p) => (
            <Card key={p.title} texture side className="lift p-6">
              <PixelIcon name={p.icon} size={56} />
              <h3 className="pixel mt-5 text-2xl">{p.title}</h3>
              <p className="muted mt-2">{p.text}</p>
            </Card>
          ))}
        </Reveal>
      </Section>

      <Section id="inside" title="INSIDE VELTRIX" text="Интерфейс лаунчера. Нажмите на изображение, чтобы открыть его крупно.">
        <Reveal><Gallery /></Reveal>
      </Section>

      <Section id="get" title="GET VELTRIX">
        <Reveal><DownloadPanel /></Reveal>
      </Section>

      <Section title="LATEST RELEASES">
        <ReleaseList releases={releases.slice(0, 3)} />
        <Link href="/releases" className="btn btn-ghost mt-8">Все обновления <ArrowRight size={18} /></Link>
      </Section>

      <Section id="features" title="MADE FOR YOUR GAME">
        <Reveal className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <Card key={f.title} className="lift p-5">
              <PixelIcon name={f.icon} size={32} />
              <h3 className="mt-4 font-semibold">{f.title}</h3>
              <p className="muted mt-1 text-sm">{f.text}</p>
              <span className={`chip mt-4 ${f.status === "ready" ? "chip-accent" : "chip-dashed"}`}>{statusLabels[f.status]}</span>
            </Card>
          ))}
        </Reveal>
      </Section>

      <Section id="community" title="BUILT FOR PLAYERS">
        <Reveal className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {community.map((c) => {
            const href = c.id === "github" ? siteConfig.repoUrl : c.url;
            const Icon = communityIcons[c.id as keyof typeof communityIcons] ?? MessageCircle;
            return (
              <Card key={c.id} side className="lift flex flex-col p-5">
                <Icon size={24} className="accent" />
                <h3 className="pixel mt-4 text-xl">{c.name}</h3>
                <p className="muted mb-4 mt-1 text-sm">{c.description}</p>
                {href ? (
                  <a className="nav-link mt-auto" href={href} target="_blank" rel="noreferrer">Перейти →</a>
                ) : (
                  <span className="mono muted mt-auto text-xs">Ссылка скоро появится</span>
                )}
              </Card>
            );
          })}
        </Reveal>
      </Section>

      <Section id="faq" title="FAQ">
        <div className="flex max-w-3xl flex-col gap-4">
          {faq.map((item) => (
            <details key={item.q} className="vx-card faq">
              <summary>{item.q}</summary>
              <p className="details-body muted">{item.a}</p>
            </details>
          ))}
        </div>
      </Section>
    </>
  );
}
