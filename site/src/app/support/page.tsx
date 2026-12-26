import type { Metadata } from "next";
import { SupportView } from "@/components/SupportView";
import { PageHead } from "@/components/ui";

export const metadata: Metadata = { title: "Поддержка", description: "Помощь и обратная связь по VELTRIX Launcher." };

export default function Page() {
  return (
    <>
      <PageHead eyebrow="SUPPORT" title="ПОДДЕРЖКА" text="Найдите ответ в документации или напишите разработчикам." />
      <SupportView />
    </>
  );
}
