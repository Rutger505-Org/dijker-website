// Validate environment on every page
import "@/env";
import "../globals.css";

import { routing } from "@/i18n/routing";
import { TRPCReactProvider } from "@/trpc/react";
import { hasLocale } from "next-intl";
import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import { type ReactNode } from "react";
import { siteName, siteUrl } from "@/lib/site";
import { structuredData } from "@/lib/structured-data";

// Self-hosted (Fontsource variable, latin) so the Docker build needs no
// network access to Google Fonts, which fails intermittently on CI runners.
const archivo = localFont({
  src: "../../fonts/archivo-latin-variable.woff2",
  weight: "100 900",
  variable: "--font-archivo",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: siteName,
  // No explicit index/follow: they're the default, and stating them clashes
  // with the noindex Next.js adds to 404 pages.
  robots: {
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
};

export const viewport: Viewport = {
  themeColor: "#d9e021",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);

  const jsonLd = await structuredData(locale);

  return (
    <html lang={locale} className={archivo.variable}>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <NextIntlClientProvider>
          <TRPCReactProvider>{children}</TRPCReactProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
