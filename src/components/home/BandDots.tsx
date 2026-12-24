"use client";

import OptimizedImage from "@/components/ui/OptimizedImage";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn, u } from "@/lib/utils";

/**
 * River-band stage interaction ("worlds within worlds") driven by scroll
 * progress through a STICKY-PINNED track (Option 2), now extended into an
 * 8-tile carousel. This one client component owns the whole stage interior:
 * the base band image, the 8 cross-fade tile layers, the headline, and the 8
 * marker dots that double as the carousel indicators. Keeping progress,
 * activation, the active slide index and the autoplay timer in a SINGLE
 * component is deliberate — the headline fade, the tile cross-fade and the dot
 * styling must all stay in lockstep with the one `progress` value, so there is
 * no second consumer to justify splitting them apart.
 *
 * STICKY-TRACK PIN MODEL (recorded per requirement):
 * The band image, this component and the headline live inside a 1920x1080
 * "stage" held by a `position: sticky; top: 0` wrapper inside a normal-flow
 * `<section data-band-track>` that is TALLER than the viewport (see page.tsx).
 * As the user scrolls through the track's extra height the stage stays PINNED
 * in the viewport while this effect reads the track's rect to derive progress
 * 0 → 1:
 *
 *   rect     = [data-band-track].getBoundingClientRect()
 *   pinnable = rect.height - window.innerHeight   // scroll travel while pinned
 *   scrolled = -rect.top                          // 0 when track top hits top
 *   progress = clamp01(scrolled / pinnable)
 *
 * progress 0  → dots scattered (track top at/below viewport top, band just
 *               reached the top); intro 3.png shown, headline visible.
 * progress 1  → dots fully lined into a horizontal row (track about to release
 *               the pin); normal scrolling then continues to the content below.
 * Scrolling back up reverses the interpolation (dots scatter, band re-pins).
 *
 * CAROUSEL ACTIVATION / DEACTIVATION (the state machine documented):
 * ----------------------------------------------------------------------------
 * `active` = progress has reached the lined-up end state (progress >= 0.999).
 *
 * HEADLINE: the "worlds within worlds" headline hides as soon as the dots start
 * coming together (progress > HEADLINE_HIDE_AT), not once they have finished. It
 * fades OUT (opacity → 0; never display:none, never a color/weight change, so
 * the cream/semibold spec stays green at scroll top) and fades back IN when the
 * visitor scrolls back to the start of the band.
 *
 * ON ACTIVATE (progress reaches 1 → active flips true):
 *   - the base intro 3.png stays mounted as the cross-fade BASE layer; tile
 *     `index` (0-based → 3-1.png..3-8.png) fades IN over it (opacity 0 → 1).
 *   - that slide's caption (the BandSlide's title + description) fades IN on the
 *     left, level with the dot row, a beat after its tile, so two captions
 *     never overlap.
 *   - autoplay starts: every 3000ms index advances 0→1→…→7→0. Autoplay PAUSES
 *     while the band is hovered/focused and RESUMES on mouseleave/blur.
 *   - the dots become carousel indicators in their lined-up row (centered on
 *     the row): active dot FILLED solid white (slightly larger), the others
 *     hollow outline rings. Clicking / keyboard-activating a dot jumps to that
 *     slide and RESETS the 3s timer. cursor-pointer in this state.
 *
 * ON DEACTIVATE (scroll back up so progress < 1 → active false):
 *   - autoplay timer is cleared and `index` resets to 0.
 *   - every tile and caption fades to opacity 0 so the base intro 3.png shows
 *     through.
 *   - the dots return to their scroll-interpolated scatter (cursor-crosshair).
 *
 * `prefers-reduced-motion: reduce` → no scroll listeners, no autoplay timer;
 * the dots render statically LINED (progress = 1, active), the headline is
 * hidden, and tile 1 (3-1.png) and its caption are shown statically. Dots stay
 * clickable to swap the opaque tile and caption (the global reduced-motion CSS
 * neutralizes the transition so the swap is instant). This matches the "lined
 * up" end state.
 *
 * No scroll-jacking: no preventDefault, no wheel hijack, no overflow lock, no
 * scrollIntoView. The pin is pure CSS `sticky`; the scroll effect only READS
 * scroll position (rAF-throttled scroll + resize) and interpolates. The
 * autoplay uses a plain setInterval cleared on pause/hover/unmount/deactivate.
 * No new deps.
 *
 * Coordinates are Figma px expressed relative to the 1080-tall band STAGE
 * (original Figma top − band top 2397), converted with `--u` so they scale with
 * the viewport. The track is located via a `data-band-track` attribute.
 */

