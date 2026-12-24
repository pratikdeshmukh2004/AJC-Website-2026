"use client";

import { useEffect, useState, type CSSProperties } from "react";
import Image, { type StaticImageData } from "next/image";
import { cn, fig, u } from "@/lib/utils";
// Static imports: Next fingerprints the files and applies the basePath itself.
import mountain from "../../../public/images/philosophy/carousel-2-mountain.jpg";
import firstLetter from "../../../public/images/philosophy/carousel-3-1-first-letter.jpg";
import leh from "../../../public/images/philosophy/carousel-3-2-leh.jpg";
import typewriter from "../../../public/images/philosophy/carousel-1-typewriter.jpg";
import birthday from "../../../public/images/philosophy/carousel-5-birthday.jpg";
import child from "../../../public/images/philosophy/carousel-4-child.jpg";
import forest from "../../../public/images/philosophy/carousel-6-forest.jpg";

/*
  Photo carousel — Figma: PHILOSOPHY, y3777 (1920 frame).
  Six slides in a loop, three on screen at a time (one on phones), 138px apart and centred. The first three are: a typewriter (389 wide), a portrait
  mountain (297) and a stacked pair (375: typed card, 34 gap, photo). The arrows (x149 / x1743) rotate the slides in a loop.
  On phones one slide shows at a time. Clicking a photo opens it enlarged.
*/
type Photo = { src: StaticImageData; alt: string };
type Zoom = (photo: Photo) => void;

// Same order as the client's Drive folder: 1, 2, 3-1 with 3-2, 4, 5, 6.
const SLIDES = [
  {
    key: "typewriter",
    width: 389,
    body: (zoom: Zoom) => (
      <ZoomablePhoto
        src={typewriter}
        alt="A vintage typewriter with a sheet of paper in it."
        zoom={zoom}
      />
    ),
  },
  {
    key: "mountain",
    width: 297,
    body: (zoom: Zoom) => (
      <ZoomablePhoto
        src={mountain}
        alt="Snow on a mountain ridge under heavy clouds, in black and white."
        zoom={zoom}
      />
    ),
  },
  {
    key: "letter",
    width: 375,
    body: (zoom: Zoom) => (
      <div className="flex flex-col gap-(--stack-gap)">
        <ZoomablePhoto
          src={firstLetter}
          alt="A typed card that reads “Apeksha Jain’s first letter”."
          zoom={zoom}
        />
        <ZoomablePhoto
          src={leh}
          alt="An old street in Leh with the palace on the hill behind, in black and white."
          zoom={zoom}
        />
      </div>
    ),
  },
  {
    key: "child",
    width: 420,
    body: (zoom: Zoom) => (
      <ZoomablePhoto
        src={child}
        alt="A small child in a white dress on a clear inflatable chair, in black and white."
        zoom={zoom}
      />
    ),
  },
  {
    key: "birthday",
    width: 420,
    body: (zoom: Zoom) => (
      <ZoomablePhoto
        src={birthday}
        alt="A family at a birthday under a Happy Birthday banner: a woman, a man and three children on a bed, in black and white."
        zoom={zoom}
      />
    ),
  },
  {
    key: "forest",
    width: 420,
    body: (zoom: Zoom) => (
      <ZoomablePhoto
        src={forest}
        alt="A woman seen from behind among pine trees, with misty mountains beyond, in black and white."
        zoom={zoom}
      />
    ),
  },
];

/**
 * `mobile` sizes it from the 390px frame (needs `--u` from the page): one slide
 * at a time.
 */
