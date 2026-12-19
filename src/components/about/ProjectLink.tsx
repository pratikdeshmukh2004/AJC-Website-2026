import Link from "next/link";
import type { ReactNode } from "react";

/**
 * A project name in the About page's "Our Work" regions. With a `slug` it links
 * to that project's case study and underlines only on hover. Without one the
 * project has no page yet, so hovering swaps the name for "Coming Soon".
 */
export function ProjectLink({ slug, children }: { slug?: string; children: ReactNode }) {
  if (slug) {
    return (
      <Link href={`/work/${slug}`} className="underline-offset-[0.25em] hover:underline">
        {children}
      </Link>
    );
  }
  return (
    <span className="group relative inline-block cursor-default">
      <span className="group-hover:invisible">{children}</span>
      <span aria-hidden className="absolute inset-0 hidden italic group-hover:block">
        Coming Soon
      </span>
    </span>
  );
}
