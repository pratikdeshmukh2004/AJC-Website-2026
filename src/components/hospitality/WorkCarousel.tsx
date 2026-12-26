"use client";

import { Children, useState, type ReactElement, type ReactNode } from "react";
import Link from "next/link";
import { cn, swipe, u } from "@/lib/utils";

/**
 * One tile of a {@link WorkCarousel}. It renders nothing itself: the carousel
 * reads its props and draws the tile (size, position, link) around `children`.
 * Leave `href` off for a project that has no page yet.
 */
export function WorkTile(props: { href?: string; label: string; children: ReactNode }) {
  void props;
  return null;
}

/*
  Tile sizes in Figma px. The desktop frame (AJC Hospitality, 1920 wide) has a
  843 x 1061 tile in the middle with 494 x 741 tiles either side, 45px apart.
  The mobile frame (390 wide) has 180 x 226 and 117 x 175, about 6px apart.
  Both read `--u` from the page.
*/
const SIZES = {
  desktop: { frame: 1920, active: { w: 843, h: 1061 }, side: { w: 494, h: 741 }, gap: 45 },
  mobile: { frame: 390, active: { w: 180, h: 226 }, side: { w: 117, h: 175 }, gap: 6 },
};

/**
 * Hospitality "Our Work" row: one tile is enlarged in the middle and the rest
 * sit smaller on either side. Clicking a smaller tile (or an arrow) brings that
 * tile to the middle; clicking the middle tile opens its project. The row loops
 * both ways without a gap, and the first tile starts in the middle. Built for a
 * growing list, so more projects only need another `WorkTile`.
 */
export function WorkCarousel({
  children,
  mobile = false,
}: {
  children: ReactElement<{ href?: string; label: string; children: ReactNode }>[];
  mobile?: boolean;
}) {
  const tiles = Children.toArray(children) as ReactElement<{
    href?: string;
    label: string;
    children: ReactNode;
  }>[];
  // Counts on without limit; the tile shown at a place is that place modulo the list.
  const [active, setActive] = useState(0);
  const { frame, active: big, side, gap } = SIZES[mobile ? "mobile" : "desktop"];

  // Left edge of the tile `d` places from the middle.
  const leftOf = (d: number) =>
    d === 0
      ? (frame - big.w) / 2
      : d > 0
        ? (frame + big.w) / 2 + gap + (d - 1) * (side.w + gap)
        : (frame - big.w) / 2 + d * (side.w + gap);

  return (
    <div
      aria-roledescription="carousel"
      aria-label="Our work"
      {...swipe((d) => setActive((a) => a + d))}
      className="relative w-full overflow-hidden"
      style={{ height: u(big.h) }}
    >
      {/* One spare tile beyond each edge, so there is always one to slide in. */}
      {[-2, -1, 0, 1, 2].map((d) => {
        const place = active + d;
        const { href, label, children: content } = tiles.at(place % tiles.length)!.props;
        const size = d === 0 ? big : side;
        const className =
          "ease-editorial absolute top-1/2 left-0 block -translate-y-1/2 overflow-hidden transition-[width,height,left] duration-700 @container [&>img]:h-full [&>img]:w-full [&>img]:object-cover";
        const style = { left: u(leftOf(d)), width: u(size.w), height: u(size.h) };
        // A tile that is not in the middle only moves there; it never navigates.
        return href && d === 0 ? (
          <Link key={place} href={href} aria-label={label} className={className} style={style}>
            {content}
          </Link>
        ) : (
          <button
            key={place}
            type="button"
            aria-label={d === 0 ? label : `Show ${label}`}
            aria-current={d === 0 ? "true" : undefined}
            aria-hidden={Math.abs(d) > 1 || undefined}
            tabIndex={Math.abs(d) > 1 ? -1 : undefined}
            onClick={() => setActive(place)}
            className={cn(className, d === 0 ? "cursor-default" : "cursor-pointer")}
            style={style}
          >
            {content}
          </button>
        );
      })}

      <Arrow side="left" onClick={() => setActive(active - 1)} />
      <Arrow side="right" onClick={() => setActive(active + 1)} />
    </div>
  );
}

function Arrow({ side, onClick }: { side: "left" | "right"; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={side === "left" ? "Previous project" : "Next project"}
      onClick={onClick}
      className={cn(
        "group absolute top-1/2 z-10 -translate-y-1/2 cursor-pointer p-2 text-[#f8f7f2] drop-shadow-[0_0_6px_rgba(0,0,0,0.55)]",
        side === "left" ? "left-[1.5%]" : "right-[1.5%]",
      )}
    >
      <svg
        viewBox="0 0 26 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.5"
        aria-hidden
        className="w-4 transition-transform duration-300 group-hover:scale-125 md:w-6"
      >
        <path d={side === "left" ? "M23 2 4 12l19 10" : "M3 2l19 10L3 22"} strokeLinejoin="miter" />
      </svg>
    </button>
  );
}