// Scattered positions: [left, top, diameter] in Figma px, STAGE-RELATIVE
// (original Figma top − 2397; lefts unchanged). 8th entry added for the 8th
// dot, placed in the empty upper-centre gap so it reads as "scattered".
const SCATTERED: [number, number, number][] = [
  [512.37, 96.0, 25.48], // 2493   - 2397
  [1029.0, 183.0, 27.13], // 2580   - 2397
  [1472.0, 169.0, 27.13], // 2566   - 2397
  [357.0, 495.54, 27.13], // 2892.54- 2397
  [1537.51, 533.36, 27.13], // 2930.36- 2397
  [565.81, 738.87, 26.31], // 3135.87- 2397
  [1246.49, 957.55, 26.31], // 3354.55- 2397
  [890.0, 360.0, 26.31], // 8th dot — upper-centre scatter gap
];

// Mobile frame (390 x 650 band, About us mobile): same 8 dots, scattered over the
// first state; the first 7 are the frame's, the 8th sits clear of the headline.
const SCATTERED_MOBILE: [number, number, number][] = [
  [193, 117, 8],
  [322, 167, 8],
  [115, 185, 8],
  [294, 334, 8],
  [45, 405, 8],
  [299, 478, 8],
  [181, 499, 8],
  [250, 245, 8],
];

// Number of tiles / dots in the carousel.
const SLIDE_COUNT = SCATTERED.length; // 8

// Lined-up row: evenly spaced across the band, centered vertically on the row
// and sitting just BELOW the "worlds within worlds" headline (headline
// stage-top ≈ 500, height ≈ 66), so the row clears the text instead of
// overlapping it.
const ROW_TOP = 575;
const ROW_GAP = 44; // centre-to-centre spacing, Figma px
const ROW_DIAMETER = 16;

// Fraction of the pinnable scroll distance over which the dots converge. The
// row reaches its finished state at this fraction and HOLDS for the remaining
// travel, so the completed line is readable for a beat before the pin releases.
const CONVERGE_FRACTION = 0.85;

// The headline hides once progress passes this: the dots have visibly started
// moving. Just above 0 so a pixel of scroll jitter at the top doesn't hide it.
const HEADLINE_HIDE_AT = 0.01;

// Autoplay cadence (final review): the first change comes after 1s, so visitors
// see that the band moves, then every 2s.
const FIRST_SLIDE_MS = 1000;
const AUTOPLAY_MS = 2000;

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp01 = (n: number) => (n < 0 ? 0 : n > 1 ? 1 : n);

// Per-variant geometry in stage px: stage width, lined-up row position and size.
const LAYOUTS = {
  desktop: {
    scattered: SCATTERED,
    stageWidth: 1920,
    rowTop: ROW_TOP,
    rowGap: ROW_GAP,
    rowDiameter: ROW_DIAMETER,
  },
  mobile: {
    scattered: SCATTERED_MOBILE,
    stageWidth: 390,
    rowTop: 345,
    rowGap: 20,
    rowDiameter: 8,
  },
};

type BandDotsProps = {
  /** "mobile" uses the 390px About frame's geometry; defaults to the 1920px stage. */
  variant?: "desktop" | "mobile";
  /** Public base path for the about images, e.g. "/images/about". */
  imgBase: string;
  /** Tailwind classes for the band image box (base intro + tile layers). */
  bandClass: string;
  /** Tailwind classes for the headline paragraph. */
  headlineClass: string;
};

