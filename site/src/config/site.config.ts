import downloads from "./downloads.json";

export const siteConfig = {
  name: "VELTRIX",
  publisher: "VeltrixOfficial",
  contact: "",
  disclaimer: "NOT AN OFFICIAL MINECRAFT PRODUCT. NOT APPROVED BY OR ASSOCIATED WITH MOJANG OR MICROSOFT.",
  repoUrl: "https://github.com/" + (process.env.NEXT_PUBLIC_REPOSITORY || "VeltrixOfficial/veltrix-launcher"),
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  title: "VELTRIX Launcher — лаунчер Minecraft",
  description:
    "VELTRIX — независимый лаунчер Minecraft: Java Edition для Windows. Выбирайте версию игры, сборку и сервер в одном окне.",
  about:
    "Для игры потребуется личный аккаунт Microsoft с лицензией Minecraft: Java Edition. Лаунчер проверяет право на игру через Minecraft Services. Запуск без авторизации не предусмотрен.",
  version: downloads.version,
  stage: "Release",
  platform: "Windows 10 / 11",
  downloadUrl: process.env.VELTRIX_DOWNLOAD_URL || downloads.installer.url || downloads.portable.url,
  hasDownload: Boolean(process.env.VELTRIX_DOWNLOAD_URL || downloads.portable.url || downloads.installer.url),
  arch: "x64",
  /** "owner/repo": если заполнить, релизы берутся из GitHub Releases */
  githubRepo: "",
  /** Включить, когда вход через Microsoft действительно заработает */
  microsoftAuth: false,
};

export type Status = "ready" | "dev" | "planned" | "unavailable";

export const statusLabels: Record<Status, string> = {
  ready: "Available",
  dev: "In Development",
  planned: "Planned",
  unavailable: "Temporarily unavailable",
};

export type IconName = "server" | "version" | "build" | "settings" | "update" | "mods" | "friends" | "workshop";

export const panels: { title: string; text: string; icon: IconName }[] = [
  { title: "YOUR SERVER", text: "Удобный выбор игрового сервера.", icon: "server" },
  { title: "YOUR VERSION", text: "Выбор необходимой версии Minecraft.", icon: "version" },
  { title: "YOUR BUILD", text: "Управление игровыми сборками.", icon: "build" },
];

export const statusLabelsRu: Record<Status, string> = { ready: "Доступно", dev: "В разработке", planned: "Запланировано", unavailable: "Временно недоступно" };

// Меняйте status, когда функция действительно заработает в релизе.
export const features: { title: string; text: string; icon: IconName; status: Status }[] = [
  { title: "Выбор сервера", text: "Подключение выбирается прямо на главном экране.", icon: "server", status: "ready" },
  { title: "Версии Minecraft", text: "Нужная версия игры перед запуском.", icon: "version", status: "ready" },
  { title: "Сборки", text: "Отдельные игровые профили под разные задачи.", icon: "build", status: "ready" },
  { title: "Настройки", text: "Параметры запуска и лаунчера в одном разделе.", icon: "settings", status: "ready" },
  { title: "Обновления", text: "Обновление лаунчера без ручной замены файлов.", icon: "update", status: "ready" },
  { title: "Моды", text: "Добавление и отключение локальных модов в профиле.", icon: "mods", status: "ready" },
  { title: "Друзья", text: "Список друзей для совместной игры.", icon: "friends", status: "unavailable" },
  { title: "Мастерская", text: "Раздел для оформления и своих дополнений.", icon: "workshop", status: "ready" },
];

const screenshots = (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/images/screenshots";
export const launcherPreview = `${screenshots}/inside-1.0.png`;

// Показываем только загруженные скриншоты. Файлы кладите в public/images/screenshots.
export const gallery = [
  { title: "Главный экран · Новогодний интерфейс 1.0", src: launcherPreview },
  { title: "Выбор сервера", src: "" },
  { title: "Выбор сборки", src: "" },
  { title: "Выбор версии", src: "" },
  { title: "Настройки", src: "" },
];
