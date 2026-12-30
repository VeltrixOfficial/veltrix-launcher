import { ArrowRight, BookOpen, GitBranch, ShieldCheck, LifeBuoy } from "lucide-react";
import Link from "next/link";
import faq from "@/config/faq.json";
import { features, panels, siteConfig, statusLabels } from "@/config/site.config";
import type { Release } from "@/lib/releases";
import { DownloadPanel } from "./DownloadPanel";
import { Gallery } from "./Gallery";
import { PixelIcon } from "./PixelArt";
import { ReleaseList } from "./ReleaseList";
import { Reveal } from "./Reveal";
import { Card, Section } from "./ui";

const projectLinks = [
  { title: "Документация", href: "/docs", Icon: BookOpen },
  { title: "Поддержка", href: "/support", Icon: LifeBuoy },
  { title: "Конфиденциальность", href: "/privacy", Icon: ShieldCheck },
  { title: "GitHub", href: siteConfig.repoUrl, Icon: GitBranch },
];

export function HomeView({ releases }: { releases: Release[] }) {
  return (
    <>
      <section className="new-year" data-theme="dark">
        <img className="village" src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/yule.png`} fetchPriority="high" alt="" />
        <div className="wrap winter-intro">
          <div className="winter-copy">
            <p className="greeting">С Новым годом!</p>
            <h1>VELTRIX</h1>
            <p className="winter-lead">Лаунчер Minecraft: Java Edition для Windows</p>
            <p className="winter-meta">
              <strong>{siteConfig.stage} {siteConfig.version}</strong>
              <span>{siteConfig.platform}</span>
              <span>{siteConfig.arch}</span>
            </p>
            <div className="winter-actions">
              <Link href="/download" className="btn btn-primary">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
                  <path d="M0 0h8v8H0zM10 0h8v8h-8zM0 10h8v8H0zM10 10h8v8h-8z" />
                </svg>
                {siteConfig.downloadUrl ? "Скачать VELTRIX" : "Версия для Windows"}
              </Link>
              <Link href="/#features" className="btn btn-ghost">Возможности <ArrowRight size={17} /></Link>
            </div>
            {!siteConfig.microsoftAuth && (
              <p className="winter-notice">
                В бета-версии {siteConfig.version} вход через Microsoft и запуск игры проходят проверку. Для игры необходима лицензия Java Edition.{" "}
                <Link className="underline" href="/docs#microsoft">Подробнее</Link>
              </p>
            )}
          </div>
        </div>
      </section>
      <p className="wrap muted py-5 text-sm">Независимый проект {siteConfig.publisher}. Не является официальным продуктом Minecraft. Не связан с Mojang или Microsoft и не одобрен ими.</p>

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

      <Section id="get" title="VELTRIX FOR WINDOWS">
        <Reveal><DownloadPanel /></Reveal>
      </Section>

      <Section title="VERSION HISTORY">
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

      <Section id="community" title="PROJECT LINKS">
        <Reveal className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {projectLinks.map(({ title, href, Icon }) => (
            <Link key={href} href={href} className="vx-card lift flex min-w-0 flex-col items-start gap-4 p-5">
              <Icon size={24} className="accent" />
              <span className="font-semibold [overflow-wrap:anywhere]">{title}</span>
            </Link>
          ))}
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
