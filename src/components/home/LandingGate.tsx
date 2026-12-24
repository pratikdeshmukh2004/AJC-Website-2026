"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ApekshaJainWordmark } from "@/components/brand";
import { assetPath, cn } from "@/lib/utils";
import landingAjc from "../../../public/images/home/landing-ajc.svg";
import landingWordmark from "../../../public/images/home/landing-wordmark.svg";

/**
 * Entry screen shown before the home page.
 * A short landing clip loops silently in the background while the visitor
 * chooses to continue with or without audio. The choice click is the user
 * gesture that lets the brand film start with sound.
 *
 * The parent controls the fade: when `leaving` is true this screen fades out,
 * then `onExited` fires so the parent can unmount it.
 */
const FADE_MS = 900;

export function LandingGate({
  leaving,
  onEnter,
  onExited,
}: {
  leaving: boolean;
  onEnter: (withAudio: boolean) => void;
  onExited: () => void;
}) {
  // Unmount after the fade-out. A timer (rather than transitionend) keeps this
  // reliable when reduced-motion disables the transition.
  useEffect(() => {
    if (!leaving) return;
    const t = setTimeout(onExited, FADE_MS);
    return () => clearTimeout(t);
  }, [leaving, onExited]);

  // The highlighted choice is bold (final review); "with audio" leads, as in Figma.
  const [withAudio, setWithAudio] = useState(true);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Enter the AJC website"
      className={cn(
        "ease-editorial @container fixed inset-0 z-50 overflow-hidden bg-white transition-opacity",
        leaving ? "pointer-events-none opacity-0" : "opacity-100",
      )}
      style={{ transitionDuration: `${FADE_MS}ms` }}
    >
      {/* Background clip — decorative, always muted. Framed as in Figma:
          further left on phones, slightly tighter and to the right on desktop. */}
      <video
        className="absolute inset-0 h-full w-full object-cover object-[30%_50%] md:translate-x-[2.8%] md:scale-[1.06] md:object-center"
        src={assetPath("/videos/landing-home.mp4")}
        poster={assetPath("/images/home/landing-poster.jpg")}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden
      />

      {/* Figma 4363:115 (desktop, 1920 wide) and 4375:713 (phone, 390 wide).
          Tablets keep a readable minimum size. */}
      <div className="relative flex h-full flex-col items-center justify-between pt-[74px] pb-[83px] [--u:calc(100cqw/390)] md:pt-[15.9vh] md:pb-[9.9vh] md:[--u:calc(100cqw/1920)]">
        {/* This screen has its own wider-set AJC and, on desktop, a heavier
            wordmark; only the phone wordmark is the shared brand SVG. */}
        <div className="flex items-center gap-[calc(85*var(--u))] md:gap-[calc(194*var(--u))]">
          <ApekshaJainWordmark
            title="Apeksha Jain"
            className="w-[calc(151*var(--u))] text-[#f8f7f2] md:hidden"
          />
          <Image
            src={landingWordmark}
            alt="Apeksha Jain"
            priority
            className="hidden h-auto md:block md:w-[max(190px,calc(318*var(--u)))]"
          />
          <Image
            src={landingAjc}
            alt="AJC"
            priority
            className="h-auto w-[calc(43*var(--u))] md:w-[max(54px,calc(91*var(--u)))]"
          />
        </div>

        <div className="flex flex-col items-center">
          <button
            type="button"
            onClick={() => {
              setWithAudio(true);
              onEnter(true);
            }}
            onPointerEnter={() => setWithAudio(true)}
            onFocus={() => setWithAudio(true)}
            disabled={leaving}
            className={cn(
              "font-helvetica-ui cursor-pointer py-2 text-[12px] leading-none tracking-[0.02em] text-[#f8f7f2] uppercase underline-offset-[0.5em] focus-visible:underline focus-visible:outline-none md:py-[max(9px,calc(14*var(--u)))] md:text-[length:max(14px,calc(23*var(--u)))]",
              withAudio ? "font-bold" : "font-normal",
            )}
          >
            Continue with audio
          </button>
          <button
            type="button"
            onClick={() => {
              setWithAudio(false);
              onEnter(false);
            }}
            onPointerEnter={() => setWithAudio(false)}
            onFocus={() => setWithAudio(false)}
            disabled={leaving}
            className={cn(
              "font-helvetica-ui cursor-pointer py-2 text-[12px] leading-none tracking-[0.02em] text-[#f8f7f2] uppercase underline-offset-[0.5em] focus-visible:underline focus-visible:outline-none md:py-[max(9px,calc(14*var(--u)))] md:text-[length:max(14px,calc(23*var(--u)))]",
              !withAudio ? "font-bold" : "font-normal",
            )}
          >
            Continue without audio
          </button>
        </div>
      </div>
    </div>
  );
}
