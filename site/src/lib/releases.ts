import local from "@/config/releases.json";
import localEn from "@/config/releases.en.json";
import { siteConfig } from "@/config/site.config";

export type Category = "new" | "improvements" | "fixes";

export type Release = {
  version: string;
  date: string | null;
  summary: string;
  changes: Partial<Record<Category, string[]>>;
};

export const categoryLabels: Record<Category, string> = {
  new: "New",
  improvements: "Improvements",
  fixes: "Fixes",
};

export function formatDate(date: string | null, english = false) {
  if (!date) return english ? "Date not specified" : "Дата не указана";
  return new Date(date).toLocaleDateString(english ? "en-US" : "ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

const newestFirst = (list: Release[]) =>
  [...list].sort((a, b) => b.version.localeCompare(a.version, undefined, { numeric: true }));

type GitHubRelease = { tag_name: string; published_at: string | null; body: string | null; draft: boolean };

function fromGitHub(item: GitHubRelease): Release {
  const changes: Release["changes"] = {};
  const summary: string[] = [];
  let category: Category | null = null;
  for (const raw of (item.body ?? "").split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) continue;
    if (line.startsWith("#")) {
      if (/new|added|нов/i.test(line)) category = "new";
      else if (/improv|change|улучш/i.test(line)) category = "improvements";
      else if (/fix|исправ/i.test(line)) category = "fixes";
      else category = null;
    } else if (category && /^[-*]\s+/.test(line)) {
      (changes[category] ??= []).push(line.replace(/^[-*]\s+/, ""));
    } else if (!category) {
      summary.push(line);
    }
  }
  return {
    version: item.tag_name.replace(/^v/, ""),
    date: item.published_at,
    summary: summary.join(" ").slice(0, 280) || "Новый релиз VELTRIX Launcher.",
    changes,
  };
}

export async function getReleases(english = false): Promise<Release[]> {
  if (siteConfig.githubRepo) {
    try {
      const res = await fetch(`https://api.github.com/repos/${siteConfig.githubRepo}/releases`, {
        headers: { Accept: "application/vnd.github+json" },
        next: { revalidate: 3600 },
      });
      if (res.ok) {
        const data = (await res.json()) as GitHubRelease[];
        const list = data.filter((r) => !r.draft).map(fromGitHub);
        if (list.length) return newestFirst(list);
      }
    } catch {
      // GitHub недоступен: показываем локальный releases.json
    }
  }
  return newestFirst((english ? localEn : local) as Release[]);
}
