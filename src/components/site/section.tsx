import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function Container({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-310 px-5 md:px-12", className)}>
      {children}
    </div>
  );
}

export function SectionHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="text-4xl leading-[1.05] font-bold tracking-tight text-balance md:text-5xl xl:text-[3.375rem]">
      {children}
    </h2>
  );
}
