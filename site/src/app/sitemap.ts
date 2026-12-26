import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site.config";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/en", "/en/privacy", "/en/terms", "/en/support", "/download", "/releases", "/docs", "/support", "/privacy", "/terms"].map((path) => ({
    url: `${siteConfig.url}${path}/`,
  }));
}
export const dynamic = "force-static";
