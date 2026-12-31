import type { Metadata } from "next";
import { siteConfig } from "@/config/site.config";
import Link from "next/link";
import { DownloadPanel } from "@/components/DownloadPanel";
import { Card, PageHead } from "@/components/ui";

export const metadata: Metadata = { title: "Windows version", description: "VELTRIX Launcher release status and Windows x64 system requirements." };

const steps = [
  ["01", "Download ZIP", "Portable archive for Windows x64."],
  ["02", "Extract", "Into a separate folder; do not run from inside the archive."],
  ["03", "Launch", "The VELTRIX executable inside the folder."],
];

export default function Page() {
  return (
    <>
      <PageHead eyebrow="VELTRIX LAUNCHER" title="WINDOWS VERSION" text="Portable launcher for Windows 10 and 11." />
      <div className="wrap py-12">
        <DownloadPanel english />
        {siteConfig.downloadUrl && <div className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map(([n, title, text]) => (
            <Card key={n} className="p-5">
              <p className="pixel accent text-2xl">{n}</p>
              <h2 className="mt-2 font-semibold">{title}</h2>
              <p className="muted text-sm">{text}</p>
            </Card>
          ))}
        </div>}
        <Link href="/en/docs#install" className="btn btn-ghost mt-10">How to install after release</Link>
      </div>
    </>
  );
}
