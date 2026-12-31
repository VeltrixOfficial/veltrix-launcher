import type { Metadata } from "next";
import { siteConfig } from "@/config/site.config";
import Link from "next/link";
import { DownloadPanel } from "@/components/DownloadPanel";
import { Card, PageHead } from "@/components/ui";

export const metadata: Metadata = { title: "Версия для Windows", description: "Статус версии и системные требования VELTRIX Launcher для Windows x64." };

const steps = [
  ["01", "Скачайте EXE", "Установщик для Windows x64."],
  ["02", "Установите", "Запустите установщик и следуйте инструкциям."],
  ["03", "Запустите", "Откройте VELTRIX после установки."],
];

export default function Page() {
  return (
    <>
      <PageHead eyebrow="VELTRIX LAUNCHER" title="ВЕРСИЯ ДЛЯ WINDOWS" text="Установщик лаунчера для Windows 10 и 11." />
      <div className="wrap py-12">
        <DownloadPanel />
        {siteConfig.downloadUrl && <div className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map(([n, title, text]) => (
            <Card key={n} className="p-5">
              <p className="pixel accent text-2xl">{n}</p>
              <h2 className="mt-2 font-semibold">{title}</h2>
              <p className="muted text-sm">{text}</p>
            </Card>
          ))}
        </div>}
        <Link href="/docs#install" className="btn btn-ghost mt-10">Как установить</Link>
      </div>
    </>
  );
}
