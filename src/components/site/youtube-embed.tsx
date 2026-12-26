"use client";

import { Play } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";

const playEvent = "dijker:play-video";

// Lets a button elsewhere on the page start a specific embed.
export function playVideo(id: string) {
  window.dispatchEvent(new CustomEvent<string>(playEvent, { detail: id }));
}

// The YouTube player costs ~850 KB of JS/CSS, so it only loads once someone
// actually wants to watch.
export function YouTubeEmbed({
  id,
  title,
  poster,
  playLabel,
}: {
  id: string;
  title: string;
  poster: ReactNode;
  playLabel: string;
}) {
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const onPlay = (event: Event) => {
      if ((event as CustomEvent<string>).detail === id) setPlaying(true);
    };
    window.addEventListener(playEvent, onPlay);
    return () => window.removeEventListener(playEvent, onPlay);
  }, [id]);

  if (playing) {
    return (
      <iframe
        className="h-full w-full"
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`${playLabel}: ${title}`}
      className="group relative block h-full w-full cursor-pointer"
    >
      {poster}
      <span className="absolute bottom-4 left-4 flex size-16 items-center justify-center rounded-full bg-accent text-accent-foreground transition-transform group-hover:scale-110 md:bottom-6 md:left-6">
        <Play className="ml-1 size-7 fill-current" />
      </span>
    </button>
  );
}
