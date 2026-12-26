"use client";

import { LanguageSwitcher } from "@/components/site/language-switcher";
import { Wordmark } from "@/components/site/wordmark";
import { cn } from "@/lib/utils";
import { localePath } from "@/lib/site";
import { Menu, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState } from "react";

const sections = [
  "dijker",
  "technique",
  "creator",
  "investing",
  "contact",
] as const;

// Over the hero the large wordmark is already in view, so the small one only
// appears once that has scrolled away.
export function Header({ overHero = false }: { overHero?: boolean }) {
  const t = useTranslations("nav");
  const home = localePath(useLocale());
  const [open, setOpen] = useState(false);
  const [showLogo, setShowLogo] = useState(!overHero);

  useEffect(() => {
    const wordmark = document.getElementById("hero-wordmark");
    if (!overHero || !wordmark) return;
    const observer = new IntersectionObserver(
      ([entry]) => setShowLogo(!entry?.isIntersecting),
      { rootMargin: "-64px 0px 0px" },
    );
    observer.observe(wordmark);
    return () => observer.disconnect();
  }, [overHero]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-accent text-accent-foreground">
      <div className="wrap flex h-16 items-center justify-between">
        <a href={`${home}#top`} aria-label="the dijker" className={cn(
            "transition-opacity focus-visible:opacity-100 motion-reduce:transition-none",
            !showLogo && "opacity-0",
          )}
        >
          <Wordmark className="h-9" />
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {sections.map((s) => (
            <a
              key={s}
              href={`${home}#${s}`}
              className="font-medium decoration-2 underline-offset-8 hover:underline"
            >
              {t(s)}
            </a>
          ))}
          <LanguageSwitcher />
        </nav>

        <div className="flex items-center gap-4 md:hidden">
          <LanguageSwitcher />
          <button
            type="button"
            aria-label="Menu"
            aria-expanded={open}
            className="-mr-2.5 p-2.5"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-accent-foreground/25 bg-accent px-6 py-4 md:hidden">
          <ul className="flex flex-col gap-3">
            {sections.map((s) => (
              <li key={s}>
                <a
                  href={`${home}#${s}`}
                  onClick={() => setOpen(false)}
                  className="block py-2 text-lg font-medium"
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
