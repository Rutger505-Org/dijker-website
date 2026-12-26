import { useTranslations } from "next-intl";
import Image from "next/image";
import { FileText } from "lucide-react";

const downloads = [
  { href: "/media/EHPVA-magazine-2020.pdf", label: "download1" },
  { href: "/media/Ligfiets-2020.pdf", label: "download2" },
] as const;

export function Creator() {
  const t = useTranslations("creator");

  return (
    <section id="creator">
      <div className="wrap grid items-center gap-10 py-20 md:grid-cols-[5fr_7fr] md:gap-16 md:py-28">
        <Image
          src="/media/uitvinder.webp"
          alt={t("name")}
          width={727}
          height={884}
          sizes="(min-width: 768px) 40vw, 100vw"
          className="h-auto w-full rounded-lg"
        />

        <div>
          <h2 className="display text-4xl md:text-5xl">{t("heading")}</h2>
          <p className="mt-6 text-xl font-semibold">{t("name")}</p>
          <p className="text-muted-foreground">{t("role")}</p>
          <div className="mt-6 max-w-prose space-y-5 text-lg">
            <p>{t("body1")}</p>
            <p>{t("body2")}</p>
          </div>

          <h3 className="mt-10 font-semibold">{t("downloads")}</h3>
          <ul className="mt-3 max-w-prose border-t border-border">
            {downloads.map(({ href, label }) => (
              <li key={href} className="border-b border-border">
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 py-3.5 underline-offset-4 hover:underline"
                >
                  <FileText className="size-5 shrink-0" aria-hidden />
                  {t(label)}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