export function PhotoCarousel({ mobile = false }: { mobile?: boolean }) {
  const [offset, setOffset] = useState(0);
  // Slide width: Figma 1920 px scaled, or the mobile frame (218px for the 375px pair).
  const slideW = (w: number) => (mobile ? u((w * 218) / 375) : fig(w, "14rem"));
  // Which way the last step went (0 until the first click), so photos slide in from that side.
  const [direction, setDirection] = useState(0);
  const [zoomed, setZoomed] = useState<Photo | null>(null);
  const n = SLIDES.length;
  const order = SLIDES.map((_, i) => SLIDES[(i + offset) % n]);
  const step = (d: number) => {
    setDirection(d);
    setOffset((o) => (o + d + n) % n);
  };

  return (
    <section aria-roledescription="carousel" aria-label="Photographs" className="relative">
      <div
        className="flex items-center justify-center px-14 md:px-0"
        style={{ gap: fig(138, "1rem"), ...(mobile && { paddingLeft: 0, paddingRight: u(6) }) }}
      >
        {order.map((s, i) => (
          <figure
            // Keyed by position too, so each rotation remounts and slides in.
            key={`${s.key}-${offset}`}
            aria-roledescription="slide"
            aria-label={`${((i + offset) % n) + 1} of ${n}`}
            className={cn(
              "shrink-0",
              direction !== 0 && "ajc-slide-in",
              i > 0 && i < 3 && "hidden md:block",
              i >= 3 && "hidden",
            )}
            style={
              {
                width: slideW(s.width),
                "--stack-gap": mobile ? u(19) : fig(34, "1rem"),
                // Each photo travels one place: its own width plus the gap.
                "--slide-from": `calc(${direction} * (${slideW(s.width)} + ${fig(138, "1rem")}))`,
              } as CSSProperties
            }
          >
            {s.body(setZoomed)}
          </figure>
        ))}
      </div>

      <ArrowButton side="left" label="Previous photos" mobile={mobile} onClick={() => step(-1)} />
      <ArrowButton side="right" label="Next photos" mobile={mobile} onClick={() => step(1)} />

      {zoomed ? <Lightbox photo={zoomed} onClose={() => setZoomed(null)} /> : null}
    </section>
  );
}

/** A carousel photo that opens in the lightbox when clicked. */
function ZoomablePhoto({ src, alt, zoom }: Photo & { zoom: Zoom }) {
  return (
    <button
      type="button"
      onClick={() => zoom({ src, alt })}
      aria-label={`Enlarge photo: ${alt}`}
      className="block w-full cursor-zoom-in"
    >
      <Image src={src} alt={alt} className="h-auto w-full" />
    </button>
  );
}

/** Full-screen view of one photo. Closes on click, Escape or the close button. */
function Lightbox({ photo, onClose }: { photo: Photo; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={photo.alt}
      onClick={onClose}
      className="fixed inset-0 z-[60] grid cursor-zoom-out place-items-center bg-black/85 p-4 md:p-10"
    >
      <Image
        src={photo.src}
        alt={photo.alt}
        sizes="92vw"
        className="h-auto max-h-full w-auto max-w-full object-contain"
      />
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute top-4 right-4 cursor-pointer p-2 text-3xl leading-none text-white md:top-8 md:right-8"
      >
        &times;
      </button>
    </div>
  );
}

function ArrowButton({
  side,
  label,
  mobile,
  onClick,
}: {
  side: "left" | "right";
  label: string;
  mobile: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="group hover:text-taupe absolute top-1/2 -translate-y-1/2 cursor-pointer p-2 text-[#9b9484] transition-colors"
      // Mobile arrows are 9px wide, centred 49px from each edge (46 + 5 of padding).
      style={{
        [side]: `calc(${mobile ? u(side === "left" ? 44.5 : 51) : fig(149, "0.75rem")} - 0.5rem)`,
      }}
    >
      <svg
        viewBox="0 0 26 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.5"
        aria-hidden
        className="transition-transform duration-300 group-hover:scale-125 group-active:scale-90"
        style={{ width: mobile ? u(9) : fig(26, "1.1rem") }}
      >
        <path d={side === "left" ? "M23 2 4 12l19 10" : "M3 2l19 10L3 22"} strokeLinejoin="miter" />
      </svg>
    </button>
  );
}
