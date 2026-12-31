import { Publisher } from "@/components/Publisher";
import type { Metadata } from "next";
import { Markdown } from "@/components/Markdown";
import { PageHead } from "@/components/ui";

export const metadata: Metadata = { title: "Пользовательское соглашение" };

const text = `## VELTRIX Launcher

VELTRIX Launcher находится в разработке и предоставляется «как есть». Возможны ошибки. Сохраняйте копии важных миров и настроек.

## Minecraft

VELTRIX не связан с Mojang или Microsoft и не одобрен ими. Для игры нужна лицензионная копия Minecraft, пользоваться игрой следует в соответствии с [лицензионным соглашением Minecraft](https://www.minecraft.net/en-us/eula) и [правилами использования](https://www.minecraft.net/en-us/usage-guidelines).

## Загрузки

VELTRIX не предоставляет лицензию на игру. Скачивайте лаунчер только по ссылкам с этого сайта.

## Изменения

Соглашение может обновляться вместе с проектом. Вопросы отправляйте через [поддержку](/support).`;

export default function Page() {
  return (
    <>
      <PageHead eyebrow="ПРАВОВАЯ ИНФОРМАЦИЯ" title="СОГЛАШЕНИЕ" />
      <div className="wrap max-w-3xl py-12"><Publisher /><Markdown source={text} /></div>
    </>
  );
}
