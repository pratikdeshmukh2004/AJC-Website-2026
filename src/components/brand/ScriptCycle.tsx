"use client";

import { useEffect, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { cn } from "@/lib/utils";
// Static imports: Next fingerprints the files and applies the basePath itself.
import english from "../../../public/images/brand/scripts/english.svg";
import gurmukhi from "../../../public/images/brand/scripts/gurmukhi.svg";
import bengali from "../../../public/images/brand/scripts/bengali.svg";
import devanagari from "../../../public/images/brand/scripts/devanagari.svg";
import tibetan from "../../../public/images/brand/scripts/tibetan.svg";
import urdu from "../../../public/images/brand/scripts/urdu.svg";

/**
 * One mark on the shared canvas: the width its ink actually covers, and the
 * scale that evens out how large it reads next to the others (the ink areas
 * range from 6.4k to 14.7k px², so unscaled the marks jump in size).
 */
export type BrandScript = { src: StaticImageData; inkWidth: number; scale?: number };

/** Every script SVG sits centred on this canvas (px). */
const CANVAS_WIDTH = 228;

/**
 * "Apeksha Jain" in five scripts (Figma: Branding System, node 2936:1959). All
 * share one 228x76 canvas with the mark centred, in cream #F8F7F2 for use over
 * photos and dark bands. The English mark is left out on purpose (final review).
 */
export const BRAND_SCRIPTS: BrandScript[] = [
  { src: gurmukhi, inkWidth: 224 },
  { src: bengali, inkWidth: 208, scale: 0.95 },
  { src: devanagari, inkWidth: 133, scale: 1.25 },
  { src: tibetan, inkWidth: 223, scale: 0.82 },
  { src: urdu, inkWidth: 141 },
];

/** Phone footer only: there the cycling mark is the only name shown, so English leads it. */
export const BRAND_SCRIPTS_WITH_ENGLISH: BrandScript[] = [
  { src: english, inkWidth: 200 },
  ...BRAND_SCRIPTS,
];

/**
 * Cross-fades the script signatures every `intervalMs`
 * (review feedback: the original 0.5s hard cut read as choppy). Size it with a
 * width class; `align="start"` lines every mark up on its left edge instead of
 * centring it (e.g. in the footer), and `align="start-md"` does that from the
 * `md` breakpoint up while staying centred below it.
 *
 * Purely decorative: the name is already in the page header, so the whole
 * block is hidden from assistive tech. With a single script, or when the
 * visitor prefers reduced motion, the first script stays still.
 */
export function ScriptCycle({
  scripts = BRAND_SCRIPTS,
  intervalMs = 1800,
  align = "center",
  className,
  style,
}: {
  scripts?: BrandScript[];
  intervalMs?: number;
  align?: "center" | "start" | "start-md";
  className?: string;
  style?: React.CSSProperties;
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (scripts.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % scripts.length), intervalMs);
    return () => clearInterval(t);
  }, [scripts.length, intervalMs]);

  return (
    <div className={cn("relative", className)} style={style} aria-hidden>
      {scripts.map(({ src, inkWidth, scale = 1 }, i) => (
        // All scripts stay mounted (stacked) so swapping never waits on a load.
        // They cross-fade rather than cut, so the swap does not read as a jump.
        <Image
          key={src.src}
          src={src}
          alt=""
          loading="eager"
          className={cn(
            "h-auto w-full max-w-none transition-opacity duration-[800ms] ease-in-out",
            i === 0 ? "relative" : "absolute inset-0",
            i === index ? "opacity-100" : "opacity-0",
            align === "start" && "translate-x-(--script-shift)",
            align === "start-md" && "md:translate-x-(--script-shift)",
          )}
          style={
            {
              scale,
              // Shift left by the empty margin either side of the (scaled) ink.
              "--script-shift":
                align === "center"
                  ? undefined
                  : `-${(((CANVAS_WIDTH - inkWidth * scale) / 2 / CANVAS_WIDTH) * 100).toFixed(2)}%`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
