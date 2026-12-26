"use client";

import { useState, type CSSProperties, type ElementType, type ReactNode } from "react";
import Link from "next/link";
import OptimizedImage from "@/components/ui/OptimizedImage";
import { PhoneCover } from "@/components/work/PhoneCover";
import { ReadMoreCopy, useExpandReflow } from "@/components/work/ReadMoreCopy";
import { assetPath, cn, place, swipe, u, type FrameBox } from "@/lib/utils";

/*
  Assam Bengal Navigation — project page for AJC-24, from two Figma frames:
    desktop  "Assam Bengal Navigation"       node 3232:191,  1920 wide (xl and up)
    mobile   "Assam Bengal Navigation(mob)"  node 4483:441,   390 wide (below xl)

  One canvas serves both, as on Haveli Dharampura: `--u` is 1 px of whichever
  frame is showing (100cqw / 1920 from xl, 100cqw / 390 below) and every element
  carries its position in both frames via place(desktop, mobile): `left-(--mx)`
  etc. below xl, `xl:left-(--x)` etc. from xl. Below xl the canvas is capped at
  640px so tablets get a centred phone layout rather than a scaled-up one.

  The two Read more blocks reflow what is below them (useExpandReflow): the
  intro pushes everything after it, the "Setting Sail" copy everything from its
  heading on (the shift groups below).

  Images: the desktop exports; the mobile frame uses the same layer names. The
  desktop Figma crops are written as xl: classes; below xl each photo is a
  centred cover crop of its mobile box. Not in the mobile frame (so hidden below
  xl): the hero's covered first fill, and the gallery
  photo that the desktop frame stacks under another at y24916.
  Interpreted on mobile: the closing quote's Figma box is the 1262px desktop
  line, which would run off a phone, so it wraps inside the band.

  Colours use the design tokens: cream (page), taupe (headings), sage (body).
*/

// String srcs are not basePath-prefixed by next/image / <video>, so prefix
// them here (required on GitHub Pages, which serves the site under a subpath).
const IMG = assetPath("/images/projects/assam-bengal-navigation");
const VID = assetPath("/videos/assam-bengal-navigation");

// Project films, named as in the client's Drive folder, whose numbers follow the
// page from top to bottom. Each has a cover so the carousel visibly changes as
// you step through with the arrows.
type Film = { src: string; poster: string };
/** After the opening text: life on the river, with the client's cover photo. */
const RIVER_FILM: Film = { src: `${VID}/2.mp4`, poster: `${VID}/poster-river.jpg` };
/** In The River Cruise Spaces: the sundowner film. */
const SUNDOWNER_FILM: Film = { src: `${VID}/12.mp4`, poster: `${VID}/poster-bar.jpg` };
const FILMS: Film[] = [
  { src: `${VID}/8-1.mp4`, poster: `${VID}/poster-8-1.jpg` },
  { src: `${VID}/8-2.mp4`, poster: `${VID}/poster-8-2.jpg` },
  { src: `${VID}/8-3.mp4`, poster: `${VID}/poster-8-3.jpg` },
  { src: `${VID}/8-4.mp4`, poster: `${VID}/poster-8-4.jpg` },
];

/** Canvas heights: the last element (the Next Project label) plus room; mobile ends at the footer (y9802). */
const DESKTOP_HEIGHT = 28250;
const MOBILE_HEIGHT = 9802;

/* ---------- Copy (Figma frame + Jira AJC-24 page copy) ---------- */

const INTRO_LEAD = [
  "When you live on a river, it is as though you are discovering a world that exists in perfect tandem with life on land. There is a rare, striking symphony in witnessing riverine villages and rural life unfold right outside the windows of a luxury cruise. To experience this in India’s Bengal is a story we will be telling for a very long time.",
  "Rivers move to a rhythm of their own; you cannot understand them quickly. They teach you patience, and they remind you that no two turns will ever offer you the exact same weather.",
];
const INTRO_MORE = [
  "In February of 2026, we found ourselves filming for Assam Bengal Navigation – a pioneer of river cruising in Eastern India. We were aboard their ship, the ABN Rajmahal, as it set sail from Calcutta for a three-day journey.",
  "As the anchors came up, our creative brief was clear: to capture a lived-in cruise experience through a guest-lens. Slow, unhurried, and entirely steeped in the moment. And so began one of the most challenging shoots of our practice.",
  "What the uninitiated might not know about a river is that it constantly changes course. For the unwary of direction, much as ourselves, we were chasing the shifting sunlight as though it were our very source of oxygen. In retrospect, it was an amusing fate.",
  "And so, we did what we do best. We formed photographs and short films from everything our eyes could see. 800 photographs and an intimate sail into rural Bengal across three days, we closed a remarkable journey with ABN.",
];

const SAIL_LEAD = [
  "Days on a moving ship bring you face-to-face with a side of life and culture that few ever see. From witnessing fine Muslin being handwoven over sixty days to make a single saree, to watching silk threads separated by a mechanical churner, the rhythmic clickity-clack of ancient machinery running on pure human hands shaped our entire narrative.",
];
const SAIL_COLLAPSED =
  "Near the ghats, you witness the Hooghly, or the lower Ganges – being prayed to in the quiet of the early morning. During the sail, you watch the captain mindfully navigate the shifting waters, while the evenings";
