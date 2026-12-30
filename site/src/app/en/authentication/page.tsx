import Link from "next/link";
import { ArrowDown, ShieldCheck } from "lucide-react";
import { Card } from "@/components/ui";
import { gallery, siteConfig } from "@/config/site.config";
import { Publisher } from "@/components/Publisher";

export const metadata = {
  title: { absolute: "VELTRIX Launcher for Minecraft: Java Edition" },
  alternates: { canonical: siteConfig.url + "/en/authentication/", languages: { en: siteConfig.url + "/en/authentication/", ru: siteConfig.url + "/" } },
};

const checks = [
  ["Sign in", "The player starts sign-in in VELTRIX, then enters a device code on Microsoft’s website. Only Microsoft handles the password. The launcher uses Xbox Live and XSTS to request a Minecraft session.", "POST /authentication/login_with_xbox"],
  ["Check ownership", "The launcher requests the account’s game entitlements. An empty result blocks both single-player and multiplayer launch. A valid Minecraft: Java Edition license is required.", "GET /entitlements/mcstore"],
  ["Load the player profile", "The launcher retrieves the player’s Java Edition name and UUID. It needs both, plus the game session and confirmed license, before it can start Minecraft.", "GET /minecraft/profile"],
];

export default function Page() {
  return (
    <article>
      <section className="page-head">
        <div className="wrap grid items-center gap-10 py-12 lg:grid-cols-[0.85fr_1.15fr] lg:py-16">
          <div className="min-w-0">
            <p className="eyebrow">WINDOWS 10 / 11 · X64 · BETA</p>
            <h1 className="pixel text-4xl font-bold md:text-5xl">VELTRIX LAUNCHER</h1>
            <p className="lead mt-5">An independent launcher for Minecraft: Java Edition. Organize game profiles, choose a version and select a server from one window.</p>
            <p className="mt-4">Playing requires a personal Microsoft account and a valid Java Edition license. VELTRIX does not support offline authentication.</p>
            <div className="mt-7 flex flex-wrap gap-4">
              <a className="btn btn-primary" href="#authentication">How sign-in works <ArrowDown size={16} /></a>
              <Link className="btn btn-ghost" href="/en/privacy"><ShieldCheck size={17} /> Privacy policy</Link>
            </div>
            <p className="mt-7 text-sm font-medium">{siteConfig.disclaimer}</p>
          </div>
          <figure className="min-w-0">
            <Card className="p-2">
              <a href={gallery[0].src} aria-label="Open the full VELTRIX screenshot">
                <img width={1260} height={810} className="h-auto w-full" src={gallery[0].src} alt="VELTRIX home screen with the version selector, Play button and festive winter wallpaper" />
              </a>
            </Card>
            <figcaption className="muted mt-4 text-sm">Festive interface preview · v0.9.3 Beta · Russian UI · “Гость” is the default display name</figcaption>
          </figure>
        </div>
      </section>
      <section className="wrap py-12" id="authentication">
        <p className="eyebrow">MINECRAFT SERVICES</p>
        <h2 className="pixel text-3xl font-bold md:text-4xl">Sign-in and license checks</h2>
        <p className="mt-4 max-w-3xl"><strong>Development status.</strong> Beta {siteConfig.version} is a private test build with Microsoft sign-in configured for testing. End-to-end sign-in and gameplay on Windows have not yet been confirmed. No public download is available yet. The screenshot shows the festive v0.9.3 Beta interface.</p>
        <p className="mt-3 max-w-3xl"><strong>Guest access.</strong> You can manage profiles, prepare game files and change the name shown in VELTRIX before signing in. That name never replaces your Minecraft identity. A guest cannot launch a single-player game or join a server through VELTRIX.</p>
        <p className="muted mt-3 max-w-3xl">The steps below describe how sign-in is designed to work. End-to-end testing with Minecraft Services is still pending. The launcher uses the OAuth 2.0 device code flow and requests <code>XboxLive.signin</code> for Xbox authentication and <code>offline_access</code> to renew the session. Session renewal does not enable offline play.</p>
        <ol className="mt-8 grid gap-6 lg:grid-cols-3">
          {checks.map(([heading, detail, endpoint], i) => (
            <li key={heading} className="vx-card flex min-w-0 flex-col p-6">
              <span className="pixel accent text-2xl">0{i+1}</span>
              <h3 className="mt-3 text-xl font-semibold">{heading}</h3>
              <p className="muted mt-3 mb-5">{detail}</p>
              <code className="mt-auto text-sm [overflow-wrap:anywhere]">{endpoint}</code>
            </li>
          ))}
        </ol>
        <p className="mt-8 max-w-3xl text-sm">Only enter a device code for a sign-in you started yourself. Never send anyone a code, password or session token. This website does not handle sign-in.</p>
      </section>
      <section className="wrap pb-14">
        <h2 className="pixel mb-4 text-3xl">Project and support</h2>
        <Publisher english />
        <div className="prose mt-5 flex flex-wrap gap-5">
          <Link href="/en/privacy">Privacy policy</Link>
          <Link href="/en/terms">Terms of use</Link>
          <Link href="/en/support">Support</Link>
          <a href={siteConfig.repoUrl}>Project repository</a>
        </div>
      </section>
    </article>
  );
}
