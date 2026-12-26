import { PlayVideoLink } from "@/components/site/play-video-link";
import { Container } from "@/components/site/section";
import { teaserVideoId } from "@/components/site/teaser";
import { Button } from "@/components/ui/button";
import { useTranslations } from "next-intl";
import Image from "next/image";

export function Hero() {
  const t = useTranslations("hero");

  return (
    <section id="top" className="bg-mist overflow-hidden">
      <Container className="relative z-10 pt-7 md:pt-14">
        <div className="flex max-w-190 flex-col items-start gap-5.5">
          <h1 className="text-[2.375rem] leading-[1.05] font-bold tracking-[-0.035em] text-balance md:text-6xl xl:text-[4.375rem]">
            {t("lead")}
          </h1>
          <p className="max-w-[54ch] text-lg text-pretty">{t("sub")}</p>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg">
              <PlayVideoLink href="#video" videoId={teaserVideoId}>
                {t("cta")}
              </PlayVideoLink>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <a href="#contact">{t("contactCta")}</a>
            </Button>
          </div>
        </div>
      </Container>
      <Image
        src="/media/illustrations/commute.svg"
        alt={t("illustrationAlt")}
        width={1440}
        height={620}
        priority
        className="mt-[clamp(-11.875rem,-12vw,-1.25rem)] h-[clamp(18.75rem,43vw,47.5rem)] w-full object-cover object-bottom"
      />
    </section>
  );
}
