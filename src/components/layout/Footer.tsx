"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AjcLogo,
  ApekshaJainWordmark,
  BRAND_SCRIPTS_WITH_ENGLISH,
  ScriptCycle,
} from "@/components/brand";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/*
  Site footer, two layouts in one DOM.
    - md and up: the updated Figma footer, 1920 x 646. Values are
      `clamp(min, px / 19.2 vw, px)` written as classes: exact at 1920px wide,
      scaled down below it.
        band #9b9484; headings, body and icons #f8f7f2; links #e2dfd8
        left column x234: cycling script, Apeksha Jain + AJC marks, tagline
        right columns x1200 (Discover) and x1454 (Resources + Inquire)
        below a rule: copyright on the left, social icons on the right
    - below md (Figma "Footer Mob", 4652:15): cycling script on the left (English
      included) with AJC on the right, the two link groups (label left, links from
      x203), social icons, tagline, copyright, and Inquire as a full-width bar.
  The wrappers are `display: contents` below md so their children can sit on the
  mobile grid in that order.
  Rendered from the root layout on every page except Home, whose full-screen
  film has no footer.
*/
export function Footer() {
  const pathname = usePathname();
  if (pathname === "/") return null;

  return (
    <footer className="bg-[#9b9484] pt-[calc(67*var(--u))] text-[#f8f7f2] uppercase [--u:clamp(0.95px,calc(100vw/390),1.5px)] md:pt-[clamp(3.5rem,8.0729vw,155px)] md:pb-[clamp(1.75rem,2.5vw,48px)]">
      <div className="mx-auto grid max-w-[1920px] grid-cols-[1fr_auto] items-center px-[calc(46*var(--u))] pb-[calc(52*var(--u))] md:items-stretch md:gap-x-10 md:px-[clamp(1.5rem,10.5vw,201px)] md:pb-0">
        {/* Left: marks and tagline */}
        <div className="contents md:flex md:flex-col md:items-start">
          {/* Desktop canvas starts 2.5px above the headings' line box, as in Figma. */}
          <ScriptCycle
            align="start"
            className="-mt-[3px] hidden w-[clamp(8.5rem,11.875vw,228px)] md:block"
          />
          <ScriptCycle
            align="start"
            scripts={BRAND_SCRIPTS_WITH_ENGLISH}
            className="col-start-1 row-start-1 w-[calc(112*var(--u))] md:hidden"
          />
          <div className="contents md:mt-[clamp(1.25rem,2.6042vw,50px)] md:flex md:items-center md:gap-[clamp(2.5rem,5.8854vw,113px)]">
            <ApekshaJainWordmark className="hidden md:block md:h-[clamp(0.8rem,0.9896vw,19px)]" />
            <AjcLogo className="col-start-2 row-start-1 mr-[calc(17*var(--u))] h-[calc(9*var(--u))] justify-self-end md:mr-0 md:h-[clamp(0.9rem,1.0938vw,21px)]" />
          </div>
          <p className="font-helvetica-regular col-span-2 row-start-4 -mx-[4vw] mt-[calc(32*var(--u))] text-center text-[length:calc(11*var(--u))] leading-[calc(22*var(--u))] tracking-[0.02em] md:mx-0 md:mt-auto md:pt-10 md:text-left md:text-[length:clamp(0.875rem,1.0417vw,20px)] md:leading-[clamp(1.9rem,2.1354vw,41px)]">
            A creative consultancy based in India
          </p>
        </div>

        {/* Right: link columns, with Inquire under Resources */}
        <nav
          aria-label="Footer"
          className="font-helvetica-regular md:font-helvetica col-span-2 row-start-2 mt-[calc(89*var(--u))] flex flex-col md:col-span-1 md:col-start-2 md:row-start-1 md:mt-0 md:flex-row md:font-bold"
        >
          <FooterColumn
            title="Discover"
            links={siteConfig.footer.discover}
            className="md:w-[clamp(11rem,13.2292vw,254px)]"
          />
          <FooterColumn title="Resources" links={siteConfig.footer.resources}>
            <Inquire className="mt-8 hidden md:block" />
          </FooterColumn>
        </nav>

        {/* Bottom bar */}
        <div className="contents md:col-span-2 md:mt-[clamp(2rem,4.0625vw,78px)] md:flex md:items-center md:justify-between md:border-t md:border-[#f8f7f2]/50 md:pt-[clamp(1rem,1.25vw,24px)]">
          <p className="font-helvetica-regular col-span-2 row-start-5 text-center text-[length:calc(11*var(--u))] leading-[calc(22*var(--u))] tracking-[0.02em] text-[#e2dfd8] md:text-left md:text-[length:clamp(0.875rem,1.0417vw,20px)] md:leading-[clamp(1.9rem,2.1354vw,41px)]">
            © {new Date().getFullYear()} Apeksha Jain
            <span aria-hidden className="mx-[0.5em]">
              |
            </span>
            <span className="max-md:hidden">All </span>rights reserved
          </p>
          <ul className="col-span-2 row-start-3 mt-[calc(68*var(--u))] flex items-center justify-center gap-[calc(14*var(--u))] md:mt-0 md:gap-[clamp(1.75rem,2.7083vw,52px)]">
            <SocialLink
              href={siteConfig.social.instagram}
              label="Apeksha Jain on Instagram"
              className="max-md:order-2"
            >
              <InstagramIcon />
            </SocialLink>
            <SocialLink href={siteConfig.social.linkedin} label="Apeksha Jain on LinkedIn">
              <LinkedInIcon />
            </SocialLink>
          </ul>
        </div>
      </div>
      <Inquire bar className="md:hidden" />
    </footer>
  );
}

