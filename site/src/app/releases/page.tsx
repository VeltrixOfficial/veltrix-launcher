import type { Metadata } from "next";
import { ReleaseList } from "@/components/ReleaseList";
import { PageHead } from "@/components/ui";
import { getReleases } from "@/lib/releases";

export const metadata: Metadata = { title: "Обновления", description: "Журнал релизов VELTRIX Launcher." };

export default async function Page() {
  return (
    <>
      <PageHead eyebrow="CHANGELOG" title="LATEST RELEASES" text="Журнал версий, от новых к старым." />
      <div className="wrap py-12">
        <ReleaseList releases={await getReleases()} filters />
      </div>
    </>
  );
}
