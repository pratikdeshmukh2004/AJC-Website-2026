"use client";

import { useEffect, useState } from "react";
import { assetPath, cn } from "@/lib/utils";
import { AjcLogo, ApekshaJainWordmark } from "@/components/brand";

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
        "ease-editorial fixed inset-0 z-50 overflow-hidden bg-white transition-opacity",
        leaving ? "pointer-events-none opacity-0" : "opacity-100",
      )}
      style={{ transitionDuration: `${FADE_MS}ms` }}
    >
      {/* Background clip — decorative, always muted */}
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src={assetPath("/videos/landing-home.mp4")}
        poster={assetPath("/images/home/landing-poster.jpg")}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden
      />

      <div className="relative flex h-full flex-col items-center justify-between px-6 pt-[74px] pb-[70px] md:pt-[14vh] md:pb-[14vh]">
        {/* "Apeksha Jain  AJC" lock-up, sized like the site header. Takes the text
            colour — change `text-white` to recolour. */}
        <div className="flex items-center gap-5 text-white md:gap-[4.5rem]">
          <ApekshaJainWordmark title="Apeksha Jain" className="h-[11px] md:h-[22px]" />
          <AjcLogo className="h-[20px] md:h-[22px]" />
        </div>

        <div className="flex flex-col items-center gap-1 md:gap-1.5">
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
              "cursor-pointer py-1 text-[11px] tracking-[0.04em] text-white uppercase underline-offset-[0.5em] focus-visible:underline focus-visible:outline-none md:text-sm",
              withAudio ? "font-helvetica font-bold" : "font-helvetica-regular",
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
              "cursor-pointer py-1 text-[11px] tracking-[0.04em] text-white uppercase underline-offset-[0.5em] focus-visible:underline focus-visible:outline-none md:text-sm",
              !withAudio ? "font-helvetica font-bold" : "font-helvetica-regular",
            )}
          >
            Continue without audio
          </button>
        </div>
      </div>
    </div>
  );
}
