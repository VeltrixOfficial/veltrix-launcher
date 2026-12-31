import { PageHead } from "@/components/ui";
import { Markdown } from "@/components/Markdown";
import { Publisher } from "@/components/Publisher";
import { siteConfig } from "@/config/site.config";

export const metadata = { title: "Terms of use", description: "Conditions for using VELTRIX Launcher and the game license requirement." };

const text = `## VELTRIX Launcher

VELTRIX Launcher is under development and provided as is. You may encounter errors. Back up important worlds and settings before testing a build.

## Game license

Playing requires your own Microsoft account with a valid license for Minecraft: Java Edition. VELTRIX does not include the game or grant a license. The [Minecraft EULA](https://www.minecraft.net/en-us/eula) and [Usage Guidelines](https://www.minecraft.net/en-us/usage-guidelines) apply.

## Downloads and changes

Only use download links published on the VELTRIX website. We may update these terms as the project changes. For questions, [contact the project](/en/support).`;

export default function Page() {
  return <>
    <PageHead eyebrow="VELTRIX LAUNCHER" title="Terms of use" text={siteConfig.disclaimer} />
    <div className="wrap max-w-3xl py-10"><Publisher english /><Markdown source={text} /></div>
  </>;
}
