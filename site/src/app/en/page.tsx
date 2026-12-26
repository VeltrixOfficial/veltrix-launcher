import type { Metadata } from "next";
import { Markdown } from "@/components/Markdown";
import { PageHead } from "@/components/ui";
import { gallery, siteConfig } from "@/config/site.config";

export const metadata: Metadata = {
  title: "VELTRIX Launcher for Minecraft: Java Edition",
  description: "An independent Windows launcher for Minecraft: Java Edition. Learn about game profiles, Microsoft sign-in and privacy.",
};

const overview = `## What you can do

Choose a game version, configure a profile and select a server or a single-player world. VELTRIX is an independent beta project for Windows 10 and 11 (x64).

## Microsoft sign-in and game ownership

**Beta 0.2.1 ships without a configured Microsoft application ID.** New users cannot sign in or launch the game in this build. VELTRIX has no offline authentication mode. Playing requires a personal Microsoft account with a valid Minecraft: Java Edition license.

The launcher implements the OAuth device code flow. Once configured, it will display a code for you to enter on Microsoft's sign-in page. Only enter a code from a sign-in you started yourself. You enter your password on Microsoft's site. VELTRIX requests XboxLive.signin for authentication and offline_access to renew the session.

The launcher uses Xbox Live and XSTS to sign in to Minecraft Services. It checks game ownership and retrieves the Java Edition profile so it can start the game with the licensed player's name and UUID.

## Privacy and account removal

The launcher stores settings and game profiles on your computer. When sign-in is enabled, it saves the Minecraft name and UUID, license status, available Xbox identifiers, sign-in time and session tokens in a local file encrypted using Electron safeStorage. The launcher passes the game session to Minecraft at launch. To delete the saved session, open Account (Аккаунт) and choose Unlink account (Отвязать аккаунт). This leaves your game files and preferences intact.

Game and mod downloads contact the relevant file hosts, which receive your IP address. This site stores your theme locally and uses GitHub Pages and Google Fonts. GitHub Issues are public. Keep personal details, tokens and sign-in codes out of reports.

## Project links

[GitHub repository](${siteConfig.repoUrl}) · [Report an issue](${siteConfig.repoUrl}/issues) · [Privacy in Russian](/privacy) · [Terms in Russian](/terms)`;

export default function Page() {
  return (
    <article lang="en">
      <PageHead eyebrow="MINECRAFT: JAVA EDITION" title="VELTRIX LAUNCHER" text="Manage game versions, profiles and servers on Windows." />
      <div className="wrap max-w-3xl py-10">
        <img src={gallery[0].src} alt="VELTRIX home screen with the black hole wallpaper, Minecraft version selector and Play button" />
        <Markdown source={overview} />
      </div>
    </article>
  );
}
