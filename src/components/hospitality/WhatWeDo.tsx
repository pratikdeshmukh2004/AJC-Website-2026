"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import OptimizedImage from "@/components/ui/OptimizedImage";
import { assetPath, at, cn, tabKeyTarget, u } from "@/lib/utils";

type Stage = {
  label: string;
  description: string;
  /** Optional second paragraph under the description (Overview). */
  detail?: string;
  services: string[];
  image: string;
  alt: string;
};

/*
  Stage content from the updated Figma frame (node 4371:507) and the final
  review, which also asked for the picture to change with each choice and for
  the page to open on Overview.
*/
const STAGES: Stage[] = [
  {
    label: "Overview",
    description:
      "We partner with founders and creative directors of small luxury hotels for their pre-opening, launch, and re-brand cycles.",
    detail:
      "As specialists, we step into the window after construction finishes and before doors open: defining the core narrative, visual and digital identity, guest journey, and global perception to protect coherence and long-term asset value.",
    services: [],
    image: "/images/hospitality/what-we-do-1.jpg",
    alt: "Boat crossing still water at dusk",
  },
  {
    label: "Launch Identity",
    description:
      "We shape the foundation of what a hotel is called, how it looks, and the story it carries into the world.",
    services: [
      "Positioning",
      "Name & Nomenclature",
      "Hotel Visual Identity",
      "Storytelling & Narrative",
    ],
    image: "/images/hospitality/what-we-do-2.jpg",
    alt: "A lone tree in a misty landscape",
  },
  {
    label: "Guest Journey Design",
    description:
      "Informed by our lived-in residencies, we shape the rituals, pacing, and quiet details that turn a stay into an experience of return.",
    services: ["Arrival to Departure Journey", "Signature Experiences Design", "F&B Curation"],
    image: "/images/hospitality/what-we-do-3.jpg",
    alt: "Layered hills fading into mist",
  },
  {
    label: "Visual Direction",
    description:
      "With one creative standard and visual language across the lens, we direct photography and film.",
    services: ["Creative Direction", "Photography", "Film Production"],
    image: "/images/hospitality/what-we-do-4.jpg",
    alt: "Tall cacti against a pale sky",
  },
  {
    label: "Brand Assets",
    description:
      "We design the digital and tactile touchpoints a guest encounters before and during a stay.",
    services: ["Flagship Website", "Communication Assets", "Print Collateral"],
    image: "/images/hospitality/what-we-do-5.jpg",
    alt: "A horse in black and white",
  },
  {
    label: "Global Launch Strategy",
    description:
      "We plan and sequence the launch to a curated audience without diluting restraint.",
    services: ["Social Media Strategy", "PR Guidelines & Direction", "Opening Gatherings"],
    image: "/images/hospitality/what-we-do-6.jpg",
    alt: "A bird perched in a window",
  },
];
const DEFAULT_STAGE = 0;

/**
 * "What We Do": the stage list on the left; the selected stage's description
 * and services show on the right (Figma comment: "Each point content is on the
 * right side"). ARIA tabs with arrow-key, Home and End navigation.
 *
 * Canvas coordinates (xl and up): list at (209, 2254), description at
 * (1159, 2254), services 120px below the description's top.
 */
