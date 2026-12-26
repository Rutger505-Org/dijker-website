import { YouTubeEmbed } from "@/components/site/youtube-embed";
import { useTranslations } from "next-intl";

export const teaserVideoId = "wBGHEWJOHyo";

export function Teaser() {
  const t = useTranslations();

  return (
    <div
      id="video"
      className="aspect-video scroll-mt-28 overflow-hidden rounded-3xl bg-black"
    >
      <YouTubeEmbed
        id={teaserVideoId}
        title={t("hero.teaserTitle")}
        poster="/media/teaser-poster-wide.webp"
        playLabel={t("technique.play")}
      />
    </div>
  );
}
