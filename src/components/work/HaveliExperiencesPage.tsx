import type { CSSProperties } from "react";
import Link from "next/link";
import { PhoneCover } from "@/components/work/PhoneCover";
import {
  Copy,
  ExperienceSection,
  Heading,
  Pic,
  PressLogo,
  Row,
  TeamRow,
} from "@/components/work/ExperienceCanvas";
import { VirsaExpandableIntro } from "@/components/work/VirsaExpandableIntro";
import { VirsaSlideCarousel } from "@/components/work/VirsaSlideCarousel";
import { assetPath, at, u } from "@/lib/utils";

/*
  Haveli Experiences: project page at /work/haveli-experiences (AJC-22), from
  the Figma frame "Haveli Dharampura" (node 2823:2169, 1920px wide), the
  experiences programme at Haveli Dharampura. Same layout as Virsa Experiences
  (see ExperienceCanvas): a scaled canvas from xl up, normal flow below it
  (the design has no mobile frame).

  Layout: the two "Read more" intros expand in normal flow and push the content
  below them down, so the canvas is split at them:
    A. Hero, title and intro            Figma y 0–1965     (flow)
    B. Second photo                     Figma y 1965–3280  (absolute)
    C. Curating the Experiences intro   Figma y 3280–3900  (flow)
    D. The six experiences … Next       Figma y 3900–END   (absolute, rebased by d())

  Photos are the frame's crops, exported into experiences/. The film slider
  steps through the two experience films and the Haveli archive film.
*/

const IMG = assetPath("/images/projects/haveli-experiences/experiences");

const D_TOP = 3900;
/** Bottom of the frame's content: the Next Project label (y 20908) plus breathing room. */
const END = 21070;
const d = (y: number) => y - D_TOP;

