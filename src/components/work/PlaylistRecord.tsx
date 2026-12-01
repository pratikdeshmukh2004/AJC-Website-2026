import type { CSSProperties } from "react";
import OptimizedImage from "@/components/ui/OptimizedImage";
import { assetPath, cn } from "@/lib/utils";

/**
 * The album sleeve with its record behind it, sticking out to the right
 * (Figma 2823:1674: "image 41", the sleeve, and "image 42", the record, in a
 * 625 x 502 group; the record is 501px across at x+120).
 *
 * The record is the supplied artwork ("0 - Base Layer"); its light band is part
 * of the image, so
 * the part that shows past the sleeve visibly turns while the track plays.
 * Pausing freezes it at its angle (animation-play-state) instead of snapping
 * back. Position and width come from `className` / `style`.
 */
export function PlaylistRecord({
  cover,
  title,
  artist,
  playing,
  sizes,
  className,
  style,
}: {
  cover: string;
  title: string;
  artist: string;
  playing: boolean;
  /** `sizes` for the sleeve and record images. */
  sizes: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div className={cn("aspect-[625/502]", className)} style={style}>
      {/* 33⅓ rpm is 1.8s a turn; 4s reads as calm at this size. */}
      <OptimizedImage
        src={assetPath("/images/projects/farmers-house-cafe/record.png")}
        alt=""
        width={502}
        height={502}
        sizes={sizes}
        className={cn(
          "absolute top-0 left-[19.2%] aspect-square h-full w-auto animate-[spin_4s_linear_infinite] rounded-full motion-reduce:animate-none",
          !playing && "[animation-play-state:paused]",
        )}
      />
      <OptimizedImage
        key={cover}
        src={assetPath(cover)}
        alt={`Album cover: ${title} by ${artist}`}
        width={600}
        height={600}
        sizes={sizes}
        className="absolute top-0 left-0 h-full w-[80.2%] object-cover shadow-[0.4em_0_1.2em_rgb(0_0_0/0.25)]"
      />
    </div>
  );
}
