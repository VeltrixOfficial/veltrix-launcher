import { HomeView } from "@/components/HomeView";
import { getReleases } from "@/lib/releases";

export default async function Page() {
  return <HomeView releases={await getReleases()} />;
}
