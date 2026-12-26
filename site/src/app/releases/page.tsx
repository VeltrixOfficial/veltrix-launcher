import type { Metadata } from "next";
import { ReleaseList } from "@/components/ReleaseList";
import { PageHead } from "@/components/ui";
import { getReleases } from "@/lib/releases";

export const metadata: Metadata = { title: "Обновления", description: "Журнал релизов VELTRIX Launcher." };

export default async function Page() {
  return (
    <>
      <PageHead eyebrow="CHANGELOG" title="ИСТОРИЯ ВЕРСИЙ" text="Здесь перечислены сборки в разработке. Публичный релиз пока не опубликован." />
      <div className="wrap py-12">
        <ReleaseList releases={await getReleases()} filters />
      </div>
    </>
  );
}