export function BandDots({
  imgBase,
  bandClass,
  headlineClass,
  variant = "desktop",
}: BandDotsProps) {
  const layout = LAYOUTS[variant];
  const mobile = variant === "mobile";
  const rootRef = useRef<HTMLDivElement>(null);
  // Scroll progress 0 (scattered) → 1 (lined up in a row).
  const [progress, setProgress] = useState(0);
  // Active carousel slide (0-based). Single source of truth.
  const [index, setIndex] = useState(0);
  // Autoplay paused while the band is hovered/focused.
  const [paused, setPaused] = useState(false);
  // Bumped on manual select to reset the 3s autoplay window.
  const [resetKey, setResetKey] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(false);
  // The 8 carousel tiles are only mounted (and so only downloaded) once the
  // visitor scrolls into the band. Sticky, stacked images all sit in the
  // viewport together, so lazy loading alone would fetch every tile as soon as
  // the band appears. Never reset: once requested they stay cached/mounted.
  const [tilesRequested, setTilesRequested] = useState(false);

  const rafRef = useRef<number | null>(null);
  // False until autoplay has made its first change (that one uses FIRST_SLIDE_MS).
  const autoplayStarted = useRef(false);

  // Carousel is active once the dots have finished lining up.
  const active = progress >= 0.999;
  // The headline leaves as soon as they start coming together.
  const converging = progress > HEADLINE_HIDE_AT;

  // --- Scroll progress wiring (unchanged pin model) -----------------------
  useEffect(() => {
    if (typeof window === "undefined") return;

    // Reduced motion: render LINED (end state), attach no listeners. Set the
    // progress in a rAF (not synchronously in the effect body) so React doesn't
    // flag a cascading render; teardown cancels it if we unmount first.
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mql.matches) {
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        setReduceMotion(true);
        setProgress(1);
        setTilesRequested(true);
      });
      return () => {
        if (rafRef.current != null) {
          window.cancelAnimationFrame(rafRef.current);
          rafRef.current = null;
        }
      };
    }

    // The page renders a mobile and a desktop band; use the track this stage is in.
    const track = rootRef.current?.closest<HTMLElement>("[data-band-track]");
    if (!track) return;

    const compute = () => {
      rafRef.current = null;
      const rect = track.getBoundingClientRect();
      // The other breakpoint's band is display:none; leave it idle.
      if (rect.height === 0) return;
      const pinnable = rect.height - window.innerHeight;
      let p: number;
      if (pinnable <= 0) {
        // Track not taller than the viewport: snap to end once it tops out.
        p = rect.top <= 0 ? 1 : 0;
      } else {
        const scrolled = -rect.top;
        // Finish converging at CONVERGE_FRACTION of the travel; hold at 1 for
        // the remainder so the completed row rests before the pin releases.
        p = clamp01(scrolled / (pinnable * CONVERGE_FRACTION));
      }
      setProgress(p);
      if (p > 0.05) setTilesRequested(true);
      // Deactivate teardown: whenever the carousel is not lined up, reset the
      // active slide to 0 so re-entry always starts from tile 1. Done here
      // inside the rAF callback (not a synchronous effect body) so it never
      // triggers a cascading render.
      if (p < 0.999) setIndex((i) => (i === 0 ? i : 0));
    };

    const onScroll = () => {
      if (rafRef.current != null) return;
      rafRef.current = window.requestAnimationFrame(compute);
    };

    // Initial sync (rAF so the first layout is settled).
    rafRef.current = window.requestAnimationFrame(compute);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafRef.current != null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, []);

  // --- Autoplay timer. Runs only while active, not paused and motion is
  // allowed. Cleared on every dependency change (pause/hover/deactivate) and
  // on unmount. `resetKey` restarts the window after a manual select. -----
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!active || paused || reduceMotion) return;
    const id = window.setTimeout(
      () => {
        autoplayStarted.current = true;
        setIndex((i) => (i + 1) % SLIDE_COUNT);
      },
      autoplayStarted.current ? AUTOPLAY_MS : FIRST_SLIDE_MS,
    );
    return () => window.clearTimeout(id);
  }, [active, paused, reduceMotion, resetKey, index]);

  // Manual dot select: jump to the slide and reset the autoplay window.
  const selectSlide = (i: number) => {
    setIndex(i);
    setResetKey((k) => k + 1);
  };

  // Centre the row horizontally: N dots, (N-1) gaps, stage is 1920 wide.
  const n = SLIDE_COUNT;
  const rowStart = (layout.stageWidth - (n - 1) * layout.rowGap) / 2;

  return (
    // Single wrapper over the whole 1920x1080 stage. Carrying the hover/focus
    // handlers here (not on a separate overlay) means enter/leave fire for the
    // entire band region INCLUDING the dots, so moving the pointer onto a dot
    // never spuriously resumes autoplay. pointer-events toggles with `active`
    // so the dots/images below behave exactly as before while inactive.
    <div
      ref={rootRef}
      className="absolute inset-0"
      // Pointer events, mouse only: a tap on a phone also fires mouseenter and
      // would leave autoplay paused for good (final review: "only moving when we
      // click on a dot"). Phones swipe left / right instead.
      onPointerEnter={active ? (e) => e.pointerType === "mouse" && setPaused(true) : undefined}
      onPointerLeave={active ? (e) => e.pointerType === "mouse" && setPaused(false) : undefined}
      {...(active
        ? swipe(
            () => selectSlide((index - 1 + SLIDE_COUNT) % SLIDE_COUNT),
            () => selectSlide((index + 1) % SLIDE_COUNT),
          )
        : null)}
      onFocusCapture={active ? () => setPaused(true) : undefined}
      onBlurCapture={active ? () => setPaused(false) : undefined}
    >
      {/* Base intro image — stays mounted as the cross-fade base layer. */}
      <div className={`absolute ${bandClass}`}>
        <OptimizedImage
          src={`${imgBase}/3.png`}
          alt="River view of the Taj Mahal, aquatint"
          width={1920}
          height={1080}
          sizes="100vw"
        />
      </div>

      {/* Cross-fade tile stack (3-1.png..3-8.png) with each tile's place caption.
          Only the active slide is shown while the carousel is active; otherwise
          all fade out and the base intro shows through. Tiles mount once the
          visitor scrolls into the band (see tilesRequested). */}
      {tilesRequested && (
        <>
          <BandSlide
            n={1}
            title={
              <>
                Our World
                <br />
                within worlds
              </>
            }
            shown={active && index === 0}
            imgBase={imgBase}
            bandClass={bandClass}
            mobile={mobile}
          />
          <BandSlide
            n={2}
            title="Bhutan"
            description="Asia"
            shown={active && index === 1}
            imgBase={imgBase}
            bandClass={bandClass}
            mobile={mobile}
          />
          <BandSlide
            n={3}
            title="Ladakh"
            description="India"
            shown={active && index === 2}
            imgBase={imgBase}
            bandClass={bandClass}
            mobile={mobile}
          />
          <BandSlide
            n={4}
            title="Punjab"
            description="India"
            shown={active && index === 3}
            imgBase={imgBase}
            bandClass={bandClass}
            mobile={mobile}
          />
          <BandSlide
            n={5}
            title="Bengal"
            description="India"
            shown={active && index === 4}
            imgBase={imgBase}
            bandClass={bandClass}
            mobile={mobile}
          />
          <BandSlide
            n={6}
            title="Delhi"
            description="India"
            shown={active && index === 5}
            imgBase={imgBase}
            bandClass={bandClass}
            mobile={mobile}
          />
          <BandSlide
            n={7}
            title="Rajasthan"
            description="India"
            shown={active && index === 6}
            imgBase={imgBase}
            bandClass={bandClass}
            mobile={mobile}
          />
          <BandSlide
            n={8}
            title="Assam"
            description="India"
            shown={active && index === 7}
            imgBase={imgBase}
            bandClass={bandClass}
            mobile={mobile}
          />
        </>
      )}

      {/* Band headline — fades out as soon as the dots start coming together,
          and back in at the start of the band. The cream color / semibold
          weight are untouched (opacity-only fade). */}
      <p
        className={`absolute ${headlineClass} transition-opacity duration-500 ${
          converging ? "opacity-0" : "opacity-100"
        }`}
        aria-hidden={converging}
      >
        worlds within worlds
      </p>

      {/* Marker dots / carousel indicators. The band stage below wraps the
          hover/focus pause handlers around the whole stage via the parent. */}
      {layout.scattered.map(([sx, sy, sSize], i) => {
        const rowLeft = rowStart + i * layout.rowGap - layout.rowDiameter / 2;
        const left = lerp(sx, rowLeft, progress);
        const top = lerp(sy, layout.rowTop, progress);
        const size = lerp(sSize, layout.rowDiameter, progress);
        const isActiveDot = active && index === i;

        if (active) {
          // Carousel indicator: filled solid white when active, hollow ring
          // otherwise. cursor-pointer since these are real controls now.
          return (
            <button
              key={i}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              aria-current={isActiveDot ? "true" : undefined}
              onClick={() => selectSlide(i)}
              className={`absolute cursor-pointer rounded-full transition-[transform,background-color] duration-200 ${
                isActiveDot
                  ? "scale-[1.15] border border-white bg-white"
                  : "border border-white bg-transparent"
              }`}
              style={{ left: u(left), top: u(top), width: u(size), height: u(size) }}
            />
          );
        }

        // Scatter / scroll phase: original filled look, cursor-crosshair.
        return (
          <button
            key={i}
            type="button"
            aria-label={`Marker ${i + 1}`}
            className="absolute cursor-crosshair rounded-full bg-white"
            style={{ left: u(left), top: u(top), width: u(size), height: u(size) }}
          />
        );
      })}
    </div>
  );
}