export function HaveliExperiencesPage() {
  return (
    <div className="@container relative mx-auto w-full max-w-[1920px] overflow-hidden bg-[#fdfbf4] [--u:calc(100cqw/1920)]">
      {/* ============ A. HERO + INTRO (Figma y 0–1965) ============ */}
      <section className="relative flex flex-col gap-8 max-md:gap-0 xl:block xl:min-h-[calc(1965*var(--u))] xl:gap-0">
        <PhoneCover
          src={`${IMG}/0d3a8946-2-1.jpg`}
          alt="A Kathak dancer in white, seen through the carved balustrade of the haveli"
          width={1939}
          height={1086}
          place="AJC in Old Delhi / दिल्ली"
          year="2025 / २०२५"
          imgClassName="object-[50%_50%]"
          className="xl:hidden"
        />
        <div className="hidden xl:contents">
          <Pic
            src={`${IMG}/0d3a8946-2-1.jpg`}
            alt="A Kathak dancer in white, seen through the carved balustrade of the haveli"
            x={-15}
            top={0}
            w={1939}
            h={1086}
            mobileAspect="9 / 16"
            m="390 / 700"
            priority
          />
          <p
            className="font-helvetica absolute bottom-10 left-0 w-full text-center text-sm font-bold tracking-[0.04em] text-white uppercase opacity-80 max-md:bottom-[64px] max-md:text-[15px] xl:top-(--y) xl:bottom-auto xl:left-(--x) xl:w-(--w) xl:text-left xl:text-[length:calc(28*var(--u))] xl:tracking-[calc(0.56*var(--u))]"
            style={at(103, 520, 348)}
          >
            2025 / २०२५
          </p>
          <p
            className="font-helvetica absolute top-1/2 left-0 w-full -translate-y-1/2 text-center text-sm font-bold tracking-[0.04em] text-white uppercase opacity-80 max-md:text-[15px] xl:top-(--y) xl:right-auto xl:bottom-auto xl:left-(--x) xl:w-(--w) xl:translate-y-0 xl:text-right xl:text-[length:calc(28*var(--u))] xl:tracking-[calc(0.56*var(--u))]"
            style={at(1429, 520, 388)}
          >
            AJC in Old Delhi / दिल्ली
          </p>
        </div>

        <div className="px-6 max-md:px-0 max-md:pt-[62px] xl:contents">
          <Heading
            level={1}
            x={113}
            y={1217}
            w={868}
            mobile="text-4xl leading-none"
            className="max-md:leading-[46px]!"
          >
            Experiences at
            <br />
            Haveli Dharampura
          </Heading>
          <ul
            className="font-helvetica-regular mt-6 text-xs leading-[1.5] tracking-[0.02em] text-[#7d7062] uppercase opacity-80 max-md:mt-[47px] max-md:ml-[59px] max-md:leading-[19px] max-md:opacity-60 xl:absolute xl:top-(--y) xl:left-(--x) xl:mt-0 xl:w-(--w) xl:text-[length:calc(28*var(--u))] xl:leading-[calc(32*var(--u))] xl:tracking-[calc(0.56*var(--u))]"
            style={at(109, 1435, 523)}
          >
            <li>Digital Strategy</li>
            <li>Narrative</li>
            <li>Creative Direction</li>
            <li>Photography and Film</li>
            <li>Business Consulting</li>
          </ul>
        </div>

        <div className="max-md:mt-[70px] max-md:pr-[54px] max-md:pl-[81px] xl:contents max-md:[&>div]:px-0 max-md:[&>div>button]:mt-[19px] max-md:[&>div>button]:text-[11px] max-md:[&>div>div]:text-[11px] max-md:[&>div>div]:leading-[1.18] max-md:[&>div>div.overflow-hidden]:max-h-[17.7em]!">
          <VirsaExpandableIntro
            responsive
            x={981}
            y={1435}
            width={677}
            full={
              <div className="flex flex-col gap-4 max-md:gap-[13px] xl:gap-[calc(20*var(--u))]">
                <p>
                  When you walk through the labyrinthine lanes of Chandni Chowk, you stand witness
                  to ancient frescoes, hand-painted doors, and a plethora of heritage disguised in
                  chaos. Where one corner holds a historic brass market and another a legendary
                  street-food stall, you find yourself immersed in a world far older than yourself.
                  Here, everything is a dedicated craft; from specialized paper suppliers to
                  traditional ear-cleaners, there is nothing you cannot find.
                </p>
                <p>
                  This was our introduction to the soul of Delhi, a place where no two minutes are
                  ever the same, and within these storied lanes, I discovered Haveli Dharampura.
                </p>
                <p>
                  A 200-year-old Mughal Haveli meticulously restored into a UNESCO-awarded boutique
                  hotel, the sheer entry into the space is a journey between eras. Suddenly, you see
                  the glorious architectural and cultural past we left behind. Culturally and
                  structurally, the Haveli was everything I admired.. a landmark where one could
                  live in the past for a few hours before returning to the modern Delhi we now know.
                </p>
                <p>
                  This creative-archival romance naturally led to our association with Haveli
                  Dharampura: a partnership dedicated to translating its rich history into a
                  profound digital narrative.
                </p>
              </div>
            }
            toggle={{ x: 0, y: 272 }}
            gapBelow={235}
          />
        </div>
      </section>

      {/* ============ B. SECOND PHOTO (Figma y 1965–3280) ============ */}
      <div className="relative mt-8 max-md:mt-[70px] xl:mt-0 xl:h-[calc(1315*var(--u))]">
        <Pic
          src={`${IMG}/0d3a8946-2-2.jpg`}
          alt="Guests on the haveli rooftop watching kites over Old Delhi"
          x={-15}
          top={0}
          w={1939}
          h={1080}
          mobileAspect="3 / 5"
          m="390 / 654"
        />
      </div>

      {/* ============ C. CURATING THE EXPERIENCES (Figma y 3280–3900) ============ */}
      <section className="relative flex flex-col gap-6 py-10 max-md:gap-0 max-md:pt-[74px] max-md:pb-[83px] xl:block xl:min-h-[calc(620*var(--u))] xl:py-0">
        <p
          className="font-helvetica px-6 text-sm font-bold tracking-[0.04em] text-[#9b9484] uppercase max-md:mt-[35px] max-md:px-0 max-md:pl-[81px] max-md:text-[10px] xl:absolute xl:top-(--y) xl:left-(--x) xl:w-(--w) xl:p-0 xl:text-[length:calc(20*var(--u))] xl:leading-[calc(23*var(--u))] xl:tracking-[calc(0.4*var(--u))]"
          style={at(183, 0, 677)}
        >
          Curating the Experiences
        </p>
        <div className="max-md:mt-[7px] max-md:pr-[54px] max-md:pl-[81px] xl:contents max-md:[&>div]:px-0 max-md:[&>div>button]:mt-[19px] max-md:[&>div>button]:text-[11px] max-md:[&>div>div]:text-[11px] max-md:[&>div>div]:leading-[1.18] max-md:[&>div>div.overflow-hidden]:max-h-[17.7em]!">
          <VirsaExpandableIntro
            responsive
            x={187}
            y={54}
            width={677}
            full={
              <div className="flex flex-col gap-4 max-md:gap-[13px] xl:gap-[calc(20*var(--u))]">
                <p>
                  Moving beyond purely aesthetic content, AJC stepped in to architect a robust
                  commercial strategy. Our objective was to shift public perception from viewing the
                  Haveli merely as a landmark/restaurant, to experiencing it as a living, breathing
                  luxury lifestyle destination.
                </p>
                <p>
                  For Targeted Growth, we restructured the brand&rsquo;s positioning across digital
                  platforms, aggressively narrating Haveli&rsquo;s curated experiences and unique
                  Food &amp; Beverage (F&amp;B) portfolio to both a discerning domestic audience and
                  high-net-worth global travelers.
                </p>
                <p>
                  Now, a year into our association, Haveli Dharampura remains a masterclass in how
                  AJC bridges the gap between historical preservation and modern brand resonance
                  &ndash; bringing the untamed charm of Old Delhi to a global audience that values
                  depth.
                </p>
              </div>
            }
            toggle={{ x: 0, y: 226 }}
            gapBelow={317}
          />
        </div>
        <nav
          aria-label="The experiences"
          className="font-helvetica-regular -order-1 px-6 text-xs leading-[1.9] tracking-[0.02em] text-[#7d7062] uppercase max-md:px-0 max-md:pl-[59px] max-md:leading-[19px] max-md:opacity-80 xl:absolute xl:top-(--y) xl:left-(--x) xl:order-none xl:w-(--w) xl:p-0 xl:text-[length:calc(28*var(--u))] xl:leading-[calc(32*var(--u))] xl:tracking-[calc(0.56*var(--u))] xl:opacity-80"
          style={at(1094, 72, 673)}
        >
          <a href="#old-delhi-sundowner" className="block transition-opacity hover:opacity-70">
            The Old Delhi Sundowner
          </a>
          <a href="#dharampura-dinner" className="block transition-opacity hover:opacity-70">
            The Dharampura Dinner
          </a>
          <a href="#ghazals" className="block transition-opacity hover:opacity-70">
            Ghazals in a 200-Year-Old Haveli
          </a>
          <a href="#tea-making" className="block transition-opacity hover:opacity-70">
            Tea Making in India
          </a>
          <a href="#purani-dilli-lunch" className="block transition-opacity hover:opacity-70">
            The Purani Dilli Lunch
          </a>
          <a href="#old-delhi-breakfast-club" className="block transition-opacity hover:opacity-70">
            The Old Delhi Breakfast Club
          </a>
        </nav>
      </section>

      {/* ============ D. THE EXPERIENCES … NEXT PROJECT (Figma y 3900 onward) ============ */}
      <div
        className="relative flex flex-col gap-16 px-6 pt-6 pb-16 max-md:gap-0 max-md:px-0 max-md:pt-0 max-md:pb-[83px] xl:block xl:h-(--end) xl:gap-0 xl:p-0"
        style={{ "--end": u(END - D_TOP) } as CSSProperties}
      >
        {/* ---- The Old Delhi Sundowner ---- */}
        <ExperienceSection>
          <Heading
            id="old-delhi-sundowner"
            size={80}
            mobile="text-3xl leading-[1.05]"
            x={267}
            y={d(4107)}
            w={827}
          >
            The Old Delhi Sundowner-
            <br />
            <span className="opacity-73">Kite Flying &amp; High Tea</span>
          </Heading>
          <Copy x={267} y={d(4525)} w={501}>
            To celebrate the age-old, poetic sport of Patangbaazi (kite flying) beneath a sky filled
            with guest-named kites, this rooftop experience transforms the Old Delhi skyline. Paired
            with a deeply refined High Tea service, the Sundowner stands as Haveli
            Dharampura&rsquo;s definitive flagship offering.
          </Copy>
          <Pic
            lead
            src={`${IMG}/dsc08474-3.jpg`}
            m="163 / 275"
            alt="A kite and a wooden spool of thread on the haveli rooftop"
            x={1187}
            top={d(3945)}
            w={458}
            h={712}
          />
          <Row cols={[896, 458]} className="max-md:mt-[37px] max-md:px-[16px]">
            <Pic
              src={`${IMG}/dsc00715-1.jpg`}
              m="256 / 205"
              alt="Guests flying kites on the rooftop, with Jama Masjid behind them"
              x={267}
              top={d(4713)}
              w={896}
              h={716}
            />
            <Pic
              src={`${IMG}/dsc08474-2.jpg`}
              m="131 / 205"
              alt="Guests watching the kites from the rooftop terrace"
              x={1187}
              top={d(4713)}
              w={458}
              h={716}
            />
          </Row>
        </ExperienceSection>

        {/* ---- The Dharampura Dinner ---- */}
        <ExperienceSection className="max-md:mt-[67px]">
          <Heading
            id="dharampura-dinner"
            size={80}
            mobile="text-3xl leading-[1.05]"
            x={267}
            y={d(5550)}
            w={827}
            className="max-md:max-w-none"
          >
            The Dharampura <br className="xl:hidden" />
            Dinner
          </Heading>
          <Copy x={267} y={d(6193)} w={480}>
            A rare evening of fine-dining and culture hosted within the 200-year-old UNESCO-awarded
            Haveli Dharampura in Old Delhi. The evening begins in the 19th-century courtyard, where
            a live Kathak performance transports all, followed by a five-course tasting menu dinner.
          </Copy>
          <Pic
            lead
            src={`${IMG}/dsc08474-4.jpg`}
            m="164 / 251"
            alt="A dinner table laid with flowers and candles on the terrace at dusk"
            x={1187}
            top={d(5613)}
            w={458}
            h={712}
          />
          <Row cols={[896, 458]} className="max-md:mt-[51px]">
            <Pic
              src={`${IMG}/dsc00715-2.jpg`}
              m="256 / 205"
              alt="The candlelit dining terrace under carved wooden arches"
              x={267}
              top={d(6381)}
              w={896}
              h={716}
            />
            <Pic
              src={`${IMG}/dsc08474-5.jpg`}
              m="131 / 205"
              alt="Guests at dinner beneath the arches"
              x={1187}
              top={d(6381)}
              w={458}
              h={716}
            />
          </Row>
          <Row cols={[1, 1]}>
            <Pic
              src={`${IMG}/dsc08474-11.jpg`}
              m="194 / 274"
              alt="A place setting with flowers and candles"
              x={266}
              top={d(7115)}
              w={678}
              h={955}
            />
            <Pic
              src={`${IMG}/dsc08474-12.jpg`}
              m="193 / 274"
              alt="Kathak dancers on the courtyard balcony above the dinner table"
              x={967}
              top={d(7115)}
              w={678}
              h={955}
            />
          </Row>
        </ExperienceSection>

        {/* ---- Ghazals in a 200-Year-Old Haveli ---- */}
        <ExperienceSection className="max-md:mt-[75px]">
          <Heading
            id="ghazals"
            size={80}
            mobile="text-3xl leading-[1.05]"
            x={267}
            y={d(8186)}
            w={827}
          >
            Ghazals In a
            <br />
            200 - Year Old Haveli
          </Heading>
          <Copy x={267} y={d(8834)} w={501}>
            Where history is hosted at Haveli Dharampura, Sufi Ghazals and the grace of past&rsquo;s
            greatest poetry echoes through the arches of the 200-year-old Mughal courtyard, paired
            with a culinary odyssey of their five-course Tasting Menu.
          </Copy>
          <Pic
            lead
            src={`${IMG}/dsc08474-13.jpg`}
            m="164 / 251"
            alt="Hands playing the tabla"
            x={1187}
            top={d(8249)}
            w={458}
            h={722}
          />
          <Row cols={[896, 458]} className="max-md:mt-[51px]">
            <Pic
              src={`${IMG}/dsc00715-3.jpg`}
              m="256 / 205"
              alt="A musician seated in the courtyard before painted doorways"
              x={267}
              top={d(9022)}
              w={896}
              h={716}
            />
            <Pic
              src={`${IMG}/dsc08474-14.jpg`}
              m="131 / 205"
              alt="A singer performing in the courtyard"
              x={1187}
              top={d(9022)}
              w={458}
              h={716}
            />
          </Row>
          <Row cols={[1, 1]}>
            <Pic
              src={`${IMG}/dsc08474-15.jpg`}
              m="194 / 274"
              alt="Hands on a harmonium"
              x={266}
              top={d(9756)}
              w={678}
              h={955}
            />
            <Pic
              src={`${IMG}/dsc08474-16.jpg`}
              m="193 / 274"
              alt="Ghazal musicians performing beneath the arches"
              x={967}
              top={d(9756)}
              w={678}
              h={955}
            />
          </Row>
        </ExperienceSection>

        {/* ---- Tea Making in India ---- */}
        <ExperienceSection className="max-md:mt-[77px]">
          <Heading
            id="tea-making"
            size={80}
            mobile="text-3xl leading-[1.05]"
            x={267}
            y={d(10833)}
            w={827}
          >
            Tea Making <br className="xl:hidden" />
            in India
          </Heading>
          <Copy x={267} y={d(11515)} w={501}>
            For the global traveler, India begins with chai. On a slow afternoon, we invite guests
            beneath kite-filled skies to sit with our chefs and decode the recipe of the
            country&rsquo;s true fuel: Masala Chai.
          </Copy>
          <Pic
            lead
            src={`${IMG}/dsc08474-17.jpg`}
            m="164 / 251"
            alt="Masala chai being prepared"
            x={1187}
            top={d(10890)}
            w={458}
            h={722}
          />
          <Row cols={[896, 458]} className="max-md:mt-[51px]">
            <Pic
              src={`${IMG}/dsc00715-4.jpg`}
              m="256 / 205"
              alt="Guests and chefs making chai on the rooftop"
              x={267}
              top={d(11663)}
              w={896}
              h={716}
            />
            <Pic
              src={`${IMG}/dsc08474-18.jpg`}
              m="131 / 205"
              alt="Spices for masala chai"
              x={1187}
              top={d(11663)}
              w={458}
              h={716}
            />
          </Row>
          <Row cols={[1, 1]}>
            <Pic
              src={`${IMG}/dsc08474-19.jpg`}
              m="194 / 274"
              alt="Chai poured into a cup"
              x={266}
              top={d(12397)}
              w={678}
              h={955}
            />
            <Pic
              src={`${IMG}/dsc08474-20.jpg`}
              m="193 / 274"
              alt="Tea served beneath the kites"
              x={967}
              top={d(12397)}
              w={678}
              h={955}
            />
          </Row>
        </ExperienceSection>

        {/* ---- The Purani Dilli Lunch ---- */}
        <ExperienceSection className="max-md:mt-[68px]">
          <Heading
            id="purani-dilli-lunch"
            size={80}
            mobile="text-3xl leading-[1.05]"
            x={267}
            y={d(13536)}
            w={827}
            className="max-md:max-w-none"
          >
            The Purani <br className="xl:hidden" />
            Dilli <br className="max-xl:hidden" />
            Lunch
          </Heading>
          <Copy x={267} y={d(14176)} w={501}>
            From the spice-laden lanes of Khari Baoli to the royal kitchens of Awadh, experience Old
            Delhi&rsquo;s legendary Chaats, Kebabs &amp; Biryanis with a specially curated 5-course
            menu, paired with music from artists who have evolved to remain classical.
          </Copy>
          <Pic
            lead
            src={`${IMG}/dsc08474-21.jpg`}
            m="158 / 250"
            alt="A dish from the Purani Dilli lunch"
            x={1187}
            top={d(13596)}
            w={458}
            h={712}
          />
          <Row cols={[897, 458]} className="max-md:mt-[33px]">
            <Pic
              src={`${IMG}/kachori-1.jpg`}
              m="256 / 205"
              alt="Kachori served at the Purani Dilli lunch"
              x={267}
              top={d(14364)}
              w={897}
              h={716}
            />
            <Pic
              src={`${IMG}/dsc08474-22.jpg`}
              m="131 / 205"
              alt="A chaat from the five-course menu"
              x={1187}
              top={d(14364)}
              w={458}
              h={716}
            />
          </Row>
          <Row cols={[1, 1]}>
            <Pic
              src={`${IMG}/dsc08474-23.jpg`}
              m="194 / 274"
              alt="Kebabs and biryani on the lunch table"
              x={266}
              top={d(15098)}
              w={678}
              h={955}
            />
            <Pic
              src={`${IMG}/dsc08474-24.jpg`}
              m="193 / 274"
              alt="Musicians playing at the Purani Dilli lunch"
              x={967}
              top={d(15098)}
              w={678}
              h={955}
            />
          </Row>
        </ExperienceSection>

        {/* ---- The Old Delhi Breakfast Club ---- */}
        <ExperienceSection className="max-md:mt-[80px]">
          <Heading
            id="old-delhi-breakfast-club"
            size={80}
            mobile="text-3xl leading-[1.05]"
            x={267}
            y={d(16207)}
            w={827}
          >
            The Old Delhi
            <br />
            Breakfast Club
          </Heading>
          <Copy x={267} y={d(16877)} w={501}>
            A rare summer morning that brings the soul of Old Delhi&rsquo;s food-walk inside the
            cool, stone walls of our Haveli. Think crisp Bedmi Pooris, steaming Tikkis, and fresh
            artisanal bakes served in the Old Delhi you love, reimagined.
          </Copy>
          <Pic
            lead
            src={`${IMG}/dsc08474-25.jpg`}
            m="157 / 242"
            alt="A breakfast plate at the Old Delhi Breakfast Club"
            x={1187}
            top={d(16292)}
            w={469}
            h={722}
          />
          <Row cols={[896, 470]} className="max-md:mt-[38px]">
            <Pic
              src={`${IMG}/breakfast-2-1.jpg`}
              m="256 / 205"
              alt="The breakfast table inside the haveli"
              x={267}
              top={d(17065)}
              w={896}
              h={716}
            />
            <Pic
              src={`${IMG}/dsc05881-1.jpg`}
              m="131 / 205"
              alt="Bedmi pooris and tikkis"
              x={1187}
              top={d(17065)}
              w={470}
              h={716}
            />
          </Row>
          <Row cols={[1, 1]}>
            <Pic
              src={`${IMG}/dsc00715-17.jpg`}
              m="194 / 274"
              alt="Breakfast dishes on a white tablecloth beside a cane chair"
              x={266}
              top={d(17799)}
              w={678}
              h={955}
            />
            <Pic
              src={`${IMG}/dsc05855-edit-1.jpg`}
              m="193 / 274"
              alt="An overhead view of the breakfast spread"
              x={967}
              top={d(17799)}
              w={679}
              h={955}
            />
          </Row>
        </ExperienceSection>

        {/* ---- Films (Figma 2823:2257), stepped with the frame's slider arrows ---- */}
        <div className="relative max-md:mt-[60px] max-md:px-[103px] xl:contents">
          <VirsaSlideCarousel
            responsive
            label="Films of the haveli"
            box={{ x: 681, y: d(18888), w: 557, h: 995 }}
            arrows={{ y: d(19354), left: 267, right: 1604 }}
            slides={[
              {
                src: `${IMG}/film-9-1.jpg`,
                alt: "the haveli rooftop kite-flying film",
                video: assetPath("/videos/haveli-experiences/9-1-Video.mp4"),
              },
              {
                src: `${IMG}/film-9-2.jpg`,
                alt: "the Dharampura dining film",
                video: assetPath("/videos/haveli-experiences/9-2-Video.mp4"),
              },
              {
                src: `${IMG}/film-9-3.jpg`,
                alt: "the courtyard table film",
                video: assetPath("/videos/haveli-experiences/9-3-Video.mp4"),
              },
              {
                src: `${IMG}/film-9-4.jpg`,
                alt: "the dance and dinner film",
                video: assetPath("/videos/haveli-experiences/9-4-Video.mp4"),
              },
            ]}
          />
        </div>

        {/* ---- Listed On ---- (logos at 70% of the frame, final review) */}
        <section className="flex flex-col gap-8 max-md:mt-[54px] max-md:gap-0 xl:contents">
          <Heading x={112} y={d(20017)} w={612} mobile="text-3xl leading-none">
            Listed On
          </Heading>
          <div className="flex flex-wrap items-center justify-start gap-x-6 gap-y-5 max-md:mt-[27px] max-md:ml-[49px] max-md:gap-x-5 xl:contents">
            <PressLogo
              src={`${IMG}/image-53.png`}
              alt="Book a table at Haveli Dharampura on District by Zomato"
              href="https://www.district.in/dining/ncr/haveli-dharampura-chandni-chowk-new-delhi"
              x={118}
              y={d(20249)}
              w={154}
              h={62}
            />
            <PressLogo
              src={`${IMG}/image-38.png`}
              alt="Haveli Dharampura on Airbnb"
              href="https://www.airbnb.co.in/users/profile/1473020612257271223?previous_page_name=PdpHomeMarketplace"
              x={413}
              y={d(20252)}
              w={176}
              h={55}
            />
            <PressLogo
              src={`${IMG}/image-39.png`}
              alt="Dineout"
              x={730}
              y={d(20253)}
              w={180}
              h={53}
            />
            <PressLogo
              src={`${IMG}/image-40.png`}
              alt="BookMyShow"
              x={1051}
              y={d(20239)}
              w={214}
              h={81}
            />
          </div>
        </section>

        {/* ---- Team ---- */}
        <section className="flex flex-col gap-4 max-md:mt-[48px] max-md:gap-0 xl:contents">
          <Heading
            x={112}
            y={d(20541)}
            w={612}
            mobile="text-3xl leading-none"
            className="max-md:mb-0!"
          >
            Team
          </Heading>
          <dl className="font-helvetica-regular grid grid-cols-[auto_1fr] gap-x-8 gap-y-4 text-xs tracking-[0.02em] text-[#9b9484] uppercase max-md:mt-[28px] max-md:ml-[62px] max-md:grid-cols-[139px_1fr] max-md:gap-x-0 max-md:gap-y-[22px] max-md:leading-[14px] xl:hidden">
            <dt className="font-helvetica font-bold">Videography</dt>
            <dd>
              Pulkit Khandelwal
              <br />
              Sarthak Panwar
            </dd>
            <dt className="font-helvetica font-bold">Photography</dt>
            <dd>
              Nishant
              <br />
              Idris M
            </dd>
            <dt className="font-helvetica font-bold">Brand Research</dt>
            <dd>Vedanti Anvahne</dd>
            <dt className="font-helvetica font-bold">Styling</dt>
            <dd>Saksham Khanna</dd>
          </dl>
          <div className="hidden xl:contents">
            <TeamRow role="Videography" name="Pulkit Khandelwal" x={551} nameX={729} y={d(20556)} />
            <TeamRow role="Videography" name="Sarthak Panwar" x={551} nameX={729} y={d(20592)} />
            <TeamRow role="Photography" name="Nishant" x={998} nameX={1176} y={d(20556)} />
            <TeamRow role="Photography" name="Idris M" x={998} nameX={1176} y={d(20592)} />
            <TeamRow
              role="Brand Research"
              name="Vedanti Anvahne"
              x={1304}
              nameX={1520}
              y={d(20556)}
            />
            <TeamRow role="Styling" name="Saksham Khanna" x={1307} nameX={1520} y={d(20585)} />
          </div>
        </section>

        {/* ---- Next project ---- */}
        <div className="mt-6 flex flex-col items-center text-center max-md:mt-[73px] xl:contents">
          <div
            aria-hidden
            className="font-cormorant text-5xl leading-none font-bold text-[#7d7062] max-md:text-[40px] max-md:font-normal xl:absolute xl:top-(--y) xl:left-(--x) xl:w-(--w) xl:text-[length:calc(80*var(--u))]"
            style={at(905, d(20724), 110)}
          >
            &gt;
          </div>
          <Link
            href="/work/neemrana-hotels"
            className="font-cormorant block text-5xl leading-none tracking-[-0.06em] text-[#7d7062] max-md:mt-[8px] max-md:text-[40px] xl:absolute xl:top-(--y) xl:left-(--x) xl:w-(--w) xl:text-[length:calc(80*var(--u))] xl:leading-[calc(76*var(--u))] xl:tracking-[calc(-4.8*var(--u))]"
            style={at(654, d(20812), 612)}
          >
            Next Project
          </Link>
          <p
            className="font-helvetica-regular mt-3 text-sm tracking-[0.02em] whitespace-nowrap text-[#9b9484] uppercase max-md:mt-[14px] max-md:text-[11px] xl:absolute xl:top-(--y) xl:left-(--x) xl:mt-0 xl:w-(--w) xl:text-[length:calc(20*var(--u))] xl:leading-[calc(23*var(--u))] xl:tracking-[calc(0.4*var(--u))]"
            style={at(858, d(20908), 205)}
          >
            Neemrana Hotels
          </p>
        </div>
      </div>
    </div>
  );
}
