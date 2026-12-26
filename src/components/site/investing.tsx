import { SectionHeading } from "@/components/site/section";
import { useTranslations } from "next-intl";

export function Investing() {
  const t = useTranslations("investing");

  return (
    <section id="investing" className="space-y-5">
      <SectionHeading>{t("heading")}</SectionHeading>
      <p className="max-w-[28em] text-xl text-pretty md:text-[1.375rem] md:leading-normal">
        {t("body")}
      </p>
    </section>
  );
}
