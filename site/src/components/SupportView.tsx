import { Publisher } from "./Publisher";
import Link from "next/link";
import { siteConfig } from "@/config/site.config";

export function SupportView() {
  return (
    <section className="wrap max-w-3xl py-12">
      <Publisher />
      <p className="my-6">
        Чтобы сообщить об ошибке, укажите версию VELTRIX, версию Windows и шаги для повторения ошибки.
        Обращения на GitHub публичны. Не публикуйте личные данные, пароли, коды входа и токены.
      </p>
      <Link href="/docs" className="btn btn-ghost">Документация</Link>{" "}
      <a className="btn btn-primary" href={siteConfig.repoUrl + "/issues"}>Открытые обращения</a>
    </section>
  );
}
