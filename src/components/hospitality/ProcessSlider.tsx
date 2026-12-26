"use client";

import { useId, useRef, useState, type ReactNode } from "react";
import OptimizedImage from "@/components/ui/OptimizedImage";
import { Expandable } from "@/components/ui/Expandable";
import { ReadMoreLabel } from "@/components/ui/ReadMoreLabel";
import { u } from "@/lib/utils";

/** Bar length in the frame; its dark part covers one step's share and follows the finger. */
const BAR_WIDTH = 261;

/**
 * Phone "Our Process" (Figma 4495:675): one step per screen, swiped sideways, with a
 * progress bar underneath. Native scrolling with snap points, so it feels like the
 * phone's own swipe. Needs `--u` from the page; pass {@link ProcessSlide}s.
 */
export function ProcessSlider({ children }: { children: ReactNode[] }) {
  const thumb = useRef<HTMLDivElement>(null);
  const share = BAR_WIDTH / children.length;

  return (
    <section aria-roledescription="carousel" aria-label="Our process, step by step">
      <div
        tabIndex={0}
        onScroll={(e) => {
          const { scrollLeft, clientWidth } = e.currentTarget;
          if (thumb.current) {
            thumb.current.style.transform = `translateX(${(scrollLeft / clientWidth) * 100}%)`;
          }
        }}
        className="flex snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto overscroll-x-contain"
      >
        {children}
      </div>
      <div
        aria-hidden
        className="bg-[#7d7062]/25"
        style={{ marginTop: u(30), marginLeft: u(50), width: u(BAR_WIDTH), height: u(1) }}
      >
        <div
          ref={thumb}
          className="relative bg-[#7d7062]"
          style={{ top: u(-1), width: u(share), height: u(3) }}
        />
      </div>
    </section>
  );
}

/** One step: picture, title and copy, with READ LESS folding the copy away. */
export function ProcessSlide({
  image,
  alt,
  title,
  children,
}: {
  image: string;
  alt: string;
  title: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(true);
  const bodyId = useId();
  return (
    <div
      role="group"
      aria-roledescription="slide"
      aria-label={title}
      className="w-full shrink-0 snap-start"
      style={{ paddingLeft: u(50) }}
    >
      <div className="overflow-hidden" style={{ width: u(181), height: u(195) }}>
        <OptimizedImage
          src={image}
          alt={alt}
          width={1100}
          height={1142}
          sizes="47vw"
          className="h-full w-full object-cover"
        />
      </div>
      <h3
        className="font-cormorant text-taupe font-normal tracking-[-0.06em]"
        style={{ marginTop: u(92), marginLeft: u(3), fontSize: u(20.2), lineHeight: u(26) }}
      >
        {title}
      </h3>
      <Expandable
        id={bodyId}
        expanded={open}
        collapsedHeight={u(14 * 4)}
        className="font-helvetica-ui text-sage tracking-[0.02em] opacity-85 [&_p+p]:mt-[1lh]"
        style={{
          marginTop: u(8),
          marginLeft: u(3),
          width: u(272),
          fontSize: u(12),
          lineHeight: u(14),
        }}
      >
        {children}
      </Expandable>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={bodyId}
        onClick={() => setOpen((o) => !o)}
        className="font-helvetica-ui group/readmore block cursor-pointer border-0 bg-transparent p-0 text-left tracking-[0.01em] text-[#8b7f73] uppercase opacity-[0.79]"
        style={{ marginTop: u(18), marginLeft: u(3), fontSize: u(9.5), lineHeight: u(14) }}
      >
        <ReadMoreLabel expanded={open} />
      </button>
    </div>
  );
}
