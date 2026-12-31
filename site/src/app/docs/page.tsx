import type { Metadata } from "next";
import { DocsView } from "@/components/DocsView";
import { PageHead } from "@/components/ui";
import { getDocs } from "@/lib/docs";

export const metadata: Metadata = { title: "Документация", description: "Как установить и использовать VELTRIX Launcher." };

export default function Page() {
  return (
    <>
      <PageHead eyebrow="РУКОВОДСТВО" title="ДОКУМЕНТАЦИЯ" />
      <DocsView docs={getDocs()} />
    </>
  );
}