const SAIL_MORE = [
  "Near the ghats, you witness the Hooghly, or the lower Ganges – being prayed to in the quiet of the early morning. During the sail, you watch the captain mindfully navigate the shifting waters, while the evenings fill the ship’s salon with the vibrant dances and cultures of neighboring states.",
];

type Box = Required<FrameBox>;

/**
 * Image box at its desktop (`d`) and mobile (`m`) Figma boxes. `imgClassName`
 * is a desktop-only crop, written with xl: (below xl the photo is a centred
 * cover). `crop` is a crop for both frames (the press logos, whose boxes have
 * the same aspect in each) and replaces the default fill. With `href` the image
 * becomes an external press link.
 */
function Pic({
  src,
  alt,
  d,
  m,
  imgClassName,
  crop,
  className,
  priority = false,
  href,
}: {
  src: string;
  alt: string;
  d: Box;
  m: Box;
  imgClassName?: string;
  crop?: string;
  /** Wrapper classes, e.g. `max-xl:hidden` for a desktop-only photo. */
  className?: string;
  priority?: boolean;
  href?: string;
}) {
  const image = (
    <OptimizedImage
      src={`${IMG}/${src}`}
      alt={alt}
      width={1920}
      height={1080}
      priority={priority}
      sizes="(min-width: 1920px) 1920px, 100vw"
      className={
        crop
          ? cn("absolute max-w-none", crop)
          : cn("absolute inset-0 h-full w-full max-w-none object-cover", imgClassName)
      }
    />
  );

  return (
    <div
      className={cn(
        "absolute top-(--my) left-(--mx) h-(--mh) w-(--mw) overflow-hidden xl:top-(--y) xl:left-(--x) xl:h-(--h) xl:w-(--w)",
        className,
      )}
      style={place(d, m)}
    >
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={alt}
          className="block h-full w-full transition-opacity duration-300 hover:opacity-70"
        >
          {image}
        </a>
      ) : (
        image
      )}
    </div>
  );
}

/**
 * Section title. Mobile: Cormorant 45 / 50. Desktop: 80 / 76 (`lg`: 97 / 76).
 */
function Heading({
  children,
  d,
  m,
  as: Tag = "h2",
  lg = false,
}: {
  children: ReactNode;
  d: FrameBox;
  m: FrameBox;
  as?: ElementType;
  lg?: boolean;
}) {
  return (
    <Tag
      className={cn(
        "font-cormorant text-taupe absolute top-(--my) left-(--mx) w-(--mw) text-[length:calc(45*var(--u))] leading-[calc(50*var(--u))] tracking-[-0.06em] xl:top-(--y) xl:left-(--x) xl:w-(--w) xl:leading-[calc(76*var(--u))]",
        lg
          ? "xl:text-[length:calc(97*var(--u))] xl:tracking-[calc(-5.82*var(--u))]"
          : "xl:text-[length:calc(80*var(--u))] xl:tracking-[calc(-4.8*var(--u))]",
      )}
      style={place(d, m)}
    >
      {children}
    </Tag>
  );
}

/**
 * A film that plays inline, inside its own Figma box — no popup. Shows the
 * poster + centred play triangle; on click the same box swaps to a <video>
 * with native controls that plays right there.
 */
