import { Container, SectionHeading } from "@/components/site/section";
import { useTranslations } from "next-intl";
import Image from "next/image";

const downloads = [
  { key: "download1", href: "/media/EHPVA-magazine-2020.pdf" },
  { key: "download2", href: "/media/Ligfiets-2020.pdf" },
] as const;

export function Creator() {
  const t = useTranslations("creator");

  return (
    <section id="creator">
      <Container className="grid items-center gap-10 py-16 md:grid-cols-2 md:py-28 lg:gap-18">
        <Image
          src="/media/uitvinder.webp"
          alt={t("name")}
          width={727}
          height={884}
          sizes="(min-width: 768px) 480px, 100vw"
          className="aspect-4/5 w-full max-w-120 rounded-3xl object-cover object-[50%_30%]"
        />

        <div className="space-y-4.5">
          <SectionHeading>{t("heading")}</SectionHeading>
          <h3 className="text-2xl font-bold tracking-tight">{t("name")}</h3>
          <p className="max-w-[60ch] text-pretty">{t("body1")}</p>
          <p className="max-w-[60ch] text-pretty">{t("body2")}</p>
          <ul aria-label={t("downloads")}>
            {downloads.map(({ key, href }) => (
              <li key={key}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block py-2 font-semibold underline underline-offset-4"
                >
                  {t(key)}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
