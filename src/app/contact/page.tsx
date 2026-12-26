import type { Metadata } from "next";
import Image from "next/image";
import { AjcLogo, ApekshaJainWordmark, ScriptCycle } from "@/components/brand";
import { ContactForm } from "@/components/contact/ContactForm";
import { fig, u } from "@/lib/utils";
import { siteConfig } from "@/config/site";
// Static imports: Next fingerprints the files and applies the basePath itself.
import rockingChair from "../../../public/images/contact/rocking-chair.svg";
import sittingRoom from "../../../public/images/contact/sitting-room.jpg";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "You're in our sitting room now. This is where we begin conversations: write to AJC Creative Consultancy, New Delhi.",
};

/*
  Figma: CONTACT US (updated node 4371:645), 1920 x 2391.
  Sizes use fig(px): exact at 1920px wide, scaled down below it.
    - background #f8f7f2; headings Cormorant #7d7062; body Helvetica
    - rocking chair 364 x 416 at y220, rocks continuously (comment: "Rocking
      chair will be in motion")
    - lower band: form column (981) | photo (939 x 1080) with the script and
      the Apeksha Jain / AJC marks over it
*/
export default function ContactPage() {
  return (
    <div className="relative min-h-screen bg-[#f8f7f2]">
      <ContactMobile />
      <main className="hidden md:block">
        {/* Intro: chair, headline, eyebrow */}
        <section
          className="flex flex-col items-center px-6 text-center"
          style={{ paddingTop: fig(220, "7rem") }}
        >
          <Image
            src={rockingChair}
            alt=""
            aria-hidden
            priority
            className="ajc-rock h-auto"
            // 416px tall in Figma; the exported SVG is 225x261, so 359 wide.
            style={{ width: fig(359, "10rem") }}
          />
          <h1
            className="font-cormorant text-taupe"
            style={{
              marginTop: fig(66, "1.5rem"),
              fontSize: fig(97, "2.6rem"),
              lineHeight: 0.784,
              letterSpacing: "-0.06em",
              paddingBlock: "0.12em",
            }}
          >
            You’re in our
            <br />
            sitting room now.
          </h1>
          <p
            className="font-helvetica-regular text-[#a2988e] uppercase"
            style={{
              marginTop: fig(66, "1.5rem"),
              fontSize: fig(20, "0.8rem"),
              letterSpacing: "0.02em",
            }}
          >
            This is where we begin conversations
          </p>
        </section>

        {/* Lower band: form | photo */}
        <section
          className="grid grid-cols-1 md:grid-cols-[981fr_939fr]"
          style={{ marginTop: fig(338, "5rem") }}
        >
          <div className="flex flex-col items-center px-6 pb-16 text-center md:pb-0">
            <h2
              className="font-cormorant text-taupe"
              style={{
                marginTop: fig(168, "2rem"),
                fontSize: fig(80, "2.25rem"),
                lineHeight: 0.7,
                letterSpacing: "-0.06em",
              }}
            >
              Say Hello!
            </h2>

            <ContactForm />

            <div
              className="font-helvetica-regular text-[#9b9484] uppercase"
              style={{ fontSize: fig(23, "0.95rem"), letterSpacing: "0.02em" }}
            >
              <p style={{ marginTop: fig(93, "2.5rem"), lineHeight: fig(29, "1.4rem") }}>
                Or write to us on
                <br />
                <a
                  href={`mailto:${siteConfig.contactEmail}`}
                  className="hover:text-taupe-dark text-[#836b43] normal-case transition-colors"
                >
                  {siteConfig.contactEmail}
                </a>
              </p>
              <p
                style={{
                  marginTop: fig(95, "2.5rem"),
                  marginBottom: fig(93, "2rem"),
                  lineHeight: fig(34, "1.5rem"),
                }}
              >
                {siteConfig.location}
              </p>
            </div>
          </div>

          {/* Photo with the cycling script and brand marks laid over it */}
          <div className="relative aspect-[939/1080] w-full overflow-hidden">
            <Image
              src={sittingRoom}
              alt="A pine tree on a hillside above misty mountain ridges, in sepia."
              fill
              sizes="(min-width: 768px) 49vw, 100vw"
              className="object-cover"
            />
            <ScriptCycle
              // Centred where Figma puts the script (1466, 1625 on the 939x1080
              // photo); 228px canvas scaled 1.357x to match its 304px width.
              className="absolute top-[50.56%] left-[51.65%] w-[32.9%] -translate-x-1/2 -translate-y-1/2"
            />
            <div aria-hidden className="absolute inset-x-0 top-[88.98%] h-[1.574%] text-[#f8f7f2]">
              <ApekshaJainWordmark className="absolute left-[35.46%] h-full" />
              <AjcLogo className="absolute left-[62.94%] h-full" />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

/*
  Figma: CONTACT US mobile frame (updated node 4380:1353), 390 wide. Flow layout,
  1 design px = var(--u). The first screen holds the chair, the headline and the
  "conversations" line whatever the phone's height (final review); the photo
  (390 x 315, marks only) sits between it and the form.
*/
function ContactMobile() {
  return (
    <main className="@container text-center [--u:calc(100cqw/390)] md:hidden">
      <div className="flex h-[min(calc(885*var(--u)),100svh)] min-h-[calc(560*var(--u))] flex-col items-center">
        <Image
          src={rockingChair}
          alt=""
          aria-hidden
          priority
          className="ajc-rock h-auto"
          style={{ marginTop: `min(${u(234)}, 24svh)`, width: u(196.6) }}
        />
        <h1
          className="font-cormorant text-taupe tracking-[-0.06em]"
          style={{ marginTop: u(33), fontSize: u(35), lineHeight: u(38) }}
        >
          You’re in our
          <br />
          sitting room now.
        </h1>
        <p
          className="font-helvetica-regular text-[#a2988e] uppercase"
          style={{
            marginTop: "auto",
            marginBottom: `min(${u(110)}, 9svh)`,
            width: u(200),
            fontSize: u(12.4),
            lineHeight: u(21),
            letterSpacing: "0.02em",
          }}
        >
          This is where we begin conversations
        </p>
      </div>
      <div className="relative w-full overflow-hidden" style={{ height: u(315) }}>
        <Image
          src={sittingRoom}
          alt="A pine tree on a hillside above misty mountain ridges, in sepia."
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div aria-hidden className="absolute inset-x-0 top-[53%] h-[3.57%] text-[#f8f7f2]">
          <ApekshaJainWordmark className="absolute left-[23.3%] h-full" />
          <AjcLogo className="absolute left-[65.8%] h-full" />
        </div>
      </div>
      <div className="flex flex-col items-center" style={{ paddingBottom: u(72) }}>
        <h2
          className="font-cormorant text-taupe tracking-[-0.06em]"
          style={{ marginTop: u(69), fontSize: u(35), lineHeight: u(40) }}
        >
          Say Hello!
        </h2>
        <ContactForm mobile />
        <p
          className="font-helvetica-regular text-[#9b9484] uppercase"
          style={{
            marginTop: u(33),
            fontSize: u(13.3),
            lineHeight: u(16),
            letterSpacing: "0.02em",
          }}
        >
          Or write to us on
          <br />
          <a
            href={`mailto:${siteConfig.contactEmail}`}
            className="hover:text-taupe-dark text-[#836b43] normal-case transition-colors"
          >
            {siteConfig.contactEmail}
          </a>
        </p>
      </div>
    </main>
  );
}
