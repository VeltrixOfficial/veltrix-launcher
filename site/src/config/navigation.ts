export const mainNav = [
  { href: "/", label: "Главная" },
  { href: "/download", label: "Для Windows" },
  { href: "/#features", label: "Возможности" },
  { href: "/releases", label: "Обновления" },
  { href: "/docs", label: "Документация" },
  { href: "/support", label: "Поддержка" },
];

export const footerNav = [
  { href: "/support", label: "Поддержка" },
  { href: "/privacy", label: "Конфиденциальность" },
  { href: "/terms", label: "Соглашение" },
];

export function isEnglish(path: string) {
  return path === "/en" || path.startsWith("/en/");
}

export const englishNav = [
  { href: "/en", label: "Overview" },
  { href: "/en#authentication", label: "Sign-in" },
  { href: "/en/privacy", label: "Privacy" },
  { href: "/en/terms", label: "Terms" },
  { href: "/en/support", label: "Support" },
];