/**
 * One link group. Mobile: the label on the left and the links in a column
 * starting at x203, groups 27px apart. Desktop: the label stacked
 * above its links. Line metrics sit on each `li` so every row is a full line.
 */
function FooterColumn({
  title,
  links,
  className,
  children,
}: {
  title: string;
  links: readonly { label: string; href: string }[];
  className?: string;
  /** Shown under the links; on desktop it sits level with the longest column's foot. */
  children?: ReactNode;
}) {
  return (
    <div className={cn("mt-[calc(27*var(--u))] flex first:mt-0 md:mt-0 md:flex-col", className)}>
      <h2 className="font-helvetica w-[calc(156*var(--u))] shrink-0 text-[length:calc(12*var(--u))] leading-[calc(25*var(--u))] font-bold tracking-[0.02em] md:w-auto md:text-[length:clamp(0.875rem,1.0417vw,20px)] md:leading-[clamp(1.9rem,2.1354vw,41px)]">
        {title}
      </h2>
      <div className="md:mt-[clamp(0.5rem,0.7292vw,14px)] md:flex md:flex-1 md:flex-col md:justify-between">
        <ul>
          {links.map((l) => (
            <li
              key={l.href}
              className="text-[length:calc(12*var(--u))] leading-[calc(25*var(--u))] tracking-[0.02em] md:text-[length:clamp(0.875rem,1.0417vw,20px)] md:leading-[clamp(1.9rem,2.1354vw,41px)]"
            >
              <Link
                href={l.href}
                className="whitespace-nowrap text-[#f8f7f2] transition-colors hover:text-[#f8f7f2] active:opacity-70 md:text-[#e2dfd8]"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        {children}
      </div>
    </div>
  );
}

/**
 * The invitation to write, then the "Inquire" button: opens a small pop-up with two ways to write, both pre-filled
 * (final review). Closes on a choice, Escape or a click outside. `bar` is the phone
 * version: a full-width band closing the footer.
 */
function Inquire({ bar = false, className }: { bar?: boolean; className?: string }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div className={cn("font-helvetica-regular font-normal", className)}>
      <p
        className={cn(
          "tracking-[0.02em] normal-case",
          bar
            ? "mx-auto w-[calc(270*var(--u))] pb-[calc(32*var(--u))] text-center text-[length:calc(12*var(--u))] leading-[calc(18*var(--u))]"
            : "mb-6 max-w-[clamp(13rem,15.625vw,300px)] text-[length:clamp(0.8125rem,0.8854vw,17px)] leading-[1.5]",
        )}
      >
        If you’re shaping a brand, a room, or a body of work with real weight behind it, write to
        us.
      </p>
      <div ref={rootRef} className={cn("relative", !bar && "w-fit")}>
        <button
          ref={buttonRef}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((o) => !o)}
          className={cn(
            "block cursor-pointer tracking-[0.24em] text-[#f8f7f2] uppercase transition-colors",
            bar
              ? "font-helvetica w-full bg-[#82796c] text-[length:calc(12*var(--u))] leading-[calc(48*var(--u))] font-bold"
              : "border border-[#f8f7f2] px-[clamp(1.5rem,2.0833vw,40px)] text-[length:clamp(0.75rem,0.8854vw,17px)] leading-[clamp(1.75rem,1.9271vw,37px)] hover:bg-[#f8f7f2] hover:text-[#7d7062]",
          )}
        >
          Inquire
        </button>
        <div
          id={panelId}
          role="group"
          aria-label="Inquire by email or WhatsApp"
          hidden={!open}
          className={cn(
            "absolute bottom-[calc(100%+0.5rem)] z-10 bg-[#f8f7f2] py-2 tracking-[0.04em] text-[#7d7062] shadow-[0_8px_24px_rgba(0,0,0,0.18)]",
            bar
              ? "inset-x-0 mx-auto w-[calc(180*var(--u))] text-center text-[length:calc(13*var(--u))]"
              : "left-0 min-w-full text-[length:clamp(0.875rem,0.9375vw,18px)]",
          )}
        >
          <a
            href={`mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent("Project Inquiry for [Hotel / Brand]")}`}
            onClick={() => setOpen(false)}
            className="block px-5 py-2 transition-colors hover:bg-[#9b9484]/20"
          >
            Email
          </a>
          <a
            href={`${siteConfig.social.whatsapp}?text=${encodeURIComponent("Hi Apeksha, reaching out to AJC with an inquiry")}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="block px-5 py-2 transition-colors hover:bg-[#9b9484]/20"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}

function SocialLink({
  href,
  label,
  className,
  children,
}: {
  href: string;
  label: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <li className={className}>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        className="block size-[calc(15*var(--u))] transition-opacity hover:opacity-80 md:size-[clamp(1.25rem,1.6146vw,31px)]"
      >
        {children}
      </a>
    </li>
  );
}

/* Social icons, drawn on a 38px grid to match the Figma glyphs. */
function LinkedInIcon() {
  return (
    <svg viewBox="0 0 38 38" fill="currentColor" className="h-full w-full" aria-hidden>
      <circle cx="4.6" cy="4.6" r="4.6" />
      <rect x="0.6" y="12.2" width="8" height="25.8" />
      <path d="M13.6 12.2h7.7v3.5c1.1-2 3.7-4.1 7.6-4.1 8.1 0 9.1 5.3 9.1 12.2V38h-8V25.3c0-3-.1-6.9-4.2-6.9-4.2 0-4.8 3.3-4.8 6.7V38h-7.4Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 38 38"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      className="h-full w-full"
      aria-hidden
    >
      <rect x="1.5" y="1.5" width="35" height="35" rx="9.5" />
      <circle cx="19" cy="19" r="8" />
      <circle cx="28.9" cy="9.1" r="1.6" fill="currentColor" stroke="none" />
    </svg>
  );
}