export function WhatWeDo({ mobile = false }: { mobile?: boolean }) {
  const [active, setActive] = useState(DEFAULT_STAGE);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const tabId = (i: number) => `${id}-tab-${i}`;
  const panelId = `${id}-panel`;
  const stage = STAGES[active];

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    const next = tabKeyTarget(e.key, i, STAGES.length);
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  // All six stay mounted and cross-fade, so a choice never flashes an empty frame.
  const picture = (sizes: string) =>
    STAGES.map((s, i) => (
      <OptimizedImage
        key={s.image}
        src={assetPath(s.image)}
        alt={i === active ? s.alt : ""}
        width={1100}
        height={1100}
        sizes={sizes}
        className={cn(
          "absolute inset-0 h-full w-full object-cover transition-opacity duration-700",
          i === active ? "opacity-100" : "opacity-0",
        )}
      />
    ));

  if (mobile) {
    // Mobile frame (needs `--u` from the page): list, picture, then the
    // description and the services, all in flow so the page below follows
    // whichever stage is open.
    return (
      <div className="pr-[calc(48*var(--u))] pl-[calc(61*var(--u))]">
        <div
          role="tablist"
          aria-orientation="vertical"
          aria-label="What we do"
          style={{ marginTop: u(30) }}
        >
          {STAGES.map((s, i) => (
            <button
              key={s.label}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={tabId(i)}
              aria-selected={i === active}
              aria-controls={panelId}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
              // The chosen stage is full strength and darker; the rest sit back
              // (final review: "sections are not getting highlighted").
              className={cn(
                "font-helvetica-ui block w-full cursor-pointer border-0 bg-transparent p-0 text-left tracking-[0.04em] uppercase transition-[color,opacity]",
                i === active ? "text-taupe-dark opacity-100" : "text-taupe opacity-[0.59]",
              )}
              style={{ fontSize: u(12), lineHeight: u(19) }}
            >
              {s.label}
            </button>
          ))}
        </div>
        <div
          className="relative overflow-hidden"
          style={{ width: u(161), height: u(167), marginTop: u(64), marginLeft: u(54) }}
        >
          {picture("41vw")}
        </div>
        <div role="tabpanel" id={panelId} aria-labelledby={tabId(active)} tabIndex={0}>
          <p
            className="font-helvetica-ui text-sage tracking-[0.02em] opacity-90"
            style={{ marginTop: u(68), width: u(230), fontSize: u(12), lineHeight: u(14) }}
          >
            {stage.description}
          </p>
          {stage.detail && (
            <p
              className="font-helvetica-ui text-sage tracking-[0.02em] opacity-90"
              style={{ marginTop: u(14), width: u(230), fontSize: u(12), lineHeight: u(14) }}
            >
              {stage.detail}
            </p>
          )}
          <ul className="list-none p-0" style={{ marginTop: u(6) }}>
            {stage.services.map((service) => (
              <li
                key={service}
                className="font-helvetica-ui text-taupe tracking-[0.04em] uppercase opacity-85"
                style={{ fontSize: u(12), lineHeight: u(19) }}
              >
                {service}
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  }
  return (
    <>
      <div
        role="tablist"
        aria-orientation="vertical"
        aria-label="What we do"
        className="mt-8 xl:absolute xl:top-(--y) xl:left-(--x) xl:m-0 xl:w-(--w)"
        style={at(209, 2254, 523)}
      >
        {STAGES.map((s, i) => {
          const selected = i === active;
          return (
            <button
              key={s.label}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={tabId(i)}
              aria-selected={selected}
              aria-controls={panelId}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={cn(
                // Uppercase list type (Helvetica 27 / +4%, taupe) on the design's 44px row pitch.
                "font-helvetica-ui text-taupe text-[0.875rem] leading-[1.9] tracking-[0.04em] uppercase xl:text-[length:calc(27*var(--u))] xl:leading-[calc(44*var(--u))]",
                "block w-full cursor-pointer border-0 bg-transparent p-0 text-left transition-opacity",
                selected ? "opacity-100" : "opacity-[0.59] hover:opacity-90",
              )}
            >
              {s.label}
            </button>
          );
        })}
      </div>

      {/* 310 x 322 picture between the list and the copy; hidden below xl, where they stack. */}
      <div
        className="relative hidden overflow-hidden xl:absolute xl:top-(--y) xl:left-(--x) xl:block xl:h-[calc(322*var(--u))] xl:w-(--w)"
        style={at(790, 2213, 310)}
      >
        {picture("310px")}
      </div>

      <div
        role="tabpanel"
        id={panelId}
        aria-labelledby={tabId(active)}
        tabIndex={0}
        className="mt-8 min-h-48 xl:absolute xl:top-(--y) xl:left-(--x) xl:m-0 xl:min-h-0 xl:w-(--w)"
        style={at(1159, 2254, 564)}
      >
        <p className="font-helvetica-ui text-sage text-[0.9375rem] leading-[1.6] tracking-[0.02em] opacity-90 xl:w-[calc(456*var(--u))] xl:text-[length:calc(22*var(--u))] xl:leading-[calc(25*var(--u))]">
          {stage.description}
        </p>
        {stage.detail && (
          <p className="font-helvetica-ui text-sage mt-4 text-[0.9375rem] leading-[1.6] tracking-[0.02em] opacity-90 xl:mt-[calc(25*var(--u))] xl:w-[calc(456*var(--u))] xl:text-[length:calc(22*var(--u))] xl:leading-[calc(25*var(--u))]">
            {stage.detail}
          </p>
        )}
        <ul
          className={cn(
            "mt-4 list-none p-0",
            "xl:absolute xl:top-[calc(120*var(--u))] xl:left-0 xl:mt-0 xl:w-full",
          )}
        >
          {stage.services.map((service) => (
            // 30px lines + 7px padding: the same 44px row as the design for one-line
            // items, while a long item that wraps stays visibly one item.
            <li
              key={service}
              className="font-helvetica-ui text-taupe py-1 text-[0.875rem] leading-[1.4] tracking-[0.04em] uppercase opacity-85 xl:py-[calc(7*var(--u))] xl:text-[length:calc(27*var(--u))] xl:leading-[calc(30*var(--u))]"
            >
              {service}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
