import { Download, Info } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import downloads from "@/config/downloads.json";
import { requirementsEn } from "@/config/en";
import { formatDate } from "@/lib/releases";
import { LogoMark } from "./PixelArt";
import { Card } from "./ui";

export function DownloadPanel({ english = false }: { english?: boolean }) {
  const t = (ru: string, en: string) => english ? en : ru;
  const { portable, installer } = downloads;
  const url = siteConfig.downloadUrl;
  const facts = [
    [t("Версия", "Version"), downloads.version],
    [t("Система", "System"), `${portable.os} ${portable.arch}`],
    [t("Тип", "Type"), installer.url ? t("Установщик", "Installer") : portable.type],
    [t("Формат", "Format"), installer.url ? installer.format : portable.format],
    ...(downloads.releaseDate ? [[t("Дата релиза", "Release date"), formatDate(downloads.releaseDate, english)]] : []),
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
            <p className="notice mt-4"><Info size={16} /> {t("Вход через Microsoft и запуск игры проходят проверку. Для игры необходима лицензия Java Edition.", "Microsoft sign-in and game launch are being tested. A Java Edition license is required to play.")}</p>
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
                <Download size={18} /> {t("СКАЧАТЬ ДЛЯ WINDOWS", "DOWNLOAD FOR WINDOWS")}
              </a>
            ) : (
              <>
                <p className="notice mb-4" role="status">
                  <Info size={16} /> {t("Публичной сборки для скачивания пока нет.", "No public build is available for download yet.")}
                </p>
                <a className="btn btn-primary" href={siteConfig.repoUrl}>{t("Проект на GitHub", "Project on GitHub")}</a>
              </>
            )}
          </div>
          <p className="muted mt-4 text-sm">
            {installer.url ? t("Запустите скачанный EXE и следуйте инструкциям установщика.", "Run the downloaded EXE and follow the installer instructions.") : t("Это переносная версия: внутри ZIP лежит исполняемый файл лаунчера, установка не нужна.", "This is a portable version: the ZIP contains the launcher executable and does not require installation.")}
          </p>
          {portable.url && installer.url && <a className="underline" href={portable.url}>{t("Переносная версия", "Portable version")} ({portable.format})</a>}
        </div>
        <div>
          <h4 className="pixel text-lg">{t("Системные требования", "System requirements")}</h4>
          <ul className="blocks mt-4">
            {(english ? requirementsEn : downloads.requirements).map((r) => <li key={r}>{r}</li>)}
          </ul>
        </div>
      </div>
    </Card>
  );
}
