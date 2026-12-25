import type { Metadata } from "next";
import type { ReactNode } from "react";
import OptimizedImage from "@/components/ui/OptimizedImage";
import { AjcHospitalityLogo, AjcLogo, ApekshaJainWordmark, ScriptCycle } from "@/components/brand";
import { EnquiryForm } from "@/components/hospitality/EnquiryForm";
import { ProcessSlide, ProcessSlider } from "@/components/hospitality/ProcessSlider";
import { ProcessStage } from "@/components/hospitality/ProcessStage";
import { WhatWeDo } from "@/components/hospitality/WhatWeDo";
import { WorkCarousel, WorkTile } from "@/components/hospitality/WorkCarousel";
import { assetPath, at, u } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Hospitality",
  description:
    "AJC Hospitality is a consultancy and advisory for small luxury hotels across India, Asia and Europe, shaping the narrative, identity and guest experience of new launches and re-brands.",
};

// String srcs are not basePath-prefixed by next/image, so prefix them here
// (required on GitHub Pages, which serves the site under a subpath).
const IMG = assetPath("/images/hospitality");

/*
  Figma: "AJC Web Page" → frame "AJC Hospitality" (updated node 4371:507), 1920 x 9134.
  Ticket: AJC-10.

  xl and up: the frame as a scaled canvas, like the About page. `--u` = 1 Figma
  px = 100cqw / 1920, and elements sit at their Figma coordinates via inline
  Tailwind (`xl:absolute xl:m-0 xl:left-(--x) xl:top-(--y)`, plus `xl:w-(--w)`)
  reading the CSS variables set by `at(x, y, w)` from @/lib/utils. Container units resolve
  against an *ancestor* container, so everything using `--u` lives inside the
  canvas div, a child of the `@container` <main>.

  Below xl: the same elements in normal flow, stacked (the design has no mobile
  frame). Wrappers that only exist for that flow layout switch to plain blocks
  at xl, so the canvas stays the containing block for every positioned element.
*/

/** One line, broken where the design breaks it: a block at xl, flowing text below. */
function Line({ children }: { children: ReactNode }) {
  return <span className="xl:block xl:whitespace-nowrap">{children} </span>;
}

/**
 * AJC Hospitality (ticket AJC-10). The site footer comes from the root layout.
 */