/**
 * One carousel slide: the full-stage tile image plus, when it has a place, a
 * caption beside the dot row. Captions are a separate layer so their fade can
 * differ from the tile's: the outgoing caption leaves fast; the incoming one
 * waits for the tile cross-fade, so two place names never overlap (the global
 * reduced-motion rule zeroes durations but not delays, hence
 * motion-reduce:delay-0). Hidden layers are aria-hidden and pointer-events-none
 * so the dots stay clickable.
 */
function BandSlide({
  n,
  title,
  description,
  shown,
  imgBase,
  bandClass,
  mobile,
}: {
  mobile: boolean;
  /** 1-based tile number, matching `3-{n}.png`. */
  n: number;
  title?: ReactNode;
  description?: string;
  shown: boolean;
  imgBase: string;
  bandClass: string;
}) {
  return (
    <>
      <div
        aria-hidden={!shown}
        className={`absolute ${bandClass} pointer-events-none transition-opacity duration-500 ${
          shown ? "opacity-100" : "opacity-0"
        }`}
      >
        <OptimizedImage
          src={`${imgBase}/3-${n}.png`}
          alt={`Carousel tile ${n}`}
          width={1920}
          height={1080}
          sizes="100vw"
        />
      </div>

      {title ? (
        // Left-aligned near the stage edge (x 200), vertically centred on the dot
        // row (y 583). Soft dark halo keeps the cream text readable on light
        // paintings; the phone has none and tighter tracking (final review).
        <div
          aria-hidden={!shown}
          className={cn(
            "pointer-events-none absolute transition-opacity",
            mobile
              ? "inset-x-0 top-[calc(250*var(--u))] text-center"
              : "top-[calc(583*var(--u))] left-[calc(200*var(--u))] -translate-y-1/2 text-left [text-shadow:0_calc(1*var(--u))_calc(3*var(--u))_rgba(0,0,0,0.35),0_0_calc(22*var(--u))_rgba(0,0,0,0.5)]",
            shown
              ? "opacity-100 delay-300 duration-500 motion-reduce:delay-0"
              : "opacity-0 duration-200",
          )}
        >
          <p
            className={cn(
              "font-cormorant font-semibold text-[#f8f7f2]",
              mobile
                ? "text-[length:calc(28*var(--u))] leading-[calc(32*var(--u))] tracking-normal"
                : "text-[length:calc(55*var(--u))] leading-[calc(60*var(--u))] tracking-[calc(1.1*var(--u))]",
            )}
          >
            {title}
          </p>
          {description ? (
            <p
              className={cn(
                "font-helvetica-regular tracking-[0.02em] text-[#f8f7f2]",
                mobile
                  ? "mt-[calc(3*var(--u))] text-[length:calc(11*var(--u))] leading-[calc(13*var(--u))]"
                  : "mt-[calc(6*var(--u))] text-[length:calc(22*var(--u))] leading-[calc(24*var(--u))]",
              )}
            >
              {description}
            </p>
          ) : null}
        </div>
      ) : null}
    </>
  );
}
