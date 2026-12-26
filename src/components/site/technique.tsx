import { PlayVideoLink } from "@/components/site/play-video-link";
import { Container, SectionHeading } from "@/components/site/section";
import { YouTubeEmbed } from "@/components/site/youtube-embed";
import { Button } from "@/components/ui/button";
import { useTranslations } from "next-intl";
import Image from "next/image";

const animationVideoId = "ZofyjBrF9A8";

const cards = [
  { key: "chassis", image: "alibre", alt: "schematicAlt" },
  { key: "brakes", image: "brake_lever", alt: "brakesAlt" },
  { key: "award", image: "img007", alt: "awardAlt" },
] as const;

export function Technique() {
  const t = useTranslations("technique");

  return (
    <section id="technique" className="bg-petrol text-white">
      <Container className="space-y-16 py-16 md:space-y-18 md:py-28">
        <div className="grid items-center gap-9 lg:grid-cols-2 lg:gap-18">
          <div
            id="animation"
            className="aspect-video scroll-mt-28 overflow-hidden rounded-3xl bg-black max-lg:order-last"
          >
            <YouTubeEmbed
              id={animationVideoId}
              title="the dijker, spiral belt drive animation"
              poster="/media/spiral-belt-animation-poster.webp"
              playLabel={t("play")}
            />
          </div>
          <div className="flex flex-col items-start gap-4.5">
            <SectionHeading>{t("heading")}</SectionHeading>
            <h3 className="text-lime text-2xl font-bold tracking-tight">
              {t("driveTitle")}
            </h3>
            <p className="max-w-[60ch] text-pretty">{t("drive")}</p>
            <Button asChild size="lg" variant="highlight">
              <PlayVideoLink href="#animation" videoId={animationVideoId}>
                {t("driveCta")}
              </PlayVideoLink>
            </Button>
          </div>
        </div>

        <div className="grid gap-x-8 gap-y-12 md:grid-cols-3">
          {cards.map(({ key, image, alt }) => (
            <div key={key} className="space-y-3.5">
              <Image
                src={`/media/${image}.webp`}
                alt={t(alt)}
                width={1072}
                height={804}
                sizes="(min-width: 1240px) 360px, (min-width: 768px) 33vw, 100vw"
                className="aspect-4/3 w-full rounded-2xl object-cover"
              />
              <h3 className="pt-1.5 text-2xl font-bold tracking-tight">
                {t(`${key}Title`)}
              </h3>
              <p className="text-pretty">{t(key)}</p>
              {key === "award" && (
                <a
                  href="https://www.spezialradmesse.de/erfinderlabor.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lime inline-block font-semibold underline underline-offset-4"
                >
                  {t("awardLink")}
                </a>
              )}
            </div>
          ))}
        </div>

        <figure className="grid items-center gap-6 lg:grid-cols-[2fr_1fr] lg:gap-18">
          <video
            className="aspect-video w-full rounded-3xl bg-black object-cover"
            src="/media/dijker_aandrijving.mp4"
            poster="/media/dijker_aandrijving-poster.webp"
            controls
            playsInline
            preload="none"
          />
          <figcaption className="text-xl leading-snug font-bold text-pretty">
            {t("videoDrive")}
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}
