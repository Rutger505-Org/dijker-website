"use client";

import { LanguageSwitcher } from "@/components/site/language-switcher";
import { Container } from "@/components/site/section";
import { localePath } from "@/lib/site";
import { Menu, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { useState } from "react";

const sections = [
  "dijker",
  "technique",
  "creator",
  "investing",
  "contact",
] as const;

export function Header() {
  const t = useTranslations("nav");
  const home = localePath(useLocale());
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-mist sticky top-0 z-50">
      <Container className="flex h-20 items-center justify-between">
        <a href={`${home}#top`} aria-label="the dijker">
          <Image
            src="/media/dijker-logo-ink.svg"
            alt="the dijker"
            width={164}
            height={44}
            priority
            className="h-11 w-auto"
          />
        </a>

        <div className="hidden items-center gap-6.5 lg:flex">
          <nav className="flex gap-6.5">
            {sections.map((s) => (
              <a
                key={s}
                href={`${home}#${s}`}
                className="py-3 font-semibold underline-offset-4 hover:underline"
              >
                {t(s)}
              </a>
            ))}
          </nav>
          <LanguageSwitcher />
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <LanguageSwitcher />
          <button
            type="button"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="-mr-2.5 flex size-11 items-center justify-center"
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </Container>

      {open && (
        <nav className="border-foreground/15 bg-mist absolute inset-x-0 border-t px-5 py-3 shadow-lg md:px-12 lg:hidden">
          <ul>
            {sections.map((s) => (
              <li key={s}>
                <a
                  href={`${home}#${s}`}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-lg font-semibold"
                >
                  {t(s)}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