export default function HospitalityPage() {
  return (
    <>
      <HospitalityMobile />
      <div className="hidden md:block">
        <HospitalityDesktop />
      </div>
    </>
  );
}
function HospitalityDesktop() {
  return (
    <main className="@container mx-auto w-full max-w-[1920px] bg-[#f8f7f2] [--u:calc(100cqw/1920)]">
      <div className="relative w-full xl:h-[calc(8601*var(--u))]">
        {/* ---- Hero: 1920 x 1005 ---- */}
        <section className="relative flex min-h-[85svh] flex-col items-center justify-end overflow-hidden bg-[#1c1c1c] px-6 pt-32 pb-14 xl:absolute xl:top-0 xl:left-0 xl:block xl:h-[calc(1005*var(--u))] xl:min-h-0 xl:w-full xl:p-0">
          {/* Single photo filling the hero box. The export is 1920x905 while
              Figma's hero is 1005 tall, so object-cover crops it a touch rather
              than faking extra height (which showed a mirrored seam). */}
          <div className="absolute inset-0 overflow-hidden [&>img]:h-full [&>img]:w-full [&>img]:object-cover">
            <OptimizedImage
              src={`${IMG}/1.png`}
              alt="Hands holding a curved stick beside a brass bowl, next to a carved wooden post"
              width={1920}
              height={905}
              priority
              sizes="100vw"
            />
          </div>

          <h1
            className="relative m-0 w-56 text-[#f8f7f2] md:w-72 xl:absolute xl:top-(--y) xl:left-(--x) xl:w-(--w)"
            style={at(799, 684, 327)}
          >
            <span className="sr-only">AJC Hospitality</span>
            <AjcHospitalityLogo className="block w-full" />
          </h1>
          <p
            className="font-helvetica-ui relative mt-6 text-center text-[0.8125rem] leading-[1.6] tracking-[0.04em] text-[#f8f7f2] uppercase xl:absolute xl:top-(--y) xl:left-(--x) xl:m-0 xl:w-(--w) xl:text-[length:calc(21.5*var(--u))] xl:leading-[calc(31*var(--u))]"
            style={at(720, 750, 485)}
          >
            A consultancy &amp; advisory
            <br />
            for small luxury hotels
          </p>
          {/* Regions: the bars are "I" glyphs, as in the design. */}
          <p
            className="font-helvetica-ui relative mt-6 flex items-center justify-center gap-3 text-center text-[0.8125rem] leading-[1.6] tracking-[0.04em] text-[#f8f7f2] uppercase xl:absolute xl:top-(--y) xl:left-(--x) xl:m-0 xl:w-(--w) xl:gap-[calc(20*var(--u))] xl:text-[length:calc(21.5*var(--u))] xl:leading-[calc(31*var(--u))]"
            style={at(720, 874, 485)}
          >
            <span>India</span>
            <span aria-hidden>I</span>
            <span>Asia</span>
            <span aria-hidden>I</span>
            <span>Europe</span>
          </p>
        </section>

        {/* ---- Who We Are: three columns at x 209 / 753 / 1266, y 1338 ---- */}
        <section className="px-6 py-16 md:px-12 md:py-24 xl:p-0">
          <h2
            className="font-cormorant text-taupe text-[2.75rem] leading-[1.05] font-normal tracking-[-0.06em] md:text-[3.5rem] xl:absolute xl:top-(--y) xl:left-(--x) xl:m-0 xl:w-(--w) xl:text-[length:calc(104*var(--u))] xl:leading-[calc(96*var(--u))]"
            style={at(198, 1163, 1088)}
          >
            Who We Are
          </h2>
          {/* Stacked below lg: cap the line length (~75 characters). */}
          <div className="mt-10 grid max-w-xl gap-8 lg:max-w-none lg:grid-cols-3 xl:mt-0 xl:block">
            <div
              className="font-helvetica-ui text-sage text-[0.9375rem] leading-[1.6] tracking-[0.02em] opacity-85 xl:absolute xl:top-(--y) xl:left-(--x) xl:m-0 xl:w-(--w) xl:text-[length:calc(22*var(--u))] xl:leading-[calc(25*var(--u))]"
              style={at(209, 1338, 424)}
            >
              <p>AJC has been our way of shaping hotels.</p>
              <p className="mt-4 xl:mt-[calc(25*var(--u))]">
                We began in 2024 with a foundation in business and strategy, entering the world of
                hospitality through our first residency in Ladakh.
              </p>
              <p className="mt-4 xl:mt-[calc(25*var(--u))]">
                Over one year in the Indian Himalayas, launching a hotel, our hotel, we saw
                firsthand what identity and cultural fabric can create: one of India’s finest
                boutique hotels.
              </p>
            </div>

            <div
              className="font-helvetica-ui text-sage text-[0.9375rem] leading-[1.6] tracking-[0.02em] opacity-85 xl:absolute xl:top-(--y) xl:left-(--x) xl:m-0 xl:w-(--w) xl:text-[length:calc(22*var(--u))] xl:leading-[calc(25*var(--u))]"
              style={at(758, 1338, 385)}
            >
              <p>
                It taught us; what guests feel when they think of a hotel is just as vital as the
                hotel itself.
              </p>
              <p className="mt-4 xl:mt-[calc(25*var(--u))]">
                “It is the human touch, the human story, that people truly travel for.”
              </p>
              <p className="mt-4 xl:mt-[calc(25*var(--u))]">
                With that truth, we soon established AJC Hospitality.
              </p>
              <p className="mt-4 xl:mt-[calc(25*var(--u))]">
                We believe small luxury hotels around the world deserve a crucial level of
                intentionality.
              </p>
            </div>

            <div
              className="font-helvetica-ui text-sage text-[0.9375rem] leading-[1.6] tracking-[0.02em] opacity-85 xl:absolute xl:top-(--y) xl:left-(--x) xl:m-0 xl:w-(--w) xl:text-[length:calc(22*var(--u))] xl:leading-[calc(25*var(--u))]"
              style={at(1266, 1338, 392)}
            >
              <p>
                When you invest deeply in your narrative rather than selling generic room nights,
                guests stop comparing on price and begin stepping into a rare cultural world from
                their very first interaction.
              </p>
              <p className="mt-4 xl:mt-[calc(25*var(--u))]">
                If your hotel feels like anywhere else, guests will treat it like everywhere else.
              </p>
              <p className="mt-4 xl:mt-[calc(25*var(--u))]">For this, we enter your journey.</p>
            </div>
          </div>
        </section>

        {/* ---- What We Do + statement ---- */}
        <section className="px-6 py-16 md:px-12 md:py-24 xl:p-0">
          <h2
            className="font-cormorant text-taupe text-[2.75rem] leading-[1.05] font-normal tracking-[-0.06em] md:text-[3.5rem] xl:absolute xl:top-(--y) xl:left-(--x) xl:m-0 xl:w-(--w) xl:text-[length:calc(104*var(--u))] xl:leading-[calc(96*var(--u))]"
            style={at(209, 2052, 1088)}
          >
            What We Do
          </h2>
          <div className="lg:grid lg:grid-cols-2 lg:gap-12 xl:block">
            <WhatWeDo />
          </div>
          <p
            className="font-cormorant text-taupe mt-16 text-center text-[1.625rem] leading-[1.2] font-normal tracking-[-0.06em] md:text-[2rem] xl:absolute xl:top-(--y) xl:left-(--x) xl:m-0 xl:mt-0 xl:w-(--w) xl:text-[length:calc(50*var(--u))] xl:leading-[calc(66*var(--u))]"
            style={at(391, 2832, 1050)}
          >
            <Line>Strategic Brand &amp; Storytelling is not just a creative layer; it is</Line>
            <Line>the commercial engine that defines the Average Daily Rate</Line>
            <Line>(ADR) and long-term asset valuation of hotels.</Line>
          </p>
        </section>

        {/* ---- How We Do It band: 1920 x 905 at y 3232 ---- */}
        <section
          className="relative flex min-h-[60svh] flex-col items-center justify-center overflow-hidden px-6 py-24 xl:absolute xl:top-(--y) xl:left-0 xl:block xl:h-[calc(905*var(--u))] xl:min-h-0 xl:w-full xl:p-0"
          style={at(0, 3232)}
        >
          <div className="absolute inset-0 overflow-hidden [&>img]:h-full [&>img]:w-full [&>img]:object-cover">
            <OptimizedImage
              src={`${IMG}/2.png`}
              alt="A woman in profile reaching for cones of yarn on a shelf"
              width={1920}
              height={905}
              sizes="100vw"
            />
          </div>
          {/* Flow layout only: the photo is cropped tighter there, so lift the contrast. */}
          <div aria-hidden className="absolute inset-0 bg-black/25 xl:hidden" />
          <h2
            className="font-cormorant relative text-center text-[3.25rem] leading-none font-normal tracking-[-0.08em] text-[#f8f7f2] xl:absolute xl:top-(--y) xl:left-(--x) xl:m-0 xl:w-(--w) xl:text-[length:calc(118*var(--u))] xl:leading-[calc(81*var(--u))]"
            style={at(591, 419, 726)}
          >
            How We Do It
          </h2>
          <p
            className="font-helvetica-ui relative mt-5 text-center text-[0.75rem] leading-[1.5] text-[#f8f7f2] uppercase xl:absolute xl:top-(--y) xl:left-(--x) xl:m-0 xl:w-(--w) xl:text-[length:calc(21*var(--u))] xl:leading-[calc(23*var(--u))]"
            style={at(653, 534, 615)}
          >
            New Launches <span className="px-2 xl:px-[calc(8*var(--u))]">|</span> Hotel Re-brands
          </p>
        </section>

        {/* ---- Our Process ---- */}
        <section className="px-6 py-16 md:px-12 md:py-24 xl:p-0">
          <h2
            className="font-cormorant text-taupe text-[2.75rem] leading-[1.05] font-normal tracking-[-0.06em] md:text-[3.5rem] xl:absolute xl:top-(--y) xl:left-(--x) xl:m-0 xl:w-(--w) xl:text-[length:calc(104*var(--u))] xl:leading-[calc(96*var(--u))]"
            style={at(209, 4321, 1088)}
          >
            Our Process
          </h2>
          <p
            className="font-cormorant mt-4 text-[1.375rem] leading-[1.3] font-normal tracking-[-0.06em] text-[#7d7062] xl:absolute xl:top-(--y) xl:left-(--x) xl:m-0 xl:text-[length:calc(40*var(--u))] xl:leading-[calc(66*var(--u))] xl:whitespace-nowrap"
            style={at(214, 4429)}
          >
            We step into the critical window between construction and operations - and sometimes
            years later.
          </p>
          {/* Offsets are from the Figma frame. */}
          <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-x-12 md:gap-y-14 xl:mt-0 xl:block">
            <ProcessStage
              title="De-briefing with Core Stories"
              lines={3}
              geometry={{
                x: 209,
                y: 4627,
                body: { dx: 5, gap: 15, width: 522 },
                more: { dx: 7, gap: 19 },
              }}
            >
              <p>
                Before any branding or experiential work begins, we uncover the foundational
                narrative of a hotel.
              </p>
              <p>
                Through our 4-stage <em>Steel Box</em> debriefing process, we understand the
                founder’s original vision, the architectural intent, and the deeper cultural roots
                of the region to create a singular, defensible story.
              </p>
            </ProcessStage>

            <ProcessStage
              title="Living Residency & Audit"
              lines={3}
              geometry={{
                x: 1202,
                y: 4631,
                body: { dx: 0, gap: 11, width: 522 },
                more: { dx: 7, gap: 19 },
              }}
            >
              <p>We do not believe in designing luxury from a distance.</p>
              <p>
                To truly know a hotel, we live inside its world. Staying on shared land with your
                team and community lets us discover the small details that go on to shape an
                irreplaceable hotel, and where the true guest experience begins.
              </p>
            </ProcessStage>

            <ProcessStage
              title="Identity & Experience Design"
              lines={3}
              geometry={{
                x: 214,
                y: 4942,
                body: { dx: 0, gap: 15, width: 500 },
                more: { dx: 2, gap: 24 },
              }}
            >
              <p>
                With the residency insights established and our discovery complete, we build the
                core brand identity, narrative, visual language, experience framework, and guest
                journey rituals.
              </p>
              <p>
                We bring together photographers, filmmakers, local artisans, and creative partners
                to shape a brand directly from its land.
              </p>
            </ProcessStage>

            <ProcessStage
              title="Digital Development"
              lines={3}
              geometry={{
                x: 1202,
                y: 4940,
                body: { dx: 0, gap: 16, width: 513 },
                more: { dx: 7, gap: 25 },
              }}
            >
              <p>
                We translate the physical atmosphere of the hotel into its flagship website and
                digital presence.
              </p>
              <p>
                Finally, we set up the PR guidelines, social media foundation, and launch strategy
                needed to introduce the hotel to the right guests and media around the world.
              </p>
            </ProcessStage>
          </div>
        </section>

        {/* ---- Our Work ---- */}
        <section className="px-6 py-16 md:px-12 md:py-24 xl:p-0">
          <h2
            className="font-cormorant text-taupe text-[2.75rem] leading-[1.05] font-normal tracking-[-0.06em] md:text-[3.5rem] xl:absolute xl:top-(--y) xl:left-(--x) xl:m-0 xl:w-(--w) xl:text-[length:calc(104*var(--u))] xl:leading-[calc(96*var(--u))]"
            style={at(209, 5495, 1088)}
          >
            Our Work
          </h2>
          <p
            className="font-cormorant text-taupe mt-4 text-[1.625rem] leading-[1.2] font-normal tracking-[-0.06em] md:text-[2rem] xl:absolute xl:top-(--y) xl:left-(--x) xl:m-0 xl:text-[length:calc(50*var(--u))] xl:leading-[calc(66*var(--u))] xl:whitespace-nowrap"
            style={at(220, 5602)}
          >
            These are all living archives of our life, in our brands.
          </p>
          {/* Each tile opens its project page from the middle spot; the smaller tiles
              come to the middle when clicked. The outer tiles overhang the frame in
              Figma; the exports are the visible parts. */}
          <div
            className="mt-12 xl:absolute xl:top-(--y) xl:left-(--x) xl:m-0 xl:w-(--w)"
            style={at(0, 5832, 1920)}
          >
            <WorkCarousel>
              {/* The Virsa, Zhiwaling and Lahé labels are baked into their exports. */}
              <WorkTile href="/work/virsa-baltistan" label="Virsa Baltistan">
                <OptimizedImage
                  src={`${IMG}/4.png`}
                  alt="A stone-paved veranda between two open wooden doors, with mountains beyond"
                  width={843}
                  height={1061}
                  sizes="(min-width: 640px) 44vw, 100vw"
                />
              </WorkTile>
              <WorkTile label="Zhiwaling Hotels, coming soon">
                <OptimizedImage
                  src={`${IMG}/zhiwaling-tile.jpg`}
                  alt="Zhiwaling Hotels, with a Michelin Guide 2026 badge. Coming soon."
                  width={843}
                  height={1057}
                  sizes="(min-width: 640px) 44vw, 100vw"
                  // Keeps the Michelin badge in view on the narrower side tile.
                  className="object-[8%_50%]"
                />
              </WorkTile>
              <WorkTile href="/work/lahe-life" label="Lahé Life">
                <OptimizedImage
                  src={`${IMG}/lahe-tile.jpg`}
                  alt="A cargo ship on grey water, seen through a dark window frame"
                  width={843}
                  height={1061}
                  sizes="(min-width: 640px) 44vw, 100vw"
                />
              </WorkTile>
              <WorkTile href="/work/haveli-dharampura" label="Haveli Dharampura">
                <OptimizedImage
                  src={`${IMG}/3.png`}
                  alt="Multi-storey courtyard with carved wooden arches and stained-glass doors"
                  width={494}
                  height={741}
                  sizes="(min-width: 640px) 44vw, 100vw"
                />
                {/* Figma (110, 6504) w219 on the tile; 50px type on a 494px tile = 10.12cqw. */}
                <span
                  aria-hidden
                  className="font-cormorant absolute top-[66.8%] left-[22.27%] w-[44.33%] text-center text-[10.12cqw] leading-[8.3cqw] font-normal tracking-[-0.06em] text-[#f8f7f2]"
                >
                  <span className="block">Haveli</span>
                  <span className="block">Dharampura</span>
                </span>
              </WorkTile>
            </WorkCarousel>
          </div>
          <p
            className="font-helvetica-ui text-sage mx-auto mt-16 max-w-2xl text-center text-[0.9375rem] leading-[1.6] tracking-[0.02em] opacity-85 xl:absolute xl:top-(--y) xl:left-(--x) xl:m-0 xl:mt-0 xl:w-(--w) xl:max-w-none xl:text-[length:calc(22*var(--u))] xl:leading-[calc(25*var(--u))]"
            style={at(479, 7125, 963)}
          >
            <Line>
              A key insight that drives our approach at AJC is the profound impact of human
              experience
            </Line>
            <Line>
              on brand interactions. We do not look to alter the soul of your hotel; we look to
              unearth it, to
            </Line>
            <Line>
              protect it from the frantic global noise, and to present it to the world as a living
              masterpiece.
            </Line>
          </p>
        </section>

        {/* ---- Write to Us ---- */}
        <section className="px-6 py-16 md:px-12 md:py-24 xl:p-0">
          <h2
            className="font-cormorant text-center text-[2.75rem] leading-[1.05] font-normal tracking-[-0.06em] text-[#7d7062] md:text-[3.5rem] xl:absolute xl:top-(--y) xl:left-(--x) xl:m-0 xl:w-(--w) xl:text-[length:calc(90.7*var(--u))] xl:leading-[calc(95*var(--u))]"
            style={at(416, 7379, 1088)}
          >
            Write to Us
          </h2>
          <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:items-center xl:mt-0 xl:block">
            <EnquiryForm />
            {/* Photo (Figma x 961, overhanging the frame; the export is the visible
                959px) with the cycling script and the brand marks laid over it. */}
            <div
              className="relative aspect-[959/903] w-full overflow-hidden xl:absolute xl:top-(--y) xl:left-(--x) xl:m-0 xl:w-(--w) [&>img]:h-full [&>img]:w-full [&>img]:object-cover"
              style={at(961, 7566, 959)}
            >
              <OptimizedImage
                src={`${IMG}/6.png`}
                alt="A cup of coffee on a saucer beside an open book"
                width={959}
                height={1378}
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
              {/* Script centred at Figma (1449, 8303); its 305px ink on the 228px
                  script canvas (224px ink) gives a 310px-wide canvas = 32.4%.
                  Positioned by a wrapper: ScriptCycle's root is `relative`, and
                  cn() joins classes without merging, so an `absolute` passed to
                  it can lose. */}
              <div className="absolute top-[42%] left-[50.83%] w-[32.37%] -translate-x-1/2 -translate-y-1/2">
                <ScriptCycle />
              </div>
              <div aria-hidden className="absolute inset-x-0 top-[88%] h-[2.3%] text-[#f8f7f2]">
                <ApekshaJainWordmark className="absolute left-[34.83%] h-full" />
                <AjcLogo className="absolute left-[61.73%] h-full" />
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

/*
  Figma: AJC Hospitality mobile frame (updated node 4495:675), 390 wide. Flow
  layout so the READ MORE stages and the What We Do tabs push the page down;
  1 design px = var(--u).
*/
function HospitalityMobile() {
  return (
    <main className="@container w-full bg-[#f8f7f2] pb-[calc(20*var(--u))] [--u:calc(100cqw/390)] md:hidden">
      <section className="relative w-full overflow-hidden bg-[#1c1c1c]" style={{ height: u(704) }}>
        <OptimizedImage
          src={`${IMG}/1.png`}
          alt="Hands holding a curved stick beside a brass bowl, next to a carved wooden post"
          width={1920}
          height={905}
          priority
          sizes="100vw"
          className="h-full w-full object-cover object-[47%_50%]"
        />
        <h1
          className="absolute m-0 text-[#f8f7f2]"
          style={{ left: u(90), top: u(484), width: u(217) }}
        >
          <span className="sr-only">AJC Hospitality</span>
          <AjcHospitalityLogo className="block w-full" />
        </h1>
        <p
          className="font-helvetica-ui absolute inset-x-0 text-center tracking-[0.04em] text-[#f8f7f2] uppercase"
          style={{ top: u(549), fontSize: u(11.5), lineHeight: u(17) }}
        >
          A consultancy &amp; advisory
          <br />
          for small luxury hotels
        </p>
        <p
          className="font-helvetica-ui absolute inset-x-0 flex items-center justify-center text-[#f8f7f2] uppercase"
          style={{ top: u(617), fontSize: u(11.5), lineHeight: u(15), gap: u(14) }}
        >
          <span>India</span>
          <span aria-hidden>I</span>
          <span>Asia</span>
          <span aria-hidden>I</span>
          <span>Europe</span>
        </p>
      </section>
      {/* Who We Are (updated mobile frame): copy, picture beside copy, copy. */}
      <h2
        className="font-cormorant text-taupe font-normal tracking-[-0.06em]"
        style={{ marginTop: u(62), marginLeft: u(50), fontSize: u(40), lineHeight: u(48) }}
      >
        Who We Are
      </h2>
      <div
        className="font-helvetica-ui text-sage tracking-[0.02em] opacity-85 [&_p+p]:mt-[calc(13*var(--u))]"
        style={{
          margin: `${u(39)} ${u(61)} ${u(46)} ${u(64)}`,
          fontSize: u(11),
          lineHeight: u(13),
        }}
      >
        <p>AJC has been our way of shaping hotels.</p>
        <p>
          We began in 2024 with a foundation in business and strategy, entering the world of
          hospitality through our first residency in Ladakh.
        </p>
        <p>
          Over one year in the Indian Himalayas, launching a hotel, our hotel, we saw firsthand what
          identity and cultural fabric can create: one of India’s finest boutique hotels.
        </p>
        <div className="flex items-start" style={{ gap: u(26), margin: `${u(26)} 0` }}>
          <div
            className="shrink-0 overflow-hidden"
            style={{ width: u(116), height: u(151), marginTop: u(2) }}
          >
            <OptimizedImage
              src={`${IMG}/process-2.jpg`}
              alt="Two monks beside a large ceremonial drum"
              width={1100}
              height={1142}
              sizes="33vw"
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <p>
              It taught us; what guests feel when they think of a hotel is just as vital as the
              hotel itself.
            </p>
            <p>“It is the human touch, the human story, that people truly travel for.”</p>
            <p>With that truth, we soon established AJC Hospitality.</p>
          </div>
        </div>
        <p>
          We believe small luxury hotels around the world deserve that crucial level of
          intentionality.
        </p>
        <p>
          When you invest deeply in your narrative rather than selling generic room nights, guests
          stop comparing on price and begin stepping into a rare cultural world from their very
          first interaction.
        </p>
        <p>If your hotel feels like anywhere else, guests will treat it like everywhere else.</p>
        <p>For this, we enter your journey.</p>
      </div>
      {/* What We Do */}
      <h2
        className="font-cormorant text-taupe font-normal tracking-[-0.06em]"
        style={{ marginLeft: u(50), fontSize: u(40), lineHeight: u(48) }}
      >
        What We Do
      </h2>
      <WhatWeDo mobile />
      {/* How We Do It */}
      <section
        className="relative w-full overflow-hidden"
        style={{ marginTop: u(75), height: u(370) }}
      >
        <OptimizedImage
          src={`${IMG}/2.png`}
          alt="A woman in profile reaching for cones of yarn on a shelf"
          width={1920}
          height={905}
          sizes="100vw"
          className="h-full w-full object-cover object-[20%_50%]"
        />
        <h2
          className="font-cormorant absolute inset-x-0 text-center font-normal tracking-[-0.08em] text-[#f8f7f2]"
          style={{ top: u(165), fontSize: u(40), lineHeight: u(44) }}
        >
          How We Do It
        </h2>
        <p
          className="font-helvetica-ui absolute inset-x-0 text-center tracking-[0.02em] text-[#f8f7f2] uppercase"
          style={{ top: u(211), fontSize: u(8), lineHeight: u(10) }}
        >
          New Launches <span style={{ padding: `0 ${u(4)}` }}>|</span> Hotel Re-brands
        </p>
      </section>
      {/* Our Process: swiped one step at a time */}
      <h2
        className="font-cormorant text-taupe font-normal tracking-[-0.06em]"
        style={{ marginTop: u(53), marginLeft: u(50), fontSize: u(40), lineHeight: u(48) }}
      >
        Our Process
      </h2>
      <p
        className="font-cormorant font-normal tracking-[-0.01em] text-[#7d7062]"
        style={{
          margin: `${u(7)} 0 ${u(25)} ${u(50)}`,
          fontSize: u(14.5),
          lineHeight: u(15),
        }}
      >
        We step into the critical window between construction
        <br />
        and operations - and sometimes years later.
      </p>
      <ProcessSlider>
        <ProcessSlide
          image={`${IMG}/process-1.jpg`}
          alt="Hands shaping the arms of a clay figure"
          title="De-briefing with Core Stories"
        >
          <p>
            Before any branding or experiential work begins, we uncover the foundational narrative
            of a hotel.
          </p>
          <p>
            Through our 4-stage <em>Steel Box</em> debriefing process, we understand the founder’s
            original vision, the architectural intent, and the deeper cultural roots of the region
            to create a singular, defensible story.
          </p>
        </ProcessSlide>
        <ProcessSlide
          image={`${IMG}/process-2.jpg`}
          alt="Two monks beside a large ceremonial drum"
          title="Living Residency & Audit"
        >
          <p>We do not believe in designing luxury from a distance.</p>
          <p>
            To truly know a hotel, we live inside its world. Staying on shared land with your team
            and community lets us discover the small details that go on to shape an irreplaceable
            hotel, and where the true guest experience begins.
          </p>
        </ProcessSlide>
        <ProcessSlide
          image={`${IMG}/process-3.jpg`}
          alt="A craftsman writing at a low wooden desk"
          title="Identity & Experience Design"
        >
          <p>
            With the residency insights established and our discovery complete, we build the core
            brand identity, narrative, visual language, experience framework, and guest journey
            rituals.
          </p>
          <p>
            We bring together photographers, filmmakers, local artisans, and creative partners to
            shape a brand directly from its land.
          </p>
        </ProcessSlide>
        <ProcessSlide
          image={`${IMG}/process-4.jpg`}
          alt="A pencil sketch of a mountain ridge with handwritten notes"
          title="Digital Development"
        >
          <p>
            We translate the physical atmosphere of the hotel into its flagship website and digital
            presence.
          </p>
          <p>
            Finally, we set up the PR guidelines, social media foundation, and launch strategy
            needed to introduce the hotel to the right guests and media around the world.
          </p>
        </ProcessSlide>
      </ProcessSlider>
      {/* Quote on the hills */}
      <section
        className="relative w-full overflow-hidden"
        style={{ marginTop: u(58), height: u(241) }}
      >
        <OptimizedImage
          src={`${IMG}/what-we-do-3.jpg`}
          alt="Layered hills fading into mist"
          width={620}
          height={1103}
          sizes="100vw"
          className="h-full w-full object-cover object-[50%_89%]"
        />
        <p
          className="font-cormorant absolute inset-x-0 text-center font-normal tracking-[-0.01em] text-[#f8f7f2]"
          style={{ top: u(93), fontSize: u(14.5), lineHeight: u(16) }}
        >
          Strategic Brand &amp; Storytelling is not just
          <br />
          a creative layer; it is the commercial engine
          <br />
          that defines the Average Daily Rate (ADR)
          <br />
          and long-term asset valuation of hotels.
        </p>
      </section>
      {/* Our Work */}
      <h2
        className="font-cormorant text-taupe font-normal tracking-[-0.06em]"
        style={{ marginTop: u(65), marginLeft: u(50), fontSize: u(40), lineHeight: u(48) }}
      >
        Our Work
      </h2>
      <p
        className="font-cormorant text-taupe font-normal tracking-[-0.01em]"
        style={{ marginTop: u(7), marginLeft: u(53), fontSize: u(14.5), lineHeight: u(15) }}
      >
        These are all living archives of our life, in our brands.
      </p>
      {/* The outer tiles overhang the frame, as in the design. */}
      <div style={{ marginTop: u(62) }}>
        <WorkCarousel mobile>
          <WorkTile href="/work/virsa-baltistan" label="Virsa Baltistan">
            <OptimizedImage
              src={`${IMG}/4.png`}
              alt="A stone-paved veranda between two open wooden doors, with mountains beyond"
              width={843}
              height={1061}
              sizes="50vw"
            />
          </WorkTile>
          <WorkTile label="Zhiwaling Hotels, coming soon">
            <OptimizedImage
              src={`${IMG}/zhiwaling-tile.jpg`}
              alt="Zhiwaling Hotels, with a Michelin Guide 2026 badge. Coming soon."
              width={843}
              height={1057}
              sizes="50vw"
              // Keeps the Michelin badge in view on the narrower side tile.
              className="object-[8%_50%]"
            />
          </WorkTile>
          <WorkTile href="/work/lahe-life" label="Lahé Life">
            <OptimizedImage
              src={`${IMG}/lahe-tile.jpg`}
              alt="A cargo ship on grey water, seen through a dark window frame"
              width={843}
              height={1061}
              sizes="30vw"
            />
          </WorkTile>
          <WorkTile href="/work/haveli-dharampura" label="Haveli Dharampura">
            <OptimizedImage
              src={`${IMG}/3.png`}
              alt="Multi-storey courtyard with carved wooden arches and stained-glass doors"
              width={494}
              height={741}
              sizes="50vw"
            />
            <span
              aria-hidden
              className="font-cormorant absolute top-[66.8%] left-1/2 -translate-x-1/2 text-center text-[10.12cqw] leading-[8.3cqw] font-normal tracking-[-0.06em] text-[#f8f7f2]"
            >
              <span className="block">Haveli</span>
              <span className="block">Dharampura</span>
            </span>
          </WorkTile>
        </WorkCarousel>
      </div>
      <p
        className="font-helvetica-ui text-sage mx-auto text-center tracking-[0.02em] opacity-85"
        style={{ marginTop: u(61), fontSize: u(11), lineHeight: u(13) }}
      >
        A key insight that drives our approach at AJC
        <br />
        is the profound impact of human experience
        <br />
        on brand interactions. We do not look to alter
        <br />
        the soul of your hotel; we look to unearth it, to
        <br />
        protect it from the frantic global noise, and to
        <br />
        present it to the world as a living masterpiece.
      </p>
      {/* Coffee picture, now ahead of the form */}
      <section
        className="relative w-full overflow-hidden text-[#f8f7f2]"
        style={{ marginTop: u(81), height: u(414) }}
      >
        <OptimizedImage
          src={`${IMG}/6.png`}
          alt="A cup of coffee on a saucer beside an open book"
          width={959}
          height={1378}
          sizes="100vw"
          className="h-full w-full object-cover object-[50%_100%]"
        />
        <p
          className="font-cormorant absolute inset-x-0 text-center font-normal"
          style={{ top: u(82), fontSize: u(15.5), lineHeight: u(15) }}
        >
          Our world is formed from
          <br />
          the worlds around us.
        </p>
        <ApekshaJainWordmark
          className="absolute"
          style={{ left: u(116), top: u(352), height: u(9) }}
        />
        <AjcLogo className="absolute" style={{ left: u(245), top: u(352), height: u(9) }} />
      </section>
      {/* Write to Us */}
      <h2
        className="font-cormorant text-center font-normal tracking-[-0.06em] text-[#7d7062]"
        style={{ marginTop: u(91), fontSize: u(40), lineHeight: u(48) }}
      >
        Write to Us
      </h2>
      <div style={{ marginTop: u(26) }}>
        <EnquiryForm mobile />
      </div>
    </main>
  );
}
