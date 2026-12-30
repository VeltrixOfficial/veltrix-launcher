import type { Metadata } from "next";
import { DocsView } from "@/components/DocsView";
import { PageHead } from "@/components/ui";
import { getDocs } from "@/lib/docs";

export const metadata: Metadata = { title: "Documentation", description: "How to install and use VELTRIX Launcher." };

export default function Page() {
  return (
    <>
      <PageHead eyebrow="DOCS" title="DOCUMENTATION" />
      <DocsView docs={getDocs(true)} english />
    </>
  );
}
