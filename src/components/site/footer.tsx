import { Wordmark } from "@/components/site/wordmark";
import { localeMeta } from "@/i18n/locales";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { useLocale, useTranslations } from "next-intl";

export function Footer() {
  const t = useTranslations("footer");
  const locale = useLocale();
  const year = new Date().getFullYear();

  return (
    <footer className="overflow-hidden bg-primary text-primary-foreground">
      <div className="wrap flex flex-col gap-6 py-12 text-sm text-white/80 md:flex-row md:items-center md:justify-between">
        <div>
          <Wordmark className="w-44 text-accent" />
          <p className="sr-only">the dijker</p>
          <p className="mt-3 text-base">{t("tagline")}</p>
        </div>
        <nav aria-label={t("language")} className="flex gap-4">
          {routing.locales.map((l) => (
            <Link
              key={l}
              href="/"
              locale={l}
              hrefLang={l}
              aria-current={l === locale ? "page" : undefined}
              className="underline-offset-4 hover:text-white hover:underline aria-[current=page]:font-semibold aria-[current=page]:text-white"
            >
              {localeMeta[l]?.label}
            </Link>
          ))}
        </nav>
        <div className="md:text-right">
          <p>{t("trademark")}</p>
          <p>
            © {year} the dijker. {t("rights")}
          </p>
          <p>
            {t("credit")}{" "}
            <a
              href={`https://rutgerpronk.com/${locale === "nl" ? "nl" : "en"}`}
              className="underline-offset-4 hover:text-white hover:underline"
            >
              Rutger Pronk
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
