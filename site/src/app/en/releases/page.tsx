import type { Metadata } from "next";
import { ReleaseList } from "@/components/ReleaseList";
import { PageHead } from "@/components/ui";
import { getReleases } from "@/lib/releases";

export const metadata: Metadata = { title: "Updates", description: "VELTRIX Launcher changelog." };

export default async function Page() {
  return (
    <>
      <PageHead eyebrow="CHANGELOG" title="VERSION HISTORY" text="VELTRIX release history and changelog." />
      <div className="wrap py-12">
        <ReleaseList releases={await getReleases(true)} filters english />
      </div>
    </>
  );
}
