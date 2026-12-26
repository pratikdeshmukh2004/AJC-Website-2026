import type { CSSProperties } from "react";
import OptimizedImage from "@/components/ui/OptimizedImage";
import { assetPath, cn } from "@/lib/utils";

/**
 * The Travel + Leisure "Best Boutique Stay" banner on the three Virsa pages,
 * linked to the award story. The badge is its own file over the photo (the old
 * flattened banner was blurred); "Best Boutique Stay" is part of the photo.
 * Phone: Figma 390x619 with a 140px badge. From md: 1920 wide, 452px badge.
 * `className` sets the box: spacing, position and the md aspect ratio.
 */
export function AwardBanner({ className, style }: { className: string; style?: CSSProperties }) {
  return (
    <a
      href="https://www.travelandleisureasia.com/in/news/best-domestic-hotels-iba-2025/"
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "block aspect-[390/619] overflow-hidden transition-opacity duration-300 hover:opacity-90",
        className,
      )}
      style={style}
    >
      <OptimizedImage
        src={assetPath("/images/projects/virsa-baltistan/award-cover-mobile.jpg")}
        alt="Travel + Leisure India’s Best Awards 2025: Best Boutique Stay"
        width={390}
        height={619}
        sizes="100vw"
        className="absolute inset-0 h-full w-full object-cover object-top md:hidden"
      />
      {/* 60%: keeps the caption clear of the badge when the photo is cropped to 1103px. */}
      <OptimizedImage
        src={assetPath("/images/projects/virsa-baltistan/award-cover.jpg")}
        alt="Travel + Leisure India’s Best Awards 2025: Best Boutique Stay"
        width={1920}
        height={1387}
        sizes="100vw"
        className="absolute inset-0 hidden h-full w-full object-cover object-[50%_60%] md:block"
      />
      <OptimizedImage
        src={assetPath("/images/projects/virsa-baltistan/award-badge.png")}
        alt=""
        width={876}
        height={885}
        sizes="(min-width: 768px) 24vw, 36vw"
        className="absolute top-1/2 left-1/2 h-auto w-[35.9%] -translate-x-1/2 -translate-y-1/2 md:w-[23.54%]"
      />
    </a>
  );
}
