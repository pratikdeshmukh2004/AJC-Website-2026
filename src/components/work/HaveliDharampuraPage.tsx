"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import OptimizedImage from "@/components/ui/OptimizedImage";
import { PhoneCover } from "@/components/work/PhoneCover";
import Link from "next/link";
import { ReadMoreCopy, useExpandReflow } from "@/components/work/ReadMoreCopy";
import { VirsaFilmPlayer } from "@/components/work/VirsaFilmPlayer";
import { VirsaSlideCarousel } from "@/components/work/VirsaSlideCarousel";
import { at, assetPath, cn, place, u, type FrameBox } from "@/lib/utils";

/*
  Haveli Dharampura — project page for AJC-17, from two Figma frames:
    desktop  "Haveli Dharampura"        node 2823:1952, 1920 wide (xl and up)
    mobile   "Haveli Dharampura (mob)"  node 4483:274,   390 wide (below xl)

  Both are pixel canvases. `--u` is 1 px of whichever frame is showing
  (100cqw / 1920 from xl, 100cqw / 390 below), and every element carries its
  position in both frames via place(desktop, mobile): `left-(--mx)` etc. below
  xl, `xl:left-(--x)` etc. from xl. Below xl the canvas is capped at 640px wide
  so tablets get a centred phone layout rather than a 3x-scaled one.

  Mobile Cocktails copy is 118px wide (Figma 105): browser Helvetica
  wraps that column onto more lines than Figma, which pushed "Read more" into
  the photo below.

  Reuses the shared Haveli image set (public/images/projects/haveli-experiences).
  The mobile frame names some photos DSC08474 44–47; they are the same photos
  the desktop frame uses in those spots.

  Palette: background #fdfbf4 (cream), headings #7d7062 (taupe), body #9b9484
  (sage), subsection plate #d3cebf.
*/

const IMG = assetPath("/images/projects/haveli-experiences");
/** Films live alongside the stills, under the shared Haveli image folder. */
const VIDEO = assetPath("/images/projects/haveli-experiences/videos");
/** The client's "6 - Cocktail Tiles" set (646 x 966 each), shown in the slider. */
const TILES = assetPath("/images/projects/haveli-experiences/cocktail-tiles");

/** Canvas heights: last element (Next Project label) plus breathing room. */
const DESKTOP_HEIGHT = 18320;
const MOBILE_HEIGHT = 6966;

/** `sizes` for an image `d` px wide in the 1920 frame and `m` px wide in the 390 one. */
const sizesFor = (d: number, m: number) =>
  `(min-width: 1920px) ${Math.ceil(d)}px, (min-width: 80rem) ${+((d / 1920) * 100).toFixed(2)}vw, ${Math.ceil((m / 390) * 640)}px`;

type Box = Required<FrameBox>;

