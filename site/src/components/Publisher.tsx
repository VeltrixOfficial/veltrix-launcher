import { siteConfig } from "@/config/site.config";

export function Publisher({ english = false }: { english?: boolean }) {
  const { publisher, contact, repoUrl } = siteConfig;
  return (
    <div className="space-y-2 [overflow-wrap:anywhere]">
      <p>
        <a className="font-semibold underline" href={"https://github.com/" + publisher}>{publisher}</a>{" "}
        {english ? "publishes VELTRIX Launcher and is responsible for its development and support." : "отвечает за разработку, публикацию и поддержку VELTRIX Launcher."}
      </p>
      <p>
        {english ? "Contact the project" : "Связаться с разработчиком"}{" · "}
        {contact ? (
          <a className="underline" href={"mailto:" + contact}>{contact}</a>
        ) : (
          <a className="underline" href={repoUrl + "/issues/new?template=support.yml"}>
            {english ? "Open a public support ticket on GitHub" : "Создать открытое обращение на GitHub"}
          </a>
        )}
      </p>
    </div>
  );
}
