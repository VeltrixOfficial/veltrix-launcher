import type { Metadata } from "next";
import type { ReactNode } from "react";
import { siteConfig } from "@/config/site.config";

const title = "VELTRIX Launcher";
const description = "Independent Windows launcher for Minecraft: Java Edition. Learn about profiles, Microsoft sign-in, license checks and privacy.";

export const metadata: Metadata = {
  title: { default: title, template: "%s | VELTRIX Launcher" },
  description,
  openGraph: { type: "website", title, description, locale: "en_US", images: [siteConfig.url + "/og.png"] },
  twitter: { card: "summary_large_image", title, description, images: [siteConfig.url + "/og.png"] },
};

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <div lang="en">{children}</div>;
}
