import type { Metadata } from "next";
import { Markdown } from "@/components/Markdown";
import { PageHead } from "@/components/ui";

export const metadata: Metadata = { title: "Пользовательское соглашение" };

const text = `## Beta-версия

VELTRIX Launcher находится в разработке и предоставляется «как есть». Возможны ошибки. Сохраняйте копии важных миров и настроек.

## Minecraft

VELTRIX не связан с Mojang или Microsoft и не одобрен ими. Для игры нужна лицензионная копия Minecraft, а использование игры регулируется правилами Mojang.

## Загрузки

Скачивайте лаунчер только по ссылкам с этого сайта.

## Изменения

Соглашение может обновляться вместе с проектом. Вопросы отправляйте через [поддержку](/support).`;

export default function Page() {
  return (
    <>
      <PageHead eyebrow="LEGAL" title="СОГЛАШЕНИЕ" />
      <div className="wrap max-w-3xl py-12"><Markdown source={text} /></div>
    </>
  );
}
