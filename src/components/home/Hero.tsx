import type { Ref } from "react";
import { assetPath } from "@/lib/utils";
import { VideoPlayer, type VideoPlayerHandle } from "./VideoPlayer";

/**
 * Full-screen home hero.
 * - The AJC brand film plays full-bleed with custom player controls. Playback
 *   is started by the landing gate via `playerRef` (see HomeExperience).
 * - The site header (root layout) floats over the film once the gate is passed.
 *
 * Media:
 *   /public/videos/hero.mp4             — the AJC brand film (57 MB)
 *   /public/videos/hero-phone.mp4       — its portrait cut, for phones (28 MB)
 *   /public/images/home/hero-poster.jpg — first-paint poster (frame from the film)
 */
export function Hero({ playerRef }: { playerRef?: Ref<VideoPlayerHandle> }) {
  return (
    <section className="relative h-dvh w-full overflow-hidden bg-white">
      <VideoPlayer
        ref={playerRef}
        src={assetPath("/videos/hero.mp4")}
        phoneSrc={assetPath("/videos/hero-phone.mp4")}
        poster={assetPath("/images/home/hero-poster.jpg")}
      />
    </section>
  );
}
