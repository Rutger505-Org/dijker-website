"use client";

import { Play } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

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
  poster: string;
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
      <Image
        src={poster}
        alt=""
        fill
        sizes="(min-width: 768px) 50vw, 100vw"
        className="object-cover"
      />
      <span className="bg-lime text-primary absolute bottom-5 left-5 flex size-16 items-center justify-center rounded-full transition-transform group-hover:scale-110">
        <Play className="ml-1 size-7 fill-current" />
      </span>
    </button>
  );
}
