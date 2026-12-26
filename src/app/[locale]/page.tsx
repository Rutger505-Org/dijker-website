import { Contact } from "@/components/site/contact";
import { Creator } from "@/components/site/creator";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { Investing } from "@/components/site/investing";
import { Properties } from "@/components/site/properties";
import { Container } from "@/components/site/section";
import { Technique } from "@/components/site/technique";
import { routing } from "@/i18n/routing";
import {
  languageAlternates,
  localeUrl,
  ogImage,
  ogLocales,
  siteName,
} from "@/lib/site";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  const title = t("metadata.title");
  const description = t("metadata.description");
  const canonical = localeUrl(locale);
  const image = { ...ogImage, alt: t("technique.awardAlt") };

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: languageAlternates(),
    },
    openGraph: {
      type: "website",
      siteName,
      title,
      description,
      url: canonical,
      locale: ogLocales[locale],
      alternateLocale: routing.locales
        .filter((l) => l !== locale)
        .map((l) => ogLocales[l]),
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Properties />
        <Technique />
        <Creator />
        <div className="bg-mist">
          <Container className="grid gap-12 py-16 md:py-28 lg:grid-cols-2 lg:gap-18">
            <Investing />
            <Contact />
          </Container>
          <Image
            src="/media/illustrations/arrival.svg"
            alt=""
            width={1440}
            height={130}
            className="h-[clamp(5.625rem,9vw,10.625rem)] w-full object-cover object-[22%_100%]"
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
