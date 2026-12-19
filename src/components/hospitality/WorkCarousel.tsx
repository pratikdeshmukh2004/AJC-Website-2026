"use client";

import { Children, useState, type ReactElement, type ReactNode } from "react";
import Link from "next/link";
import { cn, u } from "@/lib/utils";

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
 * tile to the middle; clicking the middle tile opens its project. Built for a
 * growing list, so more projects only need another `WorkTile`.
 */
export function WorkCarousel({
  children,
  mobile = false,
  initial = 0,
}: {
  children: ReactElement<{ href?: string; label: string; children: ReactNode }>[];
  mobile?: boolean;
  /** Index of the tile that starts in the middle. */
  initial?: number;
}) {
  const tiles = Children.toArray(children) as ReactElement<{
    href?: string;
    label: string;
    children: ReactNode;
  }>[];
  const [active, setActive] = useState(initial);
  const { frame, active: big, side, gap } = SIZES[mobile ? "mobile" : "desktop"];

  // Centre the active tile: the tiles before it are all side-sized.
  const shift = frame / 2 - (active * (side.w + gap) + big.w / 2);

  return (
    <div
      aria-roledescription="carousel"
      aria-label="Our work"
      className="relative w-full overflow-hidden"
      style={{ height: u(big.h) }}
    >
      <div
        className="ease-editorial absolute top-0 left-0 flex h-full items-center transition-transform duration-700"
        style={{ gap: u(gap), transform: `translateX(${u(shift)})` }}
      >
        {tiles.map((tile, i) => {
          const isActive = i === active;
          const { href, label, children: content } = tile.props;
          const size = isActive ? big : side;
          const style = { width: u(size.w), height: u(size.h) };
          // A tile that is not in the middle only moves there; it never navigates.
          // A linked tile stays a link in both states (the click is cancelled
          // while it is on the side), so the element is not swapped and its size
          // change animates and keeps keyboard focus.
          return href ? (
            <Link
              key={i}
              href={href}
              aria-label={isActive ? label : `Show ${label}`}
              aria-current={isActive ? "true" : undefined}
              onClick={(e) => {
                if (isActive) return;
                e.preventDefault();
                setActive(i);
              }}
              className="ease-editorial @container relative block shrink-0 overflow-hidden transition-[width,height] duration-700 [&>img]:h-full [&>img]:w-full [&>img]:object-cover"
              style={style}
            >
              {content}
            </Link>
          ) : (
            <button
              key={i}
              type="button"
              aria-label={isActive ? label : `Show ${label}`}
              aria-current={isActive ? "true" : undefined}
              onClick={() => setActive(i)}
              className={cn(
                "ease-editorial @container relative block shrink-0 overflow-hidden transition-[width,height] duration-700 [&>img]:h-full [&>img]:w-full [&>img]:object-cover",
                isActive ? "cursor-default" : "cursor-pointer",
              )}
              style={style}
            >
              {content}
            </button>
          );
        })}
      </div>

      <Arrow side="left" disabled={active === 0} onClick={() => setActive(active - 1)} />
      <Arrow
        side="right"
        disabled={active === tiles.length - 1}
        onClick={() => setActive(active + 1)}
      />
    </div>
  );
}

function Arrow({
  side,
  disabled,
  onClick,
}: {
  side: "left" | "right";
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={side === "left" ? "Previous project" : "Next project"}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "group absolute top-1/2 z-10 -translate-y-1/2 cursor-pointer p-2 text-[#f8f7f2] drop-shadow-[0_0_6px_rgba(0,0,0,0.55)] transition-opacity disabled:cursor-default disabled:opacity-25",
        side === "left" ? "left-[1.5%]" : "right-[1.5%]",
      )}
    >
      <svg
        viewBox="0 0 26 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.5"
        aria-hidden
        className="w-4 transition-transform duration-300 group-enabled:group-hover:scale-125 md:w-6"
      >
        <path d={side === "left" ? "M23 2 4 12l19 10" : "M3 2l19 10L3 22"} strokeLinejoin="miter" />
      </svg>
    </button>
  );
}
