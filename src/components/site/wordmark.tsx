import { cn } from "@/lib/utils";

const mask = "url(/media/dijker-wordmark.svg) center / contain no-repeat";

// The logo lettering as a mask, so it takes the current text colour.
export function Wordmark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("block aspect-[1375/369] bg-current", className)}
      style={{ mask, WebkitMask: mask }}
    />
  );
}
