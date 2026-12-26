import { Container, SectionHeading } from "@/components/site/section";
import { Teaser } from "@/components/site/teaser";
import { useTranslations } from "next-intl";
import Image from "next/image";

const items = ["comfort", "protection", "fast", "free", "boot"] as const;

export function Properties() {
  const t = useTranslations("dijker");

  return (
    <section id="dijker">
      <Container className="space-y-16 py-16 md:space-y-28 md:py-28">
        <div className="grid items-center gap-9 lg:grid-cols-2 lg:gap-18">
          <div className="space-y-5">
            <SectionHeading>{t("heading")}</SectionHeading>
            <p className="max-w-[60ch] text-lg text-pretty">{t("body")}</p>
          </div>
          <Teaser />
        </div>

        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-18">
          <div className="space-y-8">
            <SectionHeading>{t("highlightsHeading")}</SectionHeading>
            <Image
              src="/media/illustrations/nose-cover.svg"
              alt=""
              width={700}
              height={620}
              className="aspect-3/2 w-full rounded-3xl object-cover object-[50%_60%] lg:aspect-6/5"
            />
            <p className="max-w-[60ch] text-pretty">
              {t.rich("closing", {
                em: (chunks) => (
                  <strong className="mt-8 block text-xl leading-snug font-bold">
                    {chunks}
                  </strong>
                ),
              })}
            </p>
          </div>

          <div className="divide-border border-border divide-y border-y">
            {items.map((key) => (
              <div
                key={key}
                className="grid gap-x-6 gap-y-1.5 py-6.5 sm:grid-cols-[9.375rem_1fr]"
              >
                <h3 className="text-[1.625rem] leading-tight font-bold tracking-tight">
                  {t(`props.${key}.title`)}
                </h3>
                <p className="text-pretty">{t(`props.${key}.text`)}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
