import { Button } from "@/components/ui/button";
import { HeroVideo } from "@/components/site/hero-video";
import { PlayVideoLink } from "@/components/site/play-video-link";
import { Wordmark } from "@/components/site/wordmark";
import { YouTubeEmbed } from "@/components/site/youtube-embed";
import { useTranslations } from "next-intl";
import Image from "next/image";

const teaserVideoId = "wBGHEWJOHyo";

export function Hero() {
  const t = useTranslations();

  return (
    <section
      id="top"
      className="overflow-hidden bg-accent pt-20 text-accent-foreground"
    >
      <div className="wrap">
        <h1 id="hero-wordmark">
          <span className="sr-only">{t("hero.title")}</span>
          <Wordmark className="mx-auto w-full md:max-w-[min(100%,150svh)]" />
        </h1>
      </div>

      <div className="wrap mt-8 grid gap-10 md:mt-10 md:grid-cols-[5fr_7fr] md:gap-12">
        <div className="pb-2 md:pb-16">
          <p className="display text-2xl lg:text-3xl">{t("hero.lead")}</p>
          <p className="mt-5 max-w-prose text-lg">{t("hero.sub")}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <PlayVideoLink href="#video" videoId={teaserVideoId}>
                {t("hero.cta")}
              </PlayVideoLink>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-2 border-primary bg-transparent shadow-none hover:bg-primary hover:text-primary-foreground"
            >
              <a href="#contact">{t("hero.contactCta")}</a>
            </Button>
          </div>
        </div>

        <div
          id="video"
          className="relative -mx-5 aspect-video scroll-mt-20 self-end overflow-hidden bg-primary md:mx-0 md:mr-[calc(-1*max(clamp(1.25rem,4vw,3rem),(100vw-80rem)/2+3rem))] md:rounded-tl-[4rem]"
        >
          <YouTubeEmbed
            id={teaserVideoId}
            title={t("hero.teaserTitle")}
            playLabel={t("technique.play")}
            poster={
              <>
                <Image
                  src="/media/relaxen-poster.webp"
                  alt=""
                  fill
                  priority
                  sizes="(min-width: 768px) 60vw, 100vw"
                  className="object-cover"
                />
                <HeroVideo src="/media/relaxen.mp4" />
              </>
            }
          />
        </div>
      </div>
    </section>
  );
}
