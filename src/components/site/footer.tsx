import { Container } from "@/components/site/section";
import { useLocale, useTranslations } from "next-intl";

export function Footer() {
  const t = useTranslations("footer");
  const locale = useLocale();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-petrol text-[0.9375rem] text-white">
      <Container className="flex flex-col gap-x-10 gap-y-2.5 py-7 lg:flex-row lg:justify-between">
        <p className="shrink-0">the dijker, {t("tagline")}</p>
        <p className="text-balance">{t("trademark")}</p>
        <p className="text-balance lg:text-right">
          © {year} the dijker. {t("rights")} {t("credit")}{" "}
          <a
            href={`https://rutgerpronk.com/${locale === "nl" ? "nl" : "en"}`}
            className="underline-offset-4 hover:underline"
          >
            Rutger Pronk
          </a>
        </p>
      </Container>
    </footer>
  );
}
