import { HomeView } from "@/components/HomeView";
import { getReleases } from "@/lib/releases";
import { siteConfig } from "@/config/site.config";

export const metadata = {
  title: { absolute: "VELTRIX Launcher for Minecraft: Java Edition" },
  alternates: { canonical: siteConfig.url + "/en/", languages: { en: siteConfig.url + "/en/", ru: siteConfig.url + "/" } },
};

export default async function Page() {
  return <HomeView releases={await getReleases(true)} english />;
}
