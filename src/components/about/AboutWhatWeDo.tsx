"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import Link from "next/link";
import { cn, tabKeyTarget, u } from "@/lib/utils";

/** The design shows Hospitality Consulting selected (its copy was the frame's note). */
const DEFAULT_SERVICE = 4;
const SERVICE_COUNT = 6;

/*
  About "What We Do": each service title is a tab; the selected one's copy and
  link show in the note column. Placed on the page canvas (needs `--u`):
  desktop coordinates are the bottom canvas's (Figma y − 3477), mobile ones the
  390 frame's. The link follows the copy (18px / 20px below it, as in the
  frame) because the copies differ in length. The first four links open Our
  Work with the matching filter preselected (final review); Brand Strategy &
  Narrative has no filter of its own, so it opens All Projects.
*/
export function AboutWhatWeDo({ mobile = false }: { mobile?: boolean }) {
  const [active, setActive] = useState(DEFAULT_SERVICE);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const tabId = (i: number) => `${id}-tab-${i}`;
  const panelId = `${id}-panel`;

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    const next = tabKeyTarget(e.key, i, SERVICE_COUNT);
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  const tab = (i: number, label: string) => (
    <button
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
      className={cn(
        "font-helvetica-regular block cursor-pointer text-left tracking-[0.02em] text-[#7d7062] uppercase transition-opacity",
        mobile
          ? "text-[length:calc(12.3*var(--u))] leading-[calc(19*var(--u))]"
          : "text-[length:calc(28*var(--u))] leading-[1.56]",
        i === active ? "opacity-100" : "opacity-[0.59] hover:opacity-90",
      )}
    >
      {label}
    </button>
  );

  const more = (href: string, label = "Discover More") => (
    <Link
      href={href}
      className={cn(
        "font-helvetica-regular inline-block border-b-[length:calc(2*var(--u))] border-[#7d7062] tracking-[0.02em] text-[#7d7062] uppercase transition-opacity hover:opacity-70",
        mobile
          ? "mt-[calc(20*var(--u))] border-b-[length:var(--u)] text-[length:calc(10.5*var(--u))] leading-[calc(17*var(--u))]"
          : "mt-[calc(18*var(--u))] text-[length:calc(18*var(--u))] leading-[calc(26*var(--u))]",
      )}
    >
      {label}
    </Link>
  );

  const copy = (children: ReactNode) => (
    <p
      className={cn(
        "font-helvetica-regular tracking-[0.02em] text-[#8b7f73] opacity-[0.79]",
        mobile
          ? "text-[length:calc(12*var(--u))] leading-[calc(14*var(--u))]"
          : "text-[length:calc(22*var(--u))] leading-[calc(24*var(--u))]",
      )}
    >
      {children}
    </p>
  );

  return (
    <>
      <div
        role="tablist"
        aria-orientation="vertical"
        aria-label="What we do"
        className="absolute"
        style={
          mobile ? { left: u(56), top: u(2222) } : { left: u(209), top: u(1271), width: u(523) }
        }
      >
        {tab(0, "Brand Strategy & Narrative")}
        {tab(1, "Identity & Design")}
        {tab(2, "Creative Direction")}
        {tab(3, "Experience Design")}
        {tab(4, "Hospitality Consulting")}
        {tab(5, "AJC Advisory")}
      </div>

      <div
        role="tabpanel"
        id={panelId}
        aria-labelledby={tabId(active)}
        // Desktop: the box spans the picture (y1211, 322 tall) and the note sits at its
        // foot, so the link always ends level with the picture's base.
        className={cn("absolute", !mobile && "flex flex-col items-start justify-end")}
        style={
          mobile
            ? { left: u(49), top: u(2596), width: u(245) }
            : { left: u(1195), top: u(1211), width: u(523), height: u(322) }
        }
      >
        {active === 0 && (
          <>
            {copy(
              "The narrative of a brand is built to outlive itself. Shaped only once in a journey, this is where we imagine, or reimagine, the story you hold, the vision you believe in, and the smallest fiber that brings your world into the open. Where narrative gives the brand its story, strategy sets its direction. At AJC, these are prerequisites for a strong identity.",
            )}
            {more("/our-work")}
          </>
        )}
        {active === 1 && (
          <>
            {copy(
              "Design is where a story takes physical form. Far beyond logos, our studio builds complete visual worlds: brand identities, websites, menus, print collateral, packaging, and every digital touchpoint a brand lives through. This is our most commissioned service.",
            )}
            {more("/our-work#identity-design")}
          </>
        )}
        {active === 2 && (
          <>
            {copy(
              "Everything visual is interconnected: through photography and film, we create lasting visual archives that bring together a brand. From concepts and campaigns to architecture, food, fashion, and more, we conceptualise and direct shoots that are meant to be felt as much as to be seen.",
            )}
            {more("/our-work#creative-direction")}
          </>
        )}
        {active === 3 && (
          <>
            {copy(
              "Beyond the screen and the page, we design how a brand is experienced in the room. From tasting menus to F&B and cafe programs, we conceptualise the gatherings that turn a world, or a space, into an extension of the brand.",
            )}
            {more("/our-work#experiences")}
          </>
        )}
        {active === 4 && (
          <>
            {copy(
              "For small luxury hotels, we step in for a rebrand or during the critical pre-launch window, after construction ends and before the doors open. AJC sets the narrative, digital identity, visual direction, and guest journey so the property launches at a lasting standard, built to hold its cultural and commercial value over time.",
            )}
            {more("/hospitality")}
          </>
        )}
        {active === 5 && (
          <>
            {copy(
              "We take on a limited number of projects each year. For founders who don’t need full studio execution, we offer direct advisory across hospitality, brand positioning, and creative direction – bringing our eye to the room before decisions harden.",
            )}
            {more("/contact", "Contact Us")}
          </>
        )}
      </div>
    </>
  );
}