/** A cover photo at its box in both frames; `href` makes it an external link. */
function Pic({
  src,
  alt,
  d,
  m,
  priority = false,
  href,
  imgClassName,
}: {
  src: string;
  alt: string;
  /** Box in the desktop frame. */
  d: Box;
  /** Box in the mobile frame. */
  m: Box;
  priority?: boolean;
  href?: string;
  /** Extra classes for the image, e.g. a mobile-only crop. */
  imgClassName?: string;
}) {
  const image = (
    <OptimizedImage
      src={`${IMG}/${src}`}
      alt={alt}
      width={d.w}
      height={d.h}
      priority={priority}
      sizes={sizesFor(d.w, m.w)}
      className={cn("absolute inset-0 h-full w-full object-cover", imgClassName)}
    />
  );
  return (
    <div
      className="absolute top-(--my) left-(--mx) h-(--mh) w-(--mw) overflow-hidden xl:top-(--y) xl:left-(--x) xl:h-(--h) xl:w-(--w)"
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
 * Section title. Mobile: Cormorant 45 / 46. Desktop: 80 / 76 (`lg`: 97 / 76).
 * Mobile `y` is the first line's top (the Figma boxes centre one line in 152px).
 */
function Heading({
  children,
  d,
  m,
  lg = false,
  as: Tag = "h2",
}: {
  children: ReactNode;
  d: FrameBox;
  m: FrameBox;
  lg?: boolean;
  as?: "h1" | "h2";
}) {
  return (
    <Tag
      className={cn(
        "font-cormorant absolute top-(--my) left-(--mx) w-(--mw) text-[length:calc(45*var(--u))] leading-[calc(46*var(--u))] tracking-[calc(-2.7*var(--u))] text-[#7d7062] xl:top-(--y) xl:left-(--x) xl:w-(--w) xl:leading-[calc(76*var(--u))]",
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

/** Team role (bold) or name (regular). Mobile 12px, desktop 20px. */
function TeamText({
  children,
  d,
  m,
  bold = false,
}: {
  children: ReactNode;
  d: FrameBox;
  /** Omit to hide below xl (the mobile frame lists each role once). */
  m?: FrameBox;
  bold?: boolean;
}) {
  return (
    <p
      className={cn(
        "absolute top-(--my) left-(--mx) w-(--mw) text-[length:calc(12*var(--u))] leading-[normal] tracking-[calc(0.24*var(--u))] text-[#9b9484] uppercase xl:top-(--y) xl:left-(--x) xl:w-(--w) xl:text-[length:calc(20*var(--u))] xl:tracking-[calc(0.4*var(--u))]",
        bold ? "font-helvetica font-bold" : "font-helvetica-regular xl:leading-[1.25]",
        !m && "max-xl:hidden",
      )}
      style={place(d, m ?? d)}
    >
      {children}
    </p>
  );
}

/**
 * Haveli Dharampura project page — the Figma desktop and mobile case-study
 * frames (AJC-17), using the shared Haveli image set.
 */
export function HaveliDharampuraPage() {
  // Each "Read more" expands in place; everything below its block moves down
  // by the overflow. Next-item tops (desktop / mobile frame): the archive film
  // 1937 / 1290, the cocktails tray photo 7202 / 3022, the Food films 10187
  // (desktop only: the phone frame shows the whole Food copy).
  const [introExpanded, setIntroExpanded] = useState(false);
  const [cocktailsExpanded, setCocktailsExpanded] = useState(false);
  const [foodExpanded, setFoodExpanded] = useState(false);
  // Slide showing in the cocktail slider; drives the title and copy beside it.
  const [cocktail, setCocktail] = useState(0);
  const [introRef, introShift] = useExpandReflow(introExpanded, 1937, 64, 1290);
  const [cocktailsRef, cocktailsShift] = useExpandReflow(cocktailsExpanded, 7202, 64, 3022);
  const [foodRef, foodShift] = useExpandReflow(foodExpanded, 10187);
  const shift = introShift + cocktailsShift + foodShift;

  return (
    <div className="@container relative mx-auto w-full max-w-[40rem] overflow-hidden bg-[#fdfbf4] [--u:calc(100cqw/390)] xl:max-w-[1920px] xl:[--u:calc(100cqw/1920)]">
      <PhoneCover
        src={`${IMG}/imgTheEntranceOfHaveliDharampura21.png`}
        alt="The entrance of Haveli Dharampura"
        width={2001}
        height={1252}
        place="AJC in Old Delhi / दिल्ली"
        year="2025 / २०२५"
        imgClassName="object-[61%_50%]"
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
        <div className="max-xl:hidden">
          <Pic
            src="imgTheEntranceOfHaveliDharampura21.png"
            alt="The entrance of Haveli Dharampura"
            d={{ x: -41, y: -146, w: 2001, h: 1252 }}
            m={{ x: 0, y: 0, w: 0, h: 0 }}
            priority
          />
        </div>
        <p
          className="font-helvetica absolute top-(--y) left-(--x) w-(--w) text-left text-[length:calc(28*var(--u))] font-bold tracking-[calc(0.56*var(--u))] text-white uppercase opacity-80 max-xl:hidden"
          style={at(103, 504, 348)}
        >
          2025 / २०२५
        </p>
        <p
          className="font-helvetica absolute top-(--y) left-(--x) w-(--w) text-right text-[length:calc(28*var(--u))] font-bold tracking-[calc(0.56*var(--u))] text-white uppercase opacity-80 max-xl:hidden"
          style={at(1374, 504, 443)}
        >
          AJC in Old Delhi / दिल्ली
        </p>

        {/* Title + credits + intro */}
        <Heading as="h1" lg d={{ x: 100, y: 1217, w: 868 }} m={{ x: 48, y: 761, w: 358 }}>
          Haveli <br className="xl:hidden" />
          Dharampura
        </Heading>
        <div
          className="font-helvetica-regular absolute top-(--my) left-(--mx) w-(--mw) text-[length:calc(12*var(--u))] leading-[1.56] tracking-[calc(0.24*var(--u))] text-[#7d7062] uppercase opacity-60 xl:top-(--y) xl:left-(--x) xl:w-(--w) xl:text-[length:calc(28*var(--u))] xl:leading-[calc(32*var(--u))] xl:tracking-[calc(0.56*var(--u))] xl:opacity-80"
          style={place({ x: 100, y: 1437, w: 523 }, { x: 55, y: 900, w: 227 })}
        >
          <p>Creative Direction</p>
          <p>Photography</p>
          <p>Videography</p>
        </div>
        <ReadMoreCopy
          compactBelowXl
          ref={introRef}
          className="top-[calc(1009*var(--u))] left-[calc(81*var(--u))] w-[calc(252*var(--u))] xl:top-[calc(1438*var(--u))] xl:left-[calc(972*var(--u))] xl:w-[calc(677*var(--u))]"
          sizeClassName="text-[length:calc(11*var(--u))] xl:text-[length:calc(20*var(--u))]"
          lead={[
            "The Haveli Archive is a visual reverie born in the tangled lanes of Purani Dilli, where our lens turned toward a beautifully restored, 200-year-old Mughal Haveli where time pauses as the city moves in motion. Upon discovery and year long curation, we sought to distill the romance and soul of the old Delhi experience into a living archive that invites travelers into a rare landmark.",
          ]}
          collapsedTail="We began with a comprehensive photography and videography overhaul, archiving the daily movement of the space through a deeply immersive lens. From the exact emotion a guest experiences upon entering into the courtyard…"
          expandedTail={[
            "We began with a comprehensive photography and videography overhaul, archiving the daily movement of the space through a deeply immersive lens. From the exact emotion a guest experiences upon entering into the courtyard, to the thoughtfully curated heritage rituals, every visual asset was built to showcase the paradox of past and present sharing the same room.",
            "Through our deep dive into the property’s identity, we reshaped the visual narrative around Haveli’s culinary offerings. The cuisine draws inspiration from two distinct sides of Purani Dilli: the rich, regal Mughlai flavors of Jama Masjid and the vibrant, nostalgic street chaats of Chandni Chowk. We refocused the brand’s imagery to spotlight this duality – positioning the food, curated cocktails, and the royal tables as an essential cultural destination.",
            "The result doesn’t just document, but invites you into an experience, effortlessly poised between ancestral grandeur and the warmth of a modern welcome.",
          ]}
          expanded={introExpanded}
          onToggle={() => setIntroExpanded((prev) => !prev)}
        />

        {/* Everything below the intro moves down when it is expanded. */}
        <div
          className="absolute top-0 left-0 h-0 w-full transition-transform duration-500 ease-out"
          style={{ transform: `translateY(${u(introShift)})` }}
        >
          {/* Archive film, played in place */}
          <VirsaFilmPlayer
            src={`${VIDEO}/${encodeURIComponent("2 - Video.mp4")}`}
            poster={`${IMG}/imgScreenshot20260618At61204Pm1.png`}
            title="The Haveli Archive film"
            box={{ x: 719, y: 1937, w: 481, h: 859 }}
            triangle={{ x: 208, y: 397, size: 65 }}
            mobile={{ box: { x: 46, y: 1290, w: 298, h: 533 }, triangle: 20 }}
          />

          {/* ============ FULL-BLEED PATTERN ============ */}
          {/* Desktop only: the client took this photo off the phone page. */}
          <div className="max-xl:hidden">
            <Pic
              src="img0D3A82892.png"
              alt="Haveli frescoed wall and figure"
              d={{ x: -10, y: 3105, w: 1940, h: 1236 }}
              m={{ x: 0, y: 1686, w: 390, h: 265 }}
            />
          </div>

          {/* ============ BOUTIQUE ============ */}
          <Heading d={{ x: 302, y: 4509, w: 827 }} m={{ x: 48, y: 1903, w: 358 }}>
            Boutique
          </Heading>
          <Pic
            src="imgDsc0071516.png"
            alt="Boutique interior"
            d={{ x: 302, y: 4641, w: 858, h: 686 }}
            m={{ x: 0, y: 1992, w: 251, h: 198 }}
          />
          <Pic
            src="imgDsc0847440.png"
            alt="Boutique detail"
            d={{ x: 1184, y: 4641, w: 458, h: 686 }}
            m={{ x: 255, y: 1992, w: 132, h: 198 }}
          />
          <Pic
            src="imgDsc0847441.png"
            alt="Boutique corridor"
            d={{ x: 302, y: 5345, w: 661, h: 931 }}
            m={{ x: 0, y: 2192, w: 191, h: 269 }}
          />
          <Pic
            src="img0D3A80821.png"
            alt="Boutique room"
            d={{ x: 984, y: 5344, w: 669, h: 930 }}
            m={{ x: 194, y: 2192, w: 196, h: 268 }}
          />

          {/* ============ COCKTAILS ============ */}
          <Heading d={{ x: 302, y: 6451, w: 827 }} m={{ x: 48, y: 2512, w: 358 }}>
            Cocktails
          </Heading>
          <Pic
            src="imgLalQuila41.png"
            alt="Cocktail glassware"
            d={{ x: 1184, y: 6451, w: 458, h: 722 }}
            m={{ x: 187, y: 2594, w: 166, h: 277 }}
          />
          <ReadMoreCopy
            compactBelowXl
            ref={cocktailsRef}
            className="top-[calc(2598*var(--u))] left-[calc(59*var(--u))] w-[calc(118*var(--u))] xl:top-[calc(6895*var(--u))] xl:left-[calc(300*var(--u))] xl:w-[calc(652*var(--u))]"
            sizeClassName="text-[length:calc(10*var(--u))] xl:text-[length:calc(20*var(--u))]"
            lead={[
              "Cocktails in a Haveli is a visual narrative where our lens turns toward the quiet corners of a 200-year-old haveli, where the pour of cocktails echoes softly against centuries-old arches. Through shifting light and stillness, our photographer sought to distill the mood of a haveli afternoon, where the past meets the modern.",
            ]}
            collapsedTail="“In capturing each frame, we lingered on the silhouettes of cut glass, the shadows cast by filigree balconies, and the alchemy of spirits stirred amidst sandstone walls.”"
            expandedTail={[
              "“In capturing each frame, we lingered on the silhouettes of cut glass, the shadows cast by filigree balconies, and the alchemy of spirits stirred amidst sandstone walls.”",
              "The result is a visual reverie that doesn’t just document, but invites you into a moment, effortlessly poised between grandeur and a quiet unwind.",
            ]}
            expanded={cocktailsExpanded}
            onToggle={() => setCocktailsExpanded((prev) => !prev)}
          />

          {/* Everything below the Cocktails copy moves down when it is expanded. */}
          <div
            className="absolute top-0 left-0 h-0 w-full transition-transform duration-500 ease-out"
            style={{ transform: `translateY(${u(cocktailsShift)})` }}
          >
            <Pic
              src="imgCocktails2.png"
              alt="Cocktails on a tray"
              d={{ x: 302, y: 7202, w: 858, h: 686 }}
              m={{ x: 30, y: 3022, w: 221, h: 177 }}
            />
            <Pic
              src="imgDsc0847416.png"
              alt="Cocktail detail"
              d={{ x: 1184, y: 7202, w: 458, h: 686 }}
              m={{ x: 257, y: 3022, w: 118, h: 177 }}
            />
            {/* Cocktail tiles slider (client's "6 - Cocktail Tiles" set, in
                file order). The three cover tiles play their films in place;
                filenames with spaces / ampersands are URL-encoded. On mobile
                the arrows sit over the photo (Figma Group 213). */}
            <VirsaSlideCarousel
              label="Cocktails of the haveli"
              onChange={setCocktail}
              box={{ x: 302, y: 7937, w: 646, h: 966 }}
              arrows={{ y: 8388, left: 215, right: 1017 }}
              mobile={{
                box: { x: 30, y: 3230, w: 164, h: 245 },
                arrows: { y: 3338, left: 36, right: 163 },
                play: 20,
                arrowsOnImage: true,
              }}
              slides={[
                {
                  src: `${TILES}/6-1.jpg`,
                  alt: "Shaam & Champagne on the haveli balcony",
                  video: `${VIDEO}/${encodeURIComponent("Shaam & Champagne.mp4")}`,
                },
                { src: `${TILES}/6-2.png`, alt: "Lal Quila cocktail framed in a mirror" },
                { src: `${TILES}/6-3.png`, alt: "Whisky outside an Old Delhi breakfast shop" },
                {
                  src: `${TILES}/6-4.png`,
                  alt: "A City in Motion: whisky held up as a rickshaw passes",
                  video: `${VIDEO}/6-4-Video.mp4`,
                },
                { src: `${TILES}/6-5.png`, alt: "Kesari cocktail raised in the courtyard" },
                {
                  src: `${TILES}/6-6.png`,
                  alt: "Stir of the Gin beneath the haveli arches",
                  video: `${VIDEO}/${encodeURIComponent("Gin & Tonic.mp4")}`,
                },
                { src: `${TILES}/6-7.png`, alt: "The Haveli Wine under a jharokha" },
                { src: `${TILES}/6-8.png`, alt: "Indian Summer cocktail with a chilli-salt rim" },
              ]}
            />

            {/* Phone only: scroller line that follows the slider (Figma comment 307). */}
            <div
              aria-hidden
              className="absolute top-[calc(3514*var(--u))] left-[calc(30*var(--u))] h-[calc(2*var(--u))] w-[calc(322*var(--u))] bg-[#d9d9d9] xl:hidden"
            >
              <div
                className="h-full w-[calc(80*var(--u))] bg-black/49 transition-transform duration-500 ease-out"
                // 242 = 322px line less the 80px thumb, shared by the 7 steps between 8 slides.
                style={{ transform: `translateX(${u((242 / 7) * cocktail)})` }}
              />
            </div>

            {/* Cocktail name and copy. The last line always sits on the photo's base
                (phone y3475, desktop y8903), however long the slide's copy is. */}
            <div className="absolute top-[calc(3269*var(--u))] left-[calc(215*var(--u))] flex h-[calc(206*var(--u))] w-[calc(157*var(--u))] flex-col justify-between xl:top-[calc(8903*var(--u))] xl:left-[calc(1000*var(--u))] xl:block xl:h-auto xl:w-[calc(668*var(--u))] xl:-translate-y-full">
              <h3 className="font-cormorant text-[length:calc(25*var(--u))] leading-[calc(21*var(--u))] tracking-[calc(-1.5*var(--u))] text-[#7d7062] xl:text-[length:calc(50*var(--u))] xl:leading-[calc(76*var(--u))] xl:tracking-[calc(-3*var(--u))]">
                {cocktail === 0 && (
                  <>
                    Shaam &amp; <br className="xl:hidden" />
                    Champagne
                  </>
                )}
                {cocktail === 1 && <>Lal Quila</>}
                {cocktail === 2 && (
                  <>
                    <span className="max-xl:hidden">Journey Of </span>A Drink{" "}
                    <br className="xl:hidden" />
                    In Old Delhi
                  </>
                )}
                {cocktail === 3 && (
                  <>
                    A City <br className="xl:hidden" />
                    In Motion
                  </>
                )}
                {cocktail === 4 && (
                  <>
                    Kesari In The <br className="xl:hidden" />
                    Courtyard
                  </>
                )}
                {cocktail === 5 && (
                  <>
                    Stir of <br className="xl:hidden" />
                    the Gin
                  </>
                )}
                {cocktail === 6 && (
                  <>
                    The <br className="xl:hidden" />
                    Haveli Wine
                  </>
                )}
                {cocktail === 7 && (
                  <>
                    Indian <br className="xl:hidden" />
                    Summer
                  </>
                )}
              </h3>
              <p className="font-helvetica-regular text-[length:calc(10*var(--u))] leading-[calc(11*var(--u))] tracking-[calc(0.2*var(--u))] text-[#9b9484] xl:mt-[calc(22*var(--u))] xl:text-[length:calc(20*var(--u))] xl:leading-[1.15] xl:tracking-[calc(0.4*var(--u))]">
                {cocktail === 0 && (
                  <>
                    A bottle rests in its bucket, flanked by fluted glasses catching the last light
                    of day. On the balcony of a 200-year-old haveli, champagne meets the stillness
                    of Old Delhi&rsquo;s grey alleys, where it is now often poured. A solemn staff
                    member stands by — upright, composed, embodying the quiet tension between
                    heritage and hedonism, service and celebration.
                  </>
                )}
                {cocktail === 1 &&
                  "Captured under the warm Delhi sun, this image uses a mirror reflection to frame Lal Quila, a cocktail that channels the spirit of the Red Fort itself. The photography plays with light and symmetry, echoing the fort’s intricate architecture while highlighting the drink’s vibrant presence."}
                {cocktail === 2 &&
                  "A glass of whisky stands quietly outside a breakfast shop that feels older than memory, its faded walls holding stories of countless mornings. In the background, a vintage-style menu board lingers in soft blur, hinting at decades of servings. This is a drink far from its expected setting, yet right at home, tracing the Old Delhi’s streets."}
                {cocktail === 3 &&
                  "A smooth whisky rests firmly in hand, poised amid the vibrant pulse of the street. Behind, a rickshaw blurs past, capturing the relentless rhythm of Old Delhi’s ever-moving mosaic. This frame freezes a moment where calm indulgence meets the city’s ceaseless flow. It reflects a city that keeps moving and a haveli that feels paused in time."}
                {cocktail === 4 &&
                  "A pour of saffron and sparkling wine, Kesari is served in a vintage glass, with a crisp cheese cracker resting on its side. Saffron, once prized in Mughal courts, returns not in a feast, but in a flute, reframed as an afternoon indulgence. Shot in the haveli’s inner courtyard, the drink becomes a quiet nod to the gatherings that once filled this space."}
                {cocktail === 5 &&
                  "Styled with timeworn brass antiques and an elegant glass decanter, this gin and tonic comes to life in the quiet theatre of the haveli. Caught mid-stir, the drink captures a moment in motion, the liquid glinting as it swirls. Behind it, the haveli’s iconic green balcony and 3 arches stand in symmetry — framing the scene in history, and turning a simple pour into a portrait."}
                {cocktail === 6 &&
                  "Framed by the haveli’s intricate jharokhas, the light danced softly across the glass, casting shadows. The top floor of the haveli stood proudly in the background, whispering stories of the past, while the sky above, though teasingly meant to catch pigeons — held only quiet stillness. The haveli wine, that smelled divine, was poured into a vintage Nick & Nora glass, repurposed elegantly as a flute."}
                {cocktail === 7 &&
                  "Rimmed with Khari Baoli’s red chili and pink salt, Indian Summer is served in a sleek coupe glass, a bold reflection of the season’s heat. Nearby, small mango slices sprinkled with spice rest on a plate — a nostalgic nod to the simple pleasures of an Indian summer."}
              </p>
            </div>
            {/* Tinted plate behind the portrait (desktop frame only) */}
            <div
              className="absolute bg-[#d3cebf] max-xl:hidden"
              style={{ left: u(1171), top: u(9032), width: u(483), height: u(711) }}
            />
            {/* Desktop: beside Shaam & Champagne. Mobile: beside the Food copy. */}
            <Pic
              src="imgDsc0847415.png"
              alt="A plate served on the haveli balcony"
              d={{ x: 1172, y: 9026, w: 481, h: 722 }}
              m={{ x: 187, y: 3650, w: 165, h: 277 }}
            />

            {/* ============ FOOD ============ */}
            <Heading d={{ x: 302, y: 9026, w: 827 }} m={{ x: 48, y: 3566, w: 358 }}>
              Food
            </Heading>
            {/* Phone: the whole copy, no Read more (Figma comments 305, 306). The quote
                follows the narrow column, at y3949 or lower if it wraps longer. */}
            <div className="font-helvetica-regular text-sage absolute top-[calc(3652*var(--u))] left-[calc(57*var(--u))] w-[calc(282*var(--u))] text-[length:calc(10*var(--u))] leading-[calc(11*var(--u))] tracking-[0.02em] xl:hidden">
              <div className="min-h-[calc(285*var(--u))] w-[calc(120*var(--u))] space-y-[calc(11*var(--u))]">
                <p>
                  Dine under the Arches is a continuation of the visual narrative where our lens
                  turned toward the culinary legacy of Dharampura.
                </p>
                <p>
                  In the by-lanes of Delhi 6, the food draws inspiration from the two sides of Old
                  Delhi; one where Jains resided and the chaat gali thrived, and another where,
                  closer to Jama Masjid, Mughlai aromas filled the air.
                </p>
                <p>
                  Through shifting light and stillness, we sought to echo the origins of this food
                  within the frame of the photograph.
                </p>
              </div>
              <p className="mt-[calc(12*var(--u))]">
                “In capturing each dish, we lingered on patterned floors, balconies opening to Old
                Delhi’s streets, and courtyards that have carried 200 years of history. The result
                is a visual trail that doesn’t just invite, but beckons you to dine, slowly,
                unhurried, as the haveli always intended.”
              </p>
            </div>
            <ReadMoreCopy
              ref={foodRef}
              className="top-[calc(9547*var(--u))] left-[calc(300*var(--u))] w-[calc(677*var(--u))] max-xl:hidden"
              lead={[
                "Dine under the Arches is a continuation of the visual narrative where our lens turned toward the culinary legacy of Dharampura, where the food draws inspiration from the two sides of Old Delhi; one where Jains resided and the chaat gali thrived, and another where, closer to Jama Masjid, Mughlai aromas filled the air.",
              ]}
              collapsedTail="Through shifting light and stillness, we sought to echo the origins of this food within the frame of the photograph."
              expandedTail={[
                "Through shifting light and stillness, we sought to echo the origins of this food within the frame of the photograph.",
                "“In capturing each dish, we lingered on patterned floors, balconies opening to Old Delhi’s streets, and courtyards that have carried 200 years of history. The result is a visual trail that doesn’t just invite, but beckons you to dine, slowly, unhurried, as the haveli always intended.”",
              ]}
              expanded={foodExpanded}
              onToggle={() => setFoodExpanded((prev) => !prev)}
            />

            {/* Everything below the Food copy moves down when it is expanded. */}
            <div
              className="absolute top-0 left-0 h-0 w-full transition-transform duration-500 ease-out"
              style={{ transform: `translateY(${u(foodShift)})` }}
            >
              {/* Food films slider: the "Dine under the Arches" film plus the
                  client's Desserts of Old Delhi and Palak Patta Chaat films,
                  each playing in place. Posters for the last two are their
                  opening frames (food/). */}
              <VirsaSlideCarousel
                label="Food of the haveli"
                box={{ x: 701, y: 10187, w: 517, h: 924 }}
                arrows={{ y: 10598, left: 254, right: 1591 }}
                mobile={{
                  box: { x: 113, y: 4072, w: 165, h: 294 },
                  arrows: { y: 4209, left: 67, right: 311 },
                  play: 20,
                }}
                slides={[
                  {
                    src: `${IMG}/imgScreenshot20260618At63357Pm1.png`,
                    alt: "Dine under the Arches film",
                    video: `${VIDEO}/7-1-Video.mp4`,
                  },
                  {
                    src: `${IMG}/food/desserts-of-old-delhi.jpg`,
                    alt: "Desserts of Old Delhi film",
                    video: `${VIDEO}/${encodeURIComponent("Desserts of Old Delhi.mp4")}`,
                  },
                  {
                    src: `${IMG}/food/palak-patta-chaat.jpg`,
                    alt: "Palak Patta Chaat film",
                    video: `${VIDEO}/${encodeURIComponent("Palak Patta Chaat.mp4")}`,
                  },
                ]}
              />

              {/* ============ ARTISTS OF HAVELI ============ */}
              <Heading d={{ x: 302, y: 11320, w: 827 }} m={{ x: 48, y: 4429, w: 358 }}>
                Artists of Haveli
              </Heading>
              <Pic
                src="imgDsc007151.png"
                alt="Artist at work"
                d={{ x: 302, y: 11446, w: 858, h: 686 }}
                m={{ x: 0, y: 4528, w: 249, h: 199 }}
              />
              <Pic
                src="imgDsc084742.png"
                alt="Artist portrait"
                d={{ x: 1184, y: 11446, w: 458, h: 686 }}
                m={{ x: 252, y: 4528, w: 137, h: 199 }}
              />
              <Pic
                src="imgDsc0847411.png"
                alt="Artist detail"
                d={{ x: 302, y: 12150, w: 661, h: 931 }}
                m={{ x: 0, y: 4730, w: 195, h: 270 }}
              />
              <Pic
                src="imgDsc0847414.png"
                alt="Artist detail"
                d={{ x: 985, y: 12150, w: 661, h: 931 }}
                m={{ x: 198, y: 4730, w: 192, h: 270 }}
              />
              <Pic
                src="img0D3A82611.png"
                alt="Artisans of the haveli"
                d={{ x: 302, y: 13099, w: 1344, h: 884 }}
                m={{ x: 0, y: 5004, w: 390, h: 257 }}
              />
              <Pic
                src="imgDsc0847413.png"
                alt="Artist detail"
                d={{ x: 302, y: 14001, w: 661, h: 931 }}
                m={{ x: 0, y: 5264, w: 192, h: 270 }}
              />
              <Pic
                src="imgDsc0847412.png"
                alt="Artist detail"
                d={{ x: 985, y: 14001, w: 661, h: 931 }}
                m={{ x: 195, y: 5264, w: 195, h: 270 }}
              />

              {/* ============ FROM THE ROYAL COURTS ============ */}
              <Heading d={{ x: 302, y: 15084, w: 827 }} m={{ x: 48, y: 5600, w: 358 }}>
                From the <br className="xl:hidden" />
                Royal Courts
              </Heading>
              <Pic
                src="img0D3A82612.png"
                alt="From the royal courts"
                d={{ x: 302, y: 15213, w: 1344, h: 884 }}
                m={{ x: -8, y: 5736, w: 398, h: 262 }}
              />
              <Pic
                src="imgDsc0847442.png"
                alt="Royal court detail"
                d={{ x: 302, y: 16115, w: 661, h: 931 }}
                m={{ x: -8, y: 6001, w: 196, h: 276 }}
              />
              <Pic
                src="imgDsc0847443.png"
                alt="Royal court detail"
                d={{ x: 985, y: 16115, w: 661, h: 931 }}
                m={{ x: 191, y: 6001, w: 199, h: 276 }}
              />

              {/* ============ FEATURES ============ */}
              <Heading lg d={{ x: 133, y: 17189, w: 612 }} m={{ x: 48, y: 6333, w: 358 }}>
                Features
              </Heading>
              <Pic
                src="imgImage16.png"
                alt="Read the Haveli Dharampura feature in Architectural Digest"
                href="https://www.architecturaldigest.in/story/11-restaurants-in-india-that-are-housed-in-iconic-heritage-structures/"
                d={{ x: 133, y: 17382, w: 145, h: 94 }}
                m={{ x: 49, y: 6432, w: 40, h: 26 }}
              />
              <Pic
                src="imgImage4.png"
                alt="Read the Haveli Dharampura feature in Condé Nast Traveller"
                href="https://www.cntraveller.in/story/a-restored-haveli-in-chandni-chowk-is-a-peek-into-the-neighbourhoods-past-and-future/"
                d={{ x: 532, y: 17396, w: 227, h: 80 }}
                m={{ x: 114, y: 6432, w: 68, h: 24 }}
              />
              <Pic
                src="imgImage15.png"
                alt="Read the Haveli Dharampura feature in Travel + Leisure Asia"
                href="https://www.travelandleisureasia.com/in/hotels/india-hotels/check-in-haveli-dharampura-chandni-chowk-old-delhi/"
                d={{ x: 1013, y: 17408, w: 308, h: 72 }}
                m={{ x: 207, y: 6434, w: 85, h: 20 }}
              />
              <Pic
                src="imgImage21.png"
                alt="Read the Haveli Dharampura feature in South China Morning Post"
                href="https://www.scmp.com/magazines/style/travel-food/article/3010133/welcome-havelie-dharampura-rare-oasis-amid-chaos-old"
                d={{ x: 1575, y: 17340, w: 143, h: 136 }}
                m={{ x: 317, y: 6429, w: 31, h: 29 }}
              />

              {/* ============ TEAM ============ */}
              {/* Desktop: two rows of role + name. Mobile: one row per role,
                  names stacked (Figma 4036:2018–2023). */}
              <Heading lg d={{ x: 133, y: 17642, w: 612 }} m={{ x: 49, y: 6529, w: 358 }}>
                Team
              </Heading>
              <TeamText bold d={{ x: 407, y: 17658, w: 228 }} m={{ x: 62, y: 6606, w: 98 }}>
                videography
              </TeamText>
              <TeamText bold d={{ x: 937, y: 17658, w: 192 }} m={{ x: 62, y: 6658, w: 106 }}>
                Photography
              </TeamText>
              <TeamText bold d={{ x: 1389, y: 17658, w: 192 }} m={{ x: 62, y: 6702, w: 129 }}>
                direction
              </TeamText>
              <TeamText bold d={{ x: 407, y: 17694, w: 184 }}>
                videography
              </TeamText>
              <TeamText bold d={{ x: 937, y: 17694, w: 184 }}>
                Photography
              </TeamText>
              <TeamText d={{ x: 635, y: 17658, w: 248 }} m={{ x: 201, y: 6606, w: 135 }}>
                Pulkit Khandelwal
              </TeamText>
              <TeamText d={{ x: 635, y: 17694, w: 233 }} m={{ x: 201, y: 6620, w: 135 }}>
                Sarthak Panwar
              </TeamText>
              <TeamText d={{ x: 1165, y: 17658, w: 203 }} m={{ x: 201, y: 6658, w: 124 }}>
                Nishant
              </TeamText>
              <TeamText d={{ x: 1165, y: 17694, w: 233 }} m={{ x: 201, y: 6672, w: 124 }}>
                IDRIS M
              </TeamText>
              <TeamText d={{ x: 1545, y: 17658, w: 203 }} m={{ x: 201, y: 6702, w: 124 }}>
                saksham KHANNA
              </TeamText>

              {/* ============ NEXT PROJECT ============ */}
              <Link
                href="/work/haveli-experiences"
                className="font-cormorant absolute top-(--my) left-(--mx) block w-(--mw) text-center text-[length:calc(40*var(--u))] leading-[calc(76*var(--u))] tracking-[calc(-2.4*var(--u))] text-[#7d7062] xl:top-(--y) xl:left-(--x) xl:w-(--w) xl:text-[length:calc(80*var(--u))] xl:tracking-[calc(-4.8*var(--u))]"
                style={place({ x: 654, y: 17944, w: 612 }, { x: -111, y: 6813, w: 612 })}
              >
                Next Project
              </Link>
              <div
                aria-hidden
                className="font-cormorant absolute top-(--my) left-(--mx) w-(--mw) text-center text-[length:calc(40*var(--u))] leading-[calc(76*var(--u))] font-bold text-[#7d7062] xl:top-(--y) xl:left-(--x) xl:w-(--w) xl:text-[length:calc(80*var(--u))] xl:leading-none"
                style={place({ x: 905, y: 17856, w: 110 }, { x: 135, y: 6765, w: 110 })}
              >
                &gt;
              </div>
              <p
                className="font-helvetica-regular absolute top-(--my) left-(--mx) w-(--mw) text-center text-[length:calc(11*var(--u))] leading-[normal] tracking-[calc(0.22*var(--u))] text-[#9b9484] uppercase xl:top-(--y) xl:left-(--x) xl:w-(--w) xl:text-[length:calc(20*var(--u))] xl:leading-[1.25] xl:tracking-[calc(0.4*var(--u))]"
                style={place({ x: 848, y: 18051, w: 225 }, { x: 131, y: 6889, w: 127 })}
              >
                Haveli Experiences
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