function InlineFilm({
  film,
  className,
  label,
  playClassName = "h-[calc(24*var(--u))] w-[calc(23*var(--u))] xl:h-[calc(31*var(--u))] xl:w-[calc(30*var(--u))]",
}: {
  film: Film;
  className: string;
  label: string;
  /** Size of the play triangle. */
  playClassName?: string;
}) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className={cn("absolute overflow-hidden", className)}>
      {playing ? (
        <video
          key={film.src}
          src={film.src}
          poster={film.poster}
          controls
          autoPlay
          playsInline
          className="absolute inset-0 h-full w-full bg-black object-cover"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={label}
          className="group absolute inset-0 h-full w-full cursor-pointer"
        >
          {/* Raw <img>: the poster lives with the film in /videos, outside the
              optimized image folders, so next/image would add nothing. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={film.poster} alt="" className="absolute inset-0 h-full w-full object-cover" />
          {/* White play triangle (Figma Polygon), rotated to point right. */}
          <span
            aria-hidden
            className={cn(
              "pointer-events-none absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center transition-transform duration-300 group-hover:scale-125",
              playClassName,
            )}
          >
            <svg viewBox="0 0 56.2917 48.75" className="h-full w-full rotate-90" fill="white">
              <path d="M28.1458 0L56.2917 48.75H0L28.1458 0Z" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}

export function AssamBengalNavigationPage() {
  const [introExpanded, setIntroExpanded] = useState(false);
  const [sailExpanded, setSailExpanded] = useState(false);
  // Which film the carousel is pointing at.
  const [filmIndex, setFilmIndex] = useState(0);
  // Which way the films last stepped (1 next, -1 previous): the new film enters from that side.
  const [filmDirection, setFilmDirection] = useState(1);
  const [leavingFilm, setLeavingFilm] = useState<number | null>(null);

  // Next item below each Read more block (desktop / mobile Figma y): the
  // portrait film for the intro, the "Setting Sail" heading for the sail copy.
  const [introRef, introShift] = useExpandReflow(introExpanded, 1937, 64, 1256);
  const [sailRef, sailShift] = useExpandReflow(sailExpanded, 5639, 64, 2376);
  const shift = introShift + sailShift;

  const stepFilm = (by: number) => {
    setFilmDirection(by);
    setLeavingFilm(filmIndex);
    setFilmIndex((i) => (i + by + FILMS.length) % FILMS.length);
  };

  return (
    <div className="bg-cream @container relative mx-auto w-full max-w-[40rem] overflow-hidden [--u:calc(100cqw/390)] xl:max-w-[1920px] xl:[--u:calc(100cqw/1920)]">
      <PhoneCover
        src={`${IMG}/cover-mobile.jpg`}
        alt="A man bathing in the river at sunrise, seen from behind"
        width={390}
        height={700}
        place="AJC in Bengal / বাংলা"
        year="2026 / ২০২৬"
        imgClassName="object-[50%_50%]"
        className="xl:hidden"
      />
      <div
        className="relative h-(--canvas-mh) w-full max-xl:-mt-[calc(700*var(--u))] xl:h-(--canvas-h)"
        style={
          {
            "--canvas-h": u(DESKTOP_HEIGHT + shift),
            "--canvas-mh": u(MOBILE_HEIGHT + shift),
          } as CSSProperties
        }
      >
        {/* ============ HERO (desktop; the phone has PhoneCover) ============ */}
        <Pic
          src="cover.jpg"
          alt="A man bathing in the river at sunrise, seen from behind"
          d={{ x: 0, y: 0, w: 1920, h: 1064 }}
          m={{ x: 0, y: 0, w: 390, h: 700 }}
          className="max-xl:hidden"
          priority
        />
        <p className="font-helvetica absolute top-[calc(526*var(--u))] left-[calc(75*var(--u))] w-[calc(348*var(--u))] text-left text-[length:calc(28*var(--u))] font-bold tracking-[0.02em] text-white uppercase opacity-80 max-xl:hidden">
          2026 / ২০২৬
        </p>
        <p className="font-helvetica absolute top-[calc(526*var(--u))] left-[calc(1441*var(--u))] w-[calc(348*var(--u))] text-right text-[length:calc(28*var(--u))] font-bold tracking-[0.02em] text-white uppercase opacity-80 max-xl:hidden">
          AJC in Bengal / বাংলা
        </p>

        {/* ============ TITLE + CREDITS + INTRO ============ */}
        <Heading as="h1" lg d={{ x: 108, y: 1232, w: 1088 }} m={{ x: 48, y: 761, w: 330 }}>
          Assam Bengal Navigation
        </Heading>
        <div
          className="font-helvetica-regular text-taupe absolute top-(--my) left-(--mx) w-(--mw) text-[length:calc(12*var(--u))] leading-[calc(19*var(--u))] tracking-[0.02em] uppercase opacity-80 xl:top-(--y) xl:left-(--x) xl:w-(--w) xl:text-[length:calc(28*var(--u))] xl:leading-[calc(32*var(--u))] xl:tracking-[calc(0.56*var(--u))]"
          style={place({ x: 108, y: 1438, w: 523 }, { x: 55, y: 896, w: 227 })}
        >
          <p>Creative Direction</p>
          <p>Photography</p>
          <p>Videography</p>
          <p>Sound Design</p>
        </div>
        <ReadMoreCopy
          compactBelowXl
          ref={introRef}
          className="top-[calc(1020*var(--u))] left-[calc(81*var(--u))] w-[calc(252*var(--u))] xl:top-[calc(1438*var(--u))] xl:left-[calc(971*var(--u))] xl:w-[calc(652*var(--u))]"
          sizeClassName="text-[length:calc(11*var(--u))] xl:text-[length:calc(20*var(--u))]"
          lead={INTRO_LEAD}
          expandedTail={INTRO_MORE}
          expanded={introExpanded}
          onToggle={() => setIntroExpanded((prev) => !prev)}
        />

        {/* Everything below the intro moves down when it is expanded. */}
        <div
          className="absolute top-0 left-0 h-0 w-full transition-transform duration-500 ease-out"
          style={{ transform: `translateY(${u(introShift)})` }}
        >
          {/* Portrait film — plays inline. */}
          <InlineFilm
            film={RIVER_FILM}
            className="top-[calc(1256*var(--u))] left-[calc(81*var(--u))] h-[calc(409*var(--u))] w-[calc(229*var(--u))] xl:top-[calc(1937*var(--u))] xl:left-[calc(719*var(--u))] xl:h-[calc(859*var(--u))] xl:w-[calc(481*var(--u))]"
            label="Play the Assam Bengal Navigation film"
          />
          <Pic
            src="imgA7R063822.png"
            alt="Guests on the deck of the ABN Rajmahal"
            d={{ x: -65, y: 3105, w: 2048, h: 1236 }}
            m={{ x: 0, y: 1734, w: 390, h: 237 }}
            imgClassName="xl:top-[-5.21%] xl:left-0 xl:h-[110.44%] xl:w-full xl:object-fill"
          />

          {/* ============ SETTING SAIL ON THE HOOGHLY ============ */}
          <Pic
            src="imgDsc0847445.png"
            alt="Ghat on the Hooghly"
            d={{ x: 1125, y: 4570, w: 513, h: 769 }}
            m={{ x: 185, y: 2052, w: 165, h: 247 }}
          />
          {/* Phone: the whole copy, no Read more; only the closing paragraph runs wide,
              below the photo (client review). */}
          <div className="font-helvetica-regular text-sage absolute top-[calc(2047*var(--u))] left-[calc(54*var(--u))] w-[calc(290*var(--u))] text-[length:calc(10*var(--u))] leading-[calc(11*var(--u))] tracking-[0.02em] xl:hidden">
            <div className="min-h-[calc(260*var(--u))] w-[calc(121*var(--u))] space-y-[calc(11*var(--u))] pb-[calc(11*var(--u))]">
              <p>
                Days on a moving ship bring you face-to-face with a side of life and culture that
                few ever see. From witnessing fine Muslin being handwoven over sixty days to make a
                single saree, to watching silk threads separated by a mechanical churner, the
                rhythmic clickity-clack of ancient machinery running on pure human hands shaped our
                entire narrative.
              </p>
              <p>
                Near the ghats, you witness the Hooghly, or the lower Ganges – being prayed to in
                the quiet of the early morning.
              </p>
            </div>
            <p>
              During the sail, you watch the captain mindfully navigate the shifting waters, while
              the evenings fill the ship’s salon with the vibrant dances and cultures of neighboring
              states.
            </p>
          </div>
          <ReadMoreCopy
            ref={sailRef}
            className="top-[calc(5072*var(--u))] left-[calc(134*var(--u))] w-[calc(652*var(--u))] max-xl:hidden"
            sizeClassName="text-[length:calc(20*var(--u))]"
            lead={SAIL_LEAD}
            collapsedTail={SAIL_COLLAPSED}
            expandedTail={SAIL_MORE}
            expanded={sailExpanded}
            onToggle={() => setSailExpanded((prev) => !prev)}
          />

          {/* Everything from the "Setting Sail" heading on moves down when the sail copy is expanded. */}
          <div
            className="absolute top-0 left-0 h-0 w-full transition-transform duration-500 ease-out"
            style={{ transform: `translateY(${u(sailShift)})` }}
          >
            <Heading d={{ x: 302, y: 5639, w: 827 }} m={{ x: 49, y: 2376, w: 330 }}>
              Setting Sail <br className="xl:hidden" />
              on the Hooghly
            </Heading>
            <Pic
              src="imgDsc0071517.png"
              alt="Setting sail from Calcutta"
              d={{ x: 302, y: 5784, w: 858, h: 686 }}
              m={{ x: -2, y: 2489, w: 251, h: 200 }}
              imgClassName="xl:top-[0.04%] xl:left-[-10.02%] xl:h-[100.01%] xl:w-[119.93%] xl:object-fill"
            />
            <Pic
              src="img0D3A80823.png"
              alt="Detail aboard the ship"
              d={{ x: 1180, y: 5782, w: 458, h: 706 }}
              m={{ x: 252, y: 2488, w: 138, h: 201 }}
              imgClassName="xl:top-[-15.7%] xl:left-[-111.52%] xl:h-[118.53%] xl:w-[273.75%] xl:object-fill"
            />
            <Pic
              src="imgDsc0847443.png"
              alt="Craft along the river"
              d={{ x: 302, y: 6488, w: 661, h: 931 }}
              m={{ x: -2, y: 2692, w: 193, h: 272 }}
              imgClassName="xl:top-[-4.91%] xl:left-[-0.13%] xl:h-[106.46%] xl:w-[100.02%] xl:object-fill"
            />
            <Pic
              src="imgDsc0847444.png"
              alt="Riverside village"
              d={{ x: 981, y: 6488, w: 661, h: 931 }}
              m={{ x: 194, y: 2692, w: 196, h: 272 }}
              imgClassName="xl:top-[-4.91%] xl:left-[-0.13%] xl:h-[106.46%] xl:w-[100.02%] xl:object-fill"
            />
            <Pic
              src="imgA7R087911.png"
              alt="The ABN Rajmahal sailing on the Hooghly"
              d={{ x: -67, y: 7719, w: 2048, h: 1236 }}
              m={{ x: 0, y: 3003, w: 390, h: 237 }}
              imgClassName="xl:top-0 xl:left-[-0.02%] xl:h-[110.52%] xl:w-[100.04%] xl:object-fill"
            />

            {/* ============ ABN RAJMAHAL ============ */}
            <Heading d={{ x: 306, y: 9243, w: 827 }} m={{ x: 49, y: 3319, w: 330 }}>
              ABN Rajmahal
            </Heading>
            <Pic
              src="imgScreenshot20261008At120033Am1.png"
              alt="The ABN Rajmahal"
              d={{ x: 1184, y: 9290, w: 480, h: 656 }}
              m={{ x: 106, y: 3453, w: 178, h: 244 }}
              crop="top-[-0.04%] left-[-58.62%] h-[197.75%] w-[179.55%] object-fill"
            />
            <Pic
              src="imgA7R081591.png"
              alt="Ship interior"
              d={{ x: 306, y: 9983, w: 854, h: 678 }}
              m={{ x: -13, y: 3775, w: 258, h: 194 }}
              imgClassName="xl:top-[-0.01%] xl:left-[-9.52%] xl:h-[100.01%] xl:w-[119.09%] xl:object-fill"
            />
            <Pic
              src="imgA7R078832.png"
              alt="Ship detail"
              d={{ x: 1184, y: 9983, w: 482, h: 678 }}
              m={{ x: 248, y: 3775, w: 151, h: 194 }}
              imgClassName="xl:top-0 xl:left-[-0.02%] xl:h-[111.21%] xl:w-[104.2%] xl:object-fill"
            />
            <Pic
              src="imgScreenshot20261007At13835Pm3.png"
              alt="Cruise moment"
              d={{ x: 302, y: 10697, w: 419, h: 614 }}
              m={{ x: -6, y: 3972, w: 129, h: 176 }}
              imgClassName="xl:top-[-7.03%] xl:left-[-1.39%] xl:h-[112.22%] xl:w-[109.44%] xl:object-fill"
            />
            <Pic
              src="imgA7R070671.png"
              alt="Cruise moment"
              d={{ x: 748, y: 10697, w: 409, h: 614 }}
              m={{ x: 127, y: 3972, w: 117, h: 176 }}
            />
            <Pic
              src="imgScreenshot20261007At114333Pm1.png"
              alt="Cruise moment"
              d={{ x: 1184, y: 10697, w: 480, h: 614 }}
              m={{ x: 248, y: 3972, w: 145, h: 176 }}
              imgClassName="xl:top-0 xl:left-0 xl:h-full xl:w-[190.83%] xl:object-fill"
            />

            {/* ============ FILM CAROUSEL ============
                The ‹ › arrows step through the project films (the poster
                visibly changes); the play triangle plays the current film
                inline. `key` re-mounts the player per film so it resets to the
                new poster, and the clipped frame slides the old poster out as
                the new one slides in. */}
            <div
              onAnimationEnd={() => setLeavingFilm(null)}
              {...swipe(stepFilm)}
              className="absolute top-[calc(4220*var(--u))] left-[calc(109*var(--u))] h-[calc(309*var(--u))] w-[calc(173*var(--u))] overflow-hidden xl:top-[calc(11666*var(--u))] xl:left-[calc(719*var(--u))] xl:h-[calc(859*var(--u))] xl:w-[calc(481*var(--u))]"
            >
              {leavingFilm !== null && leavingFilm !== filmIndex ? (
                <InlineFilm
                  key={`leaving-${leavingFilm}`}
                  film={FILMS[leavingFilm]}
                  className={cn(
                    "ajc-slide-out inset-0 h-full w-full",
                    filmDirection > 0 ? "[--slide-to:-100%]" : "[--slide-to:100%]",
                  )}
                  label=""
                  playClassName="h-[calc(20*var(--u))] w-[calc(20*var(--u))] xl:h-[calc(31*var(--u))] xl:w-[calc(30*var(--u))]"
                />
              ) : null}
              <InlineFilm
                key={filmIndex}
                film={FILMS[filmIndex]}
                className={cn(
                  "inset-0 h-full w-full",
                  leavingFilm !== null &&
                    cn(
                      "ajc-slide-in",
                      filmDirection > 0 ? "[--slide-from:100%]" : "[--slide-from:-100%]",
                    ),
                )}
                label={`Play film ${filmIndex + 1} of ${FILMS.length}`}
                playClassName="h-[calc(20*var(--u))] w-[calc(20*var(--u))] xl:h-[calc(31*var(--u))] xl:w-[calc(30*var(--u))]"
              />
            </div>
            <button
              type="button"
              aria-label="Previous film"
              onClick={() => stepFilm(-1)}
              className="font-helvetica text-sage absolute top-[calc(4369*var(--u))] left-[calc(66*var(--u))] w-[calc(14*var(--u))] cursor-pointer text-center text-[length:calc(20*var(--u))] leading-none font-bold transition-[opacity,transform] duration-300 hover:scale-125 hover:opacity-60 active:scale-90 xl:top-[calc(12033*var(--u))] xl:left-[calc(254*var(--u))] xl:w-[calc(73*var(--u))] xl:text-[length:calc(46*var(--u))] xl:tracking-[calc(0.92*var(--u))]"
            >
              &lt;
            </button>
            <button
              type="button"
              aria-label="Next film"
              onClick={() => stepFilm(1)}
              className="font-helvetica text-sage absolute top-[calc(4369*var(--u))] left-[calc(310*var(--u))] w-[calc(14*var(--u))] cursor-pointer text-center text-[length:calc(20*var(--u))] leading-none font-bold transition-[opacity,transform] duration-300 hover:scale-125 hover:opacity-60 active:scale-90 xl:top-[calc(12033*var(--u))] xl:left-[calc(1591*var(--u))] xl:w-[calc(73*var(--u))] xl:text-[length:calc(46*var(--u))] xl:tracking-[calc(0.92*var(--u))]"
            >
              &gt;
            </button>

            {/* ============ THE SALOON AT SUNRISE ============ */}
            <Heading d={{ x: 291, y: 12875, w: 827 }} m={{ x: 49, y: 4610, w: 330 }}>
              The Saloon
              <br />
              At Sunrise
            </Heading>
            <Pic
              src="imgA7R064191.png"
              alt="The saloon at sunrise"
              d={{ x: 1178, y: 12877, w: 455, h: 682 }}
              m={{ x: 108, y: 4744, w: 175, h: 263 }}
            />
            <Pic
              src="imgDsc0847458.png"
              alt="Saloon detail"
              d={{ x: 291, y: 13598, w: 458, h: 686 }}
              m={{ x: -2, y: 5060, w: 144, h: 196 }}
              imgClassName="xl:top-[-2.68%] xl:left-[-5.65%] xl:h-[112.35%] xl:w-[112.16%] xl:object-fill"
            />
            <Pic
              src="imgDsc0071522.png"
              alt="Saloon detail"
              d={{ x: 771, y: 13598, w: 858, h: 686 }}
              m={{ x: 145, y: 5060, w: 245, h: 196 }}
              imgClassName="xl:top-[0.04%] xl:left-[-10.02%] xl:h-[100.01%] xl:w-[119.93%] xl:object-fill"
            />
            <Pic
              src="imgA7R080412.png"
              alt="Morning in the saloon"
              d={{ x: 258, y: 14323, w: 887, h: 686 }}
              m={{ x: -2, y: 5259, w: 254, h: 196 }}
              imgClassName="xl:top-[0.04%] xl:left-[-3.16%] xl:h-[100.01%] xl:w-[116.01%] xl:object-fill"
            />
            <Pic
              src="imgDsc0847465.png"
              alt="Saloon detail"
              d={{ x: 1166, y: 14323, w: 463, h: 686 }}
              m={{ x: 255, y: 5259, w: 144, h: 196 }}
              imgClassName="xl:top-[-0.9%] xl:left-[1.14%] xl:h-[100.4%] xl:w-[98.86%] xl:object-fill"
            />
            <Pic
              src="imgA7R080701.png"
              alt="River life along the Hooghly"
              d={{ x: -6, y: 15318, w: 1925, h: 1238 }}
              m={{ x: 0, y: 5506, w: 390, h: 253 }}
              imgClassName="xl:top-[-0.01%] xl:left-0 xl:h-[103.66%] xl:w-full xl:object-fill"
            />

            {/* ============ THE RIVER CRUISE SPACES ============ */}
            <Heading d={{ x: 274, y: 16892, w: 827 }} m={{ x: 49, y: 5830, w: 330 }}>
              The River <br className="xl:hidden" />
              Cruise <br className="max-xl:hidden" />
              Spaces
            </Heading>
            <Pic
              src="imgA7R058472.png"
              alt="Cruise space"
              d={{ x: 1166, y: 16894, w: 480, h: 686 }}
              m={{ x: 108, y: 5964, w: 175, h: 263 }}
              imgClassName="xl:top-[-13.18%] xl:left-[-11.36%] xl:h-[120%] xl:w-[114.31%] xl:object-fill"
            />
            <Pic
              src="imgDsc0071526.png"
              alt="Cruise space"
              d={{ x: 284, y: 17598, w: 858, h: 686 }}
              m={{ x: -2, y: 6290, w: 250, h: 200 }}
              imgClassName="xl:top-[0.04%] xl:left-[-10.02%] xl:h-[100.01%] xl:w-[119.93%] xl:object-fill"
            />
            <Pic
              src="imgA7R071523.png"
              alt="Cruise space"
              d={{ x: 1166, y: 17600, w: 480, h: 687 }}
              m={{ x: 252, y: 6291, w: 140, h: 200 }}
              imgClassName="xl:top-[-17.96%] xl:left-[0.04%] xl:h-[121%] xl:w-[115.43%] xl:object-fill"
            />
            <Pic
              src="imgA7R056532.png"
              alt="Cruise space"
              d={{ x: 274, y: 18320, w: 479, h: 686 }}
              m={{ x: -7, y: 6495, w: 147, h: 200 }}
              imgClassName="xl:top-[-46.28%] xl:left-[-0.01%] xl:h-[151.08%] xl:w-[144.17%] xl:object-fill"
            />
            <Pic
              src="imgDsc0071527.png"
              alt="Cruise space"
              d={{ x: 788, y: 18320, w: 858, h: 686 }}
              m={{ x: 145, y: 6495, w: 250, h: 200 }}
              imgClassName="xl:top-[0.04%] xl:left-[-19.96%] xl:h-[100.01%] xl:w-[119.93%] xl:object-fill"
            />
            <Pic
              src="imgA7R085101.png"
              alt="Cruise space"
              d={{ x: 269, y: 19044, w: 1376, h: 917 }}
              m={{ x: -7, y: 6699, w: 401, h: 268 }}
            />
            <InlineFilm
              film={SUNDOWNER_FILM}
              className="top-[calc(7084*var(--u))] left-[calc(107*var(--u))] h-[calc(263*var(--u))] w-[calc(176*var(--u))] xl:top-[calc(20236*var(--u))] xl:left-[calc(711*var(--u))] xl:h-[calc(841*var(--u))] xl:w-[calc(494*var(--u))]"
              label="Play the sundowner film"
            />
            <Pic
              src="imgA7R084482.png"
              alt="Sunrise over the river"
              d={{ x: -1, y: 21350, w: 1925, h: 1238 }}
              m={{ x: 0, y: 7464, w: 390, h: 253 }}
              imgClassName="xl:top-[-30.55%] xl:left-[-0.02%] xl:h-[216.88%] xl:w-[114.84%] xl:object-fill"
            />

            {/* ============ THE BENGAL EXPERIENCE ============ */}
            <Heading d={{ x: 274, y: 22836, w: 827 }} m={{ x: 49, y: 7793, w: 330 }}>
              The Bengal
              <br />
              Experience
            </Heading>
            <Pic
              src="imgA7R077811.png"
              alt="Bengal experience"
              d={{ x: 1156, y: 22878, w: 457, h: 692 }}
              m={{ x: 108, y: 7946, w: 173, h: 263 }}
              imgClassName="xl:top-0 xl:left-[-0.04%] xl:h-full xl:w-[100.08%] xl:object-fill"
            />
            <Pic
              src="imgA7R077612.png"
              alt="Bengal experience"
              d={{ x: 1156, y: 23596, w: 457, h: 592 }}
              m={{ x: 255, y: 8301, w: 136, h: 176 }}
              imgClassName="xl:top-[-0.01%] xl:left-[-41.77%] xl:h-[100.01%] xl:w-[194.42%] xl:object-fill"
            />
            <Pic
              src="imgScreenshot20261007At112251Pm1.png"
              alt="Bengal experience"
              d={{ x: 274, y: 23602, w: 859, h: 594 }}
              m={{ x: -4, y: 8301, w: 255, h: 177 }}
              imgClassName="xl:top-[-3.37%] xl:left-[-6.64%] xl:h-[103.37%] xl:w-[106.64%] xl:object-fill"
            />
            <Pic
              src="imgDsc0847451.png"
              alt="Bengal experience"
              d={{ x: 274, y: 24213, w: 1340, h: 686 }}
              m={{ x: -4, y: 8481, w: 398, h: 204 }}
              imgClassName="xl:top-[-60.47%] xl:left-[-0.63%] xl:h-[300%] xl:w-[101.24%] xl:object-fill"
            />
            <Pic
              src="imgScreenshot20261008At125446Am1.png"
              alt="Bengal experience"
              d={{ x: 274, y: 24916, w: 457, h: 600 }}
              m={{ x: 0, y: 8689, w: 135, h: 176 }}
              imgClassName="xl:top-[-1.02%] xl:left-[-1.09%] xl:h-[115.5%] xl:w-[101.09%] xl:object-fill"
            />
            <Pic
              src="imgScreenshot20261008At125814Am2.png"
              alt="Bengal experience"
              d={{ x: 755, y: 24916, w: 859, h: 600 }}
              m={{ x: 139, y: 8689, w: 255, h: 176 }}
              imgClassName="xl:top-[-55.33%] xl:left-[-0.02%] xl:h-[215%] xl:w-[100.03%] xl:object-fill"
              className="max-xl:hidden"
            />
            <Pic
              src="imgScreenshot20261008At125119Am1.png"
              alt="Bengal experience"
              d={{ x: 755, y: 24920, w: 858, h: 592 }}
              m={{ x: 139, y: 8689, w: 255, h: 176 }}
              imgClassName="xl:top-[-0.01%] xl:left-[-7.46%] xl:h-[104.15%] xl:w-[107.46%] xl:object-fill"
            />

            {/* Closing band with the pull quote */}
            <Pic
              src="imgScreenshot20261008At125814Am2.png"
              alt="Clay hands of an unfinished idol"
              className="max-xl:hidden"
              d={{ x: -1, y: 25678, w: 1920, h: 1233 }}
              m={{ x: 0, y: 8917, w: 390, h: 252 }}
              imgClassName="xl:top-[-14.75%] xl:left-[-0.06%] xl:h-[233.83%] xl:w-[100.03%] xl:object-fill"
            />
            {/* The phone frame has its own closing photo (client file "End Quote"). */}
            <Pic
              src="end-quote-mobile.jpg"
              alt="Clay face of an unfinished idol, in half light"
              d={{ x: -1, y: 25678, w: 1920, h: 1233 }}
              m={{ x: 0, y: 8917, w: 390, h: 252 }}
              className="xl:hidden"
            />
            <p
              className="font-cormorant absolute top-(--my) left-(--mx) w-(--mw) text-center text-[length:calc(22*var(--u))] leading-[calc(26*var(--u))] font-medium tracking-[-0.06em] text-[#f8f7f2] [text-shadow:0_0_calc(8*var(--u))_rgb(0_0_0/0.7)] xl:top-(--y) xl:left-(--x) xl:w-(--w) xl:text-[length:calc(40*var(--u))] xl:leading-[calc(76*var(--u))] xl:tracking-[calc(-2.4*var(--u))] xl:[text-shadow:none]"
              style={place({ x: 328, y: 26329, w: 1262 }, { x: 30, y: 9007, w: 330 })}
            >
              “You realise, India is this, and here, in the East, as profoundly as it is anywhere
              else.”
            </p>

            {/* ============ FEATURES ============ */}
            <Heading lg d={{ x: 169, y: 27075, w: 868 }} m={{ x: 49, y: 9226, w: 300 }}>
              Features
            </Heading>
            <Pic
              src="imgImage62.png"
              alt="Read the Assam Bengal Navigation feature in The New York Times"
              href="https://www.nytimes.com/2008/12/21/travel/21personal.html?pagewanted=all&_r=1&"
              d={{ x: 169, y: 27225, w: 457, h: 99 }}
              m={{ x: 114, y: 9303, w: 162, h: 35 }}
              crop="top-[-79.83%] left-0 h-[259.66%] w-full"
            />
            {/* Mobile Figma names this "image 67"; it is the same Condé Nast Traveler mark. */}
            <Pic
              src="imgImage4.png"
              alt="Read the Assam Bengal Navigation feature in Condé Nast Traveler"
              href="https://www.cntraveler.com/story/brahmaputra-river-cruise-in-india-with-andbeyond"
              d={{ x: 711, y: 27225, w: 214, h: 76 }}
              m={{ x: 52, y: 9351, w: 52, h: 18 }}
              crop="inset-0 h-full w-full"
            />
            <Pic
              src="imgImage63.png"
              alt="Read the Assam Bengal Navigation feature on CNN Travel"
              href="https://edition.cnn.com/travel/article/adventure-cruises"
              d={{ x: 1009, y: 27225, w: 152, h: 84 }}
              m={{ x: 52, y: 9309, w: 33, h: 18 }}
              crop="top-[7.09%] left-0 h-[85.82%] w-full"
            />
            <Pic
              src="imgImage66.png"
              alt="Read the Assam Bengal Navigation feature in The Guardian"
              href="https://www.theguardian.com/travel/2016/feb/27/worlds-40-best-cruise-holidays"
              d={{ x: 1287, y: 27221, w: 242, h: 83 }}
              m={{ x: 146, y: 9351, w: 53, h: 18 }}
              crop="top-[-31.17%] left-[-0.17%] h-[164.94%] w-[100.35%]"
            />
            <Pic
              src="imgImage65.png"
              alt="Read the Assam Bengal Navigation feature in Smithsonian Magazine"
              href="https://www.smithsonianmag.com/travel/flower-markets-colonial-forts-shrines-battlefields-take-journey-into-india-180987171/"
              d={{ x: 1650, y: 27197, w: 110, h: 127 }}
              m={{ x: 294, y: 9306, w: 22, h: 26 }}
              crop="inset-0 h-full w-full"
            />

            {/* ============ TEAM ============ */}
            <Heading lg d={{ x: 161, y: 27444, w: 400 }} m={{ x: 49, y: 9412, w: 300 }}>
              Team
            </Heading>
            <p
              className="font-helvetica text-sage absolute top-(--my) left-(--mx) w-(--mw) text-[length:calc(12*var(--u))] leading-[calc(14*var(--u))] font-bold tracking-[0.02em] uppercase xl:top-(--y) xl:left-(--x) xl:w-(--w) xl:text-[length:calc(20*var(--u))] xl:leading-[normal] xl:tracking-[calc(0.4*var(--u))]"
              style={place({ x: 444, y: 27459, w: 184 }, { x: 62, y: 9502, w: 135 })}
            >
              Photography
            </p>
            <p
              className="font-helvetica-regular text-sage absolute top-(--my) left-(--mx) w-(--mw) text-[length:calc(12*var(--u))] leading-[calc(14*var(--u))] tracking-[0.02em] uppercase xl:top-(--y) xl:left-(--x) xl:w-(--w) xl:text-[length:calc(20*var(--u))] xl:leading-[normal] xl:tracking-[calc(0.4*var(--u))] xl:whitespace-nowrap"
              style={place({ x: 780, y: 27459 }, { x: 201, y: 9502, w: 150 })}
            >
              Ansen Antony
            </p>
            <p
              className="font-helvetica text-sage absolute top-(--my) left-(--mx) w-(--mw) text-[length:calc(12*var(--u))] leading-[calc(14*var(--u))] font-bold tracking-[0.02em] uppercase xl:top-(--y) xl:left-(--x) xl:w-(--w) xl:text-[length:calc(20*var(--u))] xl:leading-[normal] xl:tracking-[calc(0.4*var(--u))]"
              style={place({ x: 444, y: 27493, w: 248 }, { x: 62, y: 9536, w: 135 })}
            >
              Film &amp; Sound Design
            </p>
            <p
              className="font-helvetica-regular text-sage absolute top-(--my) left-(--mx) w-(--mw) text-[length:calc(12*var(--u))] leading-[calc(14*var(--u))] tracking-[0.02em] uppercase xl:top-(--y) xl:left-(--x) xl:w-(--w) xl:text-[length:calc(20*var(--u))] xl:leading-[normal] xl:tracking-[calc(0.4*var(--u))] xl:whitespace-nowrap"
              style={place({ x: 780, y: 27493 }, { x: 201, y: 9536, w: 150 })}
            >
              Saksham Khanna
            </p>

            {/* ============ NEXT PROJECT ============ */}
            <p
              aria-hidden
              className="font-cormorant text-taupe absolute top-(--my) left-(--mx) w-(--mw) text-center text-[length:calc(40*var(--u))] leading-[calc(50*var(--u))] tracking-[-0.06em] xl:top-(--y) xl:left-(--x) xl:w-(--w) xl:text-[length:calc(80*var(--u))] xl:leading-[calc(76*var(--u))] xl:font-bold xl:tracking-[calc(-4.8*var(--u))]"
              style={place({ x: 905, y: 27825, w: 110 }, { x: -2, y: 9615, w: 390 })}
            >
              &gt;
            </p>
            <Link
              href="/work/alchi-kitchen"
              className="font-cormorant text-taupe absolute top-(--my) left-(--mx) block w-(--mw) text-center text-[length:calc(40*var(--u))] leading-[calc(60*var(--u))] tracking-[-0.06em] xl:top-(--y) xl:left-(--x) xl:w-(--w) xl:text-[length:calc(80*var(--u))] xl:leading-[calc(76*var(--u))] xl:tracking-[calc(-4.8*var(--u))]"
              style={place({ x: 654, y: 27912, w: 612 }, { x: 3, y: 9657, w: 390 })}
            >
              Next Project
            </Link>
            <p
              className="font-helvetica-regular text-sage absolute top-(--my) left-(--mx) w-(--mw) text-center text-[length:calc(11*var(--u))] leading-[calc(13*var(--u))] tracking-[0.02em] uppercase xl:top-(--y) xl:left-(--x) xl:w-(--w) xl:text-[length:calc(20*var(--u))] xl:leading-[normal] xl:tracking-[calc(0.4*var(--u))] xl:whitespace-nowrap"
              style={place({ x: 810, y: 28011, w: 300 }, { x: 3, y: 9733, w: 390 })}
            >
              Alchi Kitchen
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
