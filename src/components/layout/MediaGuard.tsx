"use client";

import { useEffect } from "react";

/**
 * One playback rule for every film on the site (phone and desktop):
 *   - starting a video or audio with sound pauses any other that has sound, and
 *   - a playing video with sound pauses when it scrolls out of view.
 * Muted clips (the looping background films) are left alone.
 *
 * Done once, here, with listeners on the document, so each page's own player
 * does not need to know about the others. `play` and `volumechange` do not
 * bubble, hence capture.
 */
export function MediaGuard() {
  useEffect(() => {
    const isAudible = (el: HTMLMediaElement) => !el.muted && el.volume > 0;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const video = entry.target as HTMLVideoElement;
        if (!entry.isIntersecting && !video.paused && isAudible(video)) video.pause();
      }
    });

    // Runs on `play` and on `volumechange`, so a film that started muted and is
    // unmuted later (the Home film, or the native volume control) is covered too.
    const onAudible = (e: Event) => {
      const playing = e.target;
      if (!(playing instanceof HTMLMediaElement)) return;
      if (playing.paused || !isAudible(playing)) return;
      document.querySelectorAll<HTMLMediaElement>("video, audio").forEach((other) => {
        if (other !== playing && !other.paused && isAudible(other)) other.pause();
      });
      if (playing instanceof HTMLVideoElement) observer.observe(playing);
    };

    document.addEventListener("play", onAudible, true);
    document.addEventListener("volumechange", onAudible, true);
    return () => {
      document.removeEventListener("play", onAudible, true);
      document.removeEventListener("volumechange", onAudible, true);
      observer.disconnect();
    };
  }, []);

  return null;
}
