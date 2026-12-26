import { BeltDriveDemo } from "@/components/site/belt-drive-demo";
import { PlayVideoLink } from "@/components/site/play-video-link";
import { YouTubeEmbed } from "@/components/site/youtube-embed";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";

const animationVideoId = "ZofyjBrF9A8";

export function Technique() {
  const t = useTranslations("technique");

  return (
    <section id="technique">
      <div className="bg-primary text-primary-foreground">
        <div className="wrap py-20 md:py-28">
          <h2 className="display text-4xl md:text-5xl">{t("heading")}</h2>

          <div className="mt-12 grid items-center gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
            <div>
              <h3 className="display text-2xl text-accent md:text-3xl">
                {t("driveTitle")}
              </h3>
              <p className="mt-5 max-w-prose text-lg">{t("drive")}</p>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="mt-7 border-2 border-white bg-transparent shadow-none hover:bg-white hover:text-primary"
              >
                <PlayVideoLink href="#animation" videoId={animationVideoId}>
                  <Play className="fill-current" />
                  {t("driveCta")}
                </PlayVideoLink>
              </Button>
            </div>
            <BeltDriveDemo />
          </div>

          <div className="mt-20 grid gap-8 md:grid-cols-2">
            <figure id="animation" className="scroll-mt-24">
              <div className="aspect-video overflow-hidden rounded-lg bg-black">
                <YouTubeEmbed
                  id={animationVideoId}
                  title="the dijker, spiral belt drive animation"
                  playLabel={t("play")}
                  poster={
                    <Image
                      src="/media/spiral-belt-animation-poster.webp"
                      alt=""
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover"
                    />
                  }
                />
              </div>
              <figcaption className="mt-3 text-white/80">
                {t("videoAnimation")}
              </figcaption>
            </figure>
            <figure>
              <div className="aspect-video overflow-hidden rounded-lg bg-black">
                <video
                  className="h-full w-full"
                  src="/media/dijker_aandrijving.mp4"
                  poster="/media/dijker_aandrijving-poster.webp"
                  aria-label={t("videoDrive")}
                  controls
                  playsInline
                  preload="none"
                />
              </div>
              <figcaption className="mt-3 text-white/80">
                {t("videoDrive")}
              </figcaption>
            </figure>
          </div>
        </div>
      </div>

      <div className="grid bg-[#d1dadb] md:grid-cols-2">
        <Image
          src="/media/alibre.webp"
          alt={t("schematicAlt")}
          width={1072}
          height={805}
          sizes="(min-width: 768px) 50vw, 100vw"
          className="h-full w-full object-cover"
        />
        <div className="flex max-w-2xl flex-col justify-center px-5 py-14 md:px-12 lg:px-16">
          <h3 className="display text-3xl md:text-4xl">{t("chassisTitle")}</h3>
          <p className="mt-5 text-lg">{t("chassis")}</p>
          <p className="mt-5 text-muted-foreground">{t("schematic")}</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2">
        <div className="flex max-w-2xl flex-col justify-center px-5 py-14 md:ml-auto md:px-12 lg:px-16">
          <h3 className="display text-3xl md:text-4xl">{t("brakesTitle")}</h3>
          <p className="mt-5 text-lg">{t("brakes")}</p>
        </div>
        <Image
          src="/media/brake_lever.webp"
          alt={t("brakesAlt")}
          width={1600}
          height={764}
          sizes="(min-width: 768px) 70vw, 100vw"
          className="aspect-[4/3] h-full w-full object-cover object-[70%_50%] max-md:order-first"
        />
      </div>

      <div className="relative bg-accent text-accent-foreground md:grid md:grid-cols-[7fr_5fr]">
        <Image
          src="/media/img007.webp"
          alt={t("awardAlt")}
          width={1600}
          height={1200}
          sizes="(min-width: 768px) 60vw, 100vw"
          className="h-full w-full object-cover"
        />
        <div className="flex max-w-xl flex-col justify-end px-5 py-14 md:px-12 lg:p-16">
          <h3 className="display text-3xl md:text-4xl">{t("awardTitle")}</h3>
          <p className="mt-5 text-lg">{t("award")}</p>
          <a
            href="https://www.spezialradmesse.de/erfinderlabor.html"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 self-start font-semibold underline decoration-2 underline-offset-4 hover:decoration-4"
          >
            {t("awardLink")}
          </a>
        </div>
      </div>
    </section>
  );
}
