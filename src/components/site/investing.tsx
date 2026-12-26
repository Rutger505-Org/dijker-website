import { Button } from "@/components/ui/button";
import { useTranslations } from "next-intl";

export function Investing() {
  const t = useTranslations("investing");

  return (
    <section id="investing" className="bg-accent text-accent-foreground">
      <div className="wrap grid gap-6 py-20 md:grid-cols-[5fr_7fr] md:gap-16 md:py-28">
        <h2 className="display text-4xl md:text-5xl">{t("heading")}</h2>
        <div>
          <p className="max-w-3xl text-xl leading-relaxed font-medium md:text-2xl md:leading-relaxed">
            {t("body")}
          </p>
          <Button asChild size="lg" className="mt-8">
            <a href="#contact">{t("cta")}</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
