"use client";

import { useEffect, useMemo, useState } from "react";
import { Container } from "@/components/ui/Container";
import { ProjectCard } from "./ProjectCard";
import { cn } from "@/lib/utils";
import { scrollToTopInstant } from "@/lib/page-transition";
import {
  WORK_CATEGORY_EVENT,
  categoryFromHash,
  categoryHash,
  getProjectsByCategory,
  workCategories,
  workCategoryShort,
  type WorkCategory,
} from "@/config/projects";

/**
 * Filterable portfolio grid for the /our-work route.
 *
 * The filter row mirrors the Figma categories (All Projects · Identity & Design
 * · Creative Direction · Experiences · Hospitality). Projects render in a
 * two-column editorial grid. On phones the filter is one slim row under the header
 * and the photo pairs run edge to edge.
 */
export function WorkGallery() {
  const [active, setActive] = useState<WorkCategory>("All Projects");

  // The filter lives in the URL hash so the menu's submenu can open it, from
  // this page (event) or from another page (hash read on arrival).
  useEffect(() => {
    // Deferred a frame: state is set from a callback, not during the effect.
    // A filter link carries a hash that names no element, so Next does not reset
    // the scroll for it (from another page, or from the menu on this one). The
    // gallery starts from the top in both cases.
    const frame = requestAnimationFrame(() => {
      setActive(categoryFromHash(window.location.hash));
      if (window.location.hash) scrollToTopInstant();
    });
    const onPick = (e: Event) => {
      setActive((e as CustomEvent<WorkCategory>).detail);
      scrollToTopInstant();
    };
    window.addEventListener(WORK_CATEGORY_EVENT, onPick);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener(WORK_CATEGORY_EVENT, onPick);
    };
  }, []);

  const visible = useMemo(() => getProjectsByCategory(active), [active]);

  return (
    <Container
      wide
      className="[--u:calc(100vw/390)] max-md:bg-[#f8f7f2] max-md:px-0 max-md:pt-[calc(66*var(--u))] max-md:pb-[calc(40*var(--u))] md:pt-44 md:pb-24"
    >
      {/* Filter row — centered, mirrors the design's category nav. The Figma
          layout spaces the filter well below the header and well above the
          first project (~160px gaps on desktop), so this is deliberately airy. */}
      <nav
        aria-label="Filter projects by category"
        className="flex justify-center max-md:h-[calc(55*var(--u))] max-md:px-[calc(24*var(--u))] md:mb-36"
      >
        <ul className="flex items-center gap-y-3 max-md:w-full max-md:justify-between max-md:pb-[calc(20*var(--u))] md:flex-wrap md:justify-center md:gap-x-10">
          {workCategories.map((category) => {
            const isActive = category === active;
            return (
              <li key={category}>
                <button
                  type="button"
                  onClick={() => {
                    setActive(category);
                    window.history.replaceState(null, "", `#${categoryHash(category)}`);
                  }}
                  aria-pressed={isActive}
                  aria-label={category}
                  className={cn(
                    // Figma shows Helvetica Bold 20px; dialed the weight back to
                    // normal so the nav reads lighter on screen. Tracking 0.02em.
                    "max-md:font-helvetica-regular font-helvetica cursor-pointer font-normal tracking-[0.02em] uppercase transition-colors max-md:py-[calc(10*var(--u))] max-md:text-[length:calc(9.5*var(--u))] md:text-[18px]",
                    isActive
                      ? "text-ink max-md:font-bold"
                      : "text-ink-muted opacity-70 hover:opacity-100",
                  )}
                >
                  <span className="md:hidden">{workCategoryShort[category]}</span>
                  <span className="max-md:hidden">{category}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Project stack — one full-width project block per row */}
      {visible.length > 0 ? (
        <div className="flex flex-col gap-[calc(28*var(--u))] md:gap-44">
          {visible.map((project, i) => (
            <ProjectCard key={project.slug} project={project} priority={i === 0} />
          ))}
        </div>
      ) : (
        <p className="text-ink-muted">No projects in this category yet.</p>
      )}
    </Container>
  );
}
