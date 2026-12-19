"use client";

import { useEffect } from "react";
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

  // Review feedback: the filled white bars were heavy, so the choices are now
  // quiet text links that only underline on hover.
  const buttonClass =
    "cursor-pointer py-1 text-[11px] tracking-[0.18em] text-white/80 uppercase underline-offset-[0.5em] transition-colors duration-300 hover:text-white hover:underline focus-visible:text-white focus-visible:underline focus-visible:outline-none md:text-xs";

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
        <div className="flex items-center gap-5 text-white md:gap-8">
          <ApekshaJainWordmark title="Apeksha Jain" className="h-[11px] md:h-[22px]" />
          <AjcLogo className="h-[20px] md:h-[22px]" />
        </div>

        <div className="font-helvetica flex flex-col items-center gap-3 md:gap-4">
          <button
            type="button"
            onClick={() => onEnter(true)}
            disabled={leaving}
            className={buttonClass}
          >
            Continue with audio
          </button>
          <button
            type="button"
            onClick={() => onEnter(false)}
            disabled={leaving}
            className={buttonClass}
          >
            Continue without audio
          </button>
        </div>
      </div>
    </div>
  );
}
