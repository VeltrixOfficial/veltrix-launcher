import { ArrowRight, BookOpen, GitBranch, ShieldCheck, LifeBuoy } from "lucide-react";
import Link from "next/link";
import faq from "@/config/faq.json";
import { panelsEn, featuresEn, faqEn } from "@/config/en";
import { features, panels, siteConfig, statusLabels, statusLabelsRu } from "@/config/site.config";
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

export function HomeView({ releases, english = false }: { releases: Release[]; english?: boolean }) {
  const t = (ru: string, en: string) => english ? en : ru;
  const prefix = english ? "/en" : "";
  const projectTitles = ["Documentation", "Support", "Privacy", "GitHub"];
  return (
    <>
      <section className="new-year" data-theme="dark">
        <img className="village" src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/yule.png`} fetchPriority="high" alt="" />
        <div className="wrap winter-intro">
          <div className="winter-copy">
            <p className="greeting">{t("С Новым годом!", "Happy New Year!")}</p>
            <h1>VELTRIX</h1>
            <p className="winter-lead">{t("Лаунчер Minecraft: Java Edition для Windows", "Minecraft: Java Edition launcher for Windows")}</p>
            <p className="winter-meta">
              <strong>{t("Релиз", siteConfig.stage)} {siteConfig.version}</strong>
              <span>{siteConfig.platform}</span>
              <span>{siteConfig.arch}</span>
            </p>
            <div className="winter-actions">
              <Link href={`${prefix}/download`} className="btn btn-primary">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
                  <path d="M0 0h8v8H0zM10 0h8v8h-8zM0 10h8v8H0zM10 10h8v8h-8z" />
                </svg>
                {siteConfig.hasDownload ? t("Скачать VELTRIX", "Download VELTRIX") : t("Версия для Windows", "Windows version")}
              </Link>
              <Link href={`${prefix}/#features`} className="btn btn-ghost">{t("Возможности", "Features")} <ArrowRight size={17} /></Link>
            </div>
            {!siteConfig.microsoftAuth && (
              <p className="winter-notice">
                {t(`В версии ${siteConfig.version} вход через Microsoft и запуск игры проходят проверку. Для игры необходима лицензия Java Edition.`, `Microsoft sign-in and game launch are being tested in version ${siteConfig.version}. Playing requires a Java Edition license.`)}{" "}
                <Link className="underline" href={`${prefix}/docs#microsoft`}>{t("Подробнее", "Learn more")}</Link>
              </p>
            )}
          </div>
        </div>
      </section>
      <p className="wrap muted py-5 text-sm">{t(`Независимый проект ${siteConfig.publisher}. Не является официальным продуктом Minecraft. Не связан с Mojang или Microsoft и не одобрен ими.`, `An independent project by ${siteConfig.publisher}. ${siteConfig.disclaimer}`)}</p>

      <Section title={t("ЧТО ТАКОЕ VELTRIX?", "WHAT IS VELTRIX?")} text={english ? "Playing requires a personal Microsoft account with a valid Minecraft: Java Edition license. The launcher checks ownership through Minecraft Services. Launching without sign-in is not supported." : siteConfig.about}>
        <Reveal className="grid gap-7 md:grid-cols-3">
          {panels.map((p, i) => (
            <Card key={p.title} texture side className="lift p-6">
              <PixelIcon name={p.icon} size={56} />
              <h3 className="pixel mt-5 text-2xl">{english ? p.title : ["ТВОЙ СЕРВЕР", "ТВОЯ ВЕРСИЯ", "ТВОЯ СБОРКА"][i]}</h3>
              <p className="muted mt-2">{english ? panelsEn[i] : p.text}</p>
            </Card>
          ))}
        </Reveal>
      </Section>

      <Section id="inside" title={t("ВНУТРИ VELTRIX", "INSIDE VELTRIX")} text={t("Интерфейс лаунчера. Нажмите на изображение, чтобы открыть его крупно.", "The launcher interface. Click the image to open it at full size.")}>
        <Reveal><Gallery english={english} /></Reveal>
      </Section>

      <Section id="get" title={t("VELTRIX ДЛЯ WINDOWS", "VELTRIX FOR WINDOWS")}>
        <Reveal><DownloadPanel english={english} /></Reveal>
      </Section>

      <Section title={t("ИСТОРИЯ ВЕРСИЙ", "VERSION HISTORY")}>
        <ReleaseList releases={releases.slice(0, 3)} english={english} />
        <Link href={`${prefix}/releases`} className="btn btn-ghost mt-8">{t("Все обновления", "All updates")} <ArrowRight size={18} /></Link>
      </Section>

      <Section id="features" title={t("СОЗДАНО ДЛЯ ТВОЕЙ ИГРЫ", "MADE FOR YOUR GAME")}>
        <Reveal className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <Card key={f.title} className="lift p-5">
              <PixelIcon name={f.icon} size={32} />
              <h3 className="mt-4 font-semibold">{english ? featuresEn[i][0] : f.title}</h3>
              <p className="muted mt-1 text-sm">{english ? featuresEn[i][1] : f.text}</p>
              <span className={`chip mt-4 ${f.status === "ready" ? "chip-accent" : "chip-dashed"}`}>{(english ? statusLabels : statusLabelsRu)[f.status]}</span>
            </Card>
          ))}
        </Reveal>
      </Section>

      <Section id="community" title={t("ССЫЛКИ ПРОЕКТА", "PROJECT LINKS")}>
        <Reveal className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {projectLinks.map(({ title, href, Icon }, i) => (
            <Link key={href} href={english && href.startsWith("/") ? prefix + href : href} className="vx-card lift flex min-w-0 flex-col items-start gap-4 p-5">
              <Icon size={24} className="accent" />
              <span className="font-semibold [overflow-wrap:anywhere]">{english ? projectTitles[i] : title}</span>
            </Link>
          ))}
        </Reveal>
      </Section>

      <Section id="faq" title={t("ЧАСТЫЕ ВОПРОСЫ", "FAQ")}>
        {english && <span id="authentication" /> }
        <div className="flex max-w-3xl flex-col gap-4">
          {(english ? faqEn : faq).map((item) => (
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
