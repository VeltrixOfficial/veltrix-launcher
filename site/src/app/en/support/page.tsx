import { PageHead } from "@/components/ui";
import { Publisher } from "@/components/Publisher";
import { siteConfig } from "@/config/site.config";
import Link from "next/link";

export const metadata = { title: "Support", description: "Contact the VELTRIX Launcher project and report an issue safely." };

export default function Page() {
  return <>
    <PageHead eyebrow="VELTRIX LAUNCHER" title="Support" />
    <div className="wrap max-w-3xl py-10">
      <Publisher english />
      <div className="prose">
        <h2>Sign-in and account safety</h2>
        <p>Microsoft sign-in is configured for testing in version {siteConfig.version}. See <Link href="/en/authentication">how authentication works</Link> and <Link href="/en/privacy">how to remove a saved session</Link>.</p>
        <h2>Report a problem</h2>
        <p>Include your launcher version, Windows version, what you expected and the steps to reproduce the problem. GitHub reports are public. Never post passwords, email addresses, device codes, tokens or unredacted logs.</p>
        <p><a href={siteConfig.repoUrl + "/issues"}>Browse public issues on GitHub</a></p>
      </div>
    </div>
  </>;
}
