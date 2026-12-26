"use client";

import { localeMeta } from "@/i18n/locales";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { useLocale, useTranslations } from "next-intl";

export function LanguageSwitcher() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();

  return (
    <nav aria-label={t("language")} className="flex">
      {routing.locales.map((l) => (
        <Link
          key={l}
          href={pathname}
          locale={l}
          hrefLang={l}
          aria-label={localeMeta[l]?.label}
          aria-current={l === locale ? "page" : undefined}
          className="px-1.5 py-3 uppercase underline-offset-4 hover:underline aria-[current=page]:font-bold"
        >
          {l}
        </Link>
      ))}
    </nav>
  );
}
