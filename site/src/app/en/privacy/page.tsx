import { Markdown } from "@/components/Markdown";
import { PageHead } from "@/components/ui";
import { Publisher } from "@/components/Publisher";

export const metadata = { title: "Privacy policy", description: "What VELTRIX stores, why it contacts Microsoft and how to remove a saved session." };

const text = `## On your computer

VELTRIX stores preferences, profiles, server addresses, appearance settings and launch options on your computer. The interface also keeps the last player name and an optional display name locally. Game output is saved in local logs that may contain player names, server addresses and file paths. When upgrading from KIVENTH, it may copy preferences and an encrypted session from the old data folder. The original folder remains on disk.

The home layout, up to 50 notifications and copies of imported interface sounds stay on your device. You can clear the notification history using the bell and reset sounds in Settings.

## Microsoft sign-in

Microsoft sign-in is configured for testing in version 1.0.4. The following describes the intended sign-in flow. You enter the device code on Microsoft’s website. VELTRIX does not ask for your Microsoft password. It uses Microsoft, Xbox Live and Minecraft Services to authenticate, check game ownership and retrieve your Java Edition profile.

The launcher requests XboxLive.signin to sign in through Xbox and offline_access to renew the session. It stores the Minecraft name and UUID, license status, available Xbox identifiers, account link time, and a Minecraft access token, a Microsoft refresh token when provided, and expiration information. It encrypts the local session file using Electron safeStorage. At launch it passes the game profile and Minecraft session token to the game.

## Removing a saved account

The saved session stays on the computer until you unlink or replace it. Open **Account (Аккаунт)** and choose **Unlink account (Отвязать аккаунт)** to delete the launcher’s session file. Game files, logs, local preferences and the old KIVENTH folder remain on disk. In the original beta, a legacy session file left in that folder may be copied back at startup. You can also [manage application permissions at Microsoft](https://account.live.com/consent/Manage).

## Downloads and online services

Downloading game files or mods contacts the relevant hosts, including Mojang, Fabric, Forge and sources specified by your modpack. When you join a server, its operator receives connection data. These services can see your IP address. See the [Microsoft Privacy Statement](https://privacy.microsoft.com/privacystatement).

## Website and support

This website stores your theme preference in local storage. It uses no advertising cookies or analytics. GitHub Pages logs IP addresses for security. Google Fonts receives request data, including your IP address, when serving fonts.

Reports on GitHub Issues are public. Remove personal data, sign-in codes and tokens from logs and screenshots. Read the [GitHub Privacy Statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement) or [contact the project](/en/support).`;

export default function Page() {
  return <>
    <PageHead eyebrow="VELTRIX LAUNCHER" title="Privacy policy" text="The Windows launcher and this website" />
    <div className="wrap max-w-3xl py-10"><Publisher english /><Markdown source={text} /></div>
  </>;
}
