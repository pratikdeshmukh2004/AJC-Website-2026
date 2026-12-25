import type { ReactNode } from "react";
import OptimizedImage from "@/components/ui/OptimizedImage";
import { cn } from "@/lib/utils";

/**
 * Phone cover of a project page: one size for every project, exactly the first
 * window (client review: "make this size the same across all … should not
 * scroll down"). Each page keeps its own desktop cover and hides this one from
 * its canvas breakpoint up, with `className`.
 *
 * It sits in normal flow above the page's phone canvas, which pulls itself up
 * by the Figma cover height so that its own coordinates stay as drawn.
 */
export function PhoneCover({
  src,
  alt,
  width,
  height,
  place,
  year,
  placeAtBase = false,
  imgClassName,
  className,
}: {
  /** Image path, already prefixed with assetPath(). */
  src: string;
  alt: string;
  width: number;
  height: number;
  /** "AJC in …" line. */
  place: ReactNode;
  year: ReactNode;
  /** Sets the "AJC in …" line just above the year instead of mid-cover. */
  placeAtBase?: boolean;
  /** Crop, e.g. `object-[44%_50%]`. */
  imgClassName?: string;
  className?: string;
}) {
  return (
    <div className={cn("relative h-svh w-full overflow-hidden", className)}>
      <OptimizedImage
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority
        // The landscape photos are drawn far wider than the phone to fill its height.
        sizes="400vw"
        className={cn("absolute inset-0 h-full w-full object-cover", imgClassName)}
      />
      <p
        className={cn(
          "font-helvetica absolute inset-x-0 text-center text-[min(calc(100vw*15/390),24px)] leading-[1.2] font-bold tracking-[0.02em] text-white uppercase opacity-80",
          placeAtBase ? "bottom-[13.5%]" : "top-1/2 -translate-y-1/2",
        )}
      >
        {place}
      </p>
      <p className="font-helvetica absolute inset-x-0 bottom-[9.5%] text-center text-[min(calc(100vw*15/390),24px)] leading-[1.2] font-bold tracking-[0.02em] text-white uppercase opacity-80">
        {year}
      </p>
    </div>
  );
}
