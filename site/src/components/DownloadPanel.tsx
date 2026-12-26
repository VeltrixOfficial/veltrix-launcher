import { Download, Info } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import downloads from "@/config/downloads.json";
import { formatDate } from "@/lib/releases";
import { LogoMark } from "./PixelArt";
import { Card } from "./ui";

export function DownloadPanel() {
  const { portable, installer } = downloads;
  const url = process.env.VELTRIX_DOWNLOAD_URL || portable.url;
  const facts = [
    ["Версия", downloads.version],
    ["Система", `${portable.os} ${portable.arch}`],
    ["Тип", portable.type],
    ["Формат", portable.format],
    ["Дата релиза", formatDate(downloads.releaseDate)],
  ];

  return (
    <Card texture side className="p-6 md:p-10">
      <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <div className="flex items-center gap-4">
            <LogoMark size={48} />
            <h3 className="pixel text-2xl md:text-3xl">VELTRIX Launcher</h3>
          </div>
          {!siteConfig.microsoftAuth && (
            <p className="notice mt-4"><Info size={16} /> В этой сборке вход через Microsoft и запуск игры пока недоступны.</p>
          )}
          <dl className="facts mt-6">
            {facts.map(([name, value]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6">
            {url ? (
              <a className="btn btn-primary" href={url}>
                <Download size={18} /> DOWNLOAD FOR WINDOWS
              </a>
            ) : (
              <>
                <p className="notice mb-4" role="status">
                  <Info size={16} /> Архив для Windows появится в разделе релизов проекта.
                </p>
                <a className="btn btn-primary" href={siteConfig.repoUrl + "/releases"}>Релизы на GitHub</a>
              </>
            )}
          </div>
          <p className="muted mt-4 text-sm">
            Это переносная версия: внутри ZIP лежит исполняемый файл лаунчера, установка не нужна.
          </p>
          <p className="muted mt-2 text-sm">
            {installer.url ? (
              <a className="underline" href={installer.url}>Скачать установщик ({installer.format})</a>
            ) : (
              `Установщик ${installer.format}: Planned`
            )}
          </p>
        </div>
        <div>
          <h4 className="pixel text-lg">Системные требования</h4>
          <ul className="blocks mt-4">
            {downloads.requirements.map((r) => <li key={r}>{r}</li>)}
          </ul>
        </div>
      </div>
    </Card>
  );
}
