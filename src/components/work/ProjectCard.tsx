import Link from "next/link";
import OptimizedImage from "@/components/ui/OptimizedImage";
import type { Project, ProjectImage } from "@/config/projects";
import { assetPath } from "@/lib/utils";
/**
 * Single portfolio entry.
 *
 * Each project is a pair of separate photos shown side by side with a thin
 * gutter (matching the Figma two-slot layout), each rendered at its own native
 * aspect ratio (uncropped). Beneath the pair sits a top-aligned row with the
 * serif title on the left and the narrative on the right.
 *
 * The whole card opens the project's page at /work/<slug>. When a photo has
 * its own `link` (none do at the moment), each
 * photo and the text become separate links instead, since links can't nest.
 */
export function ProjectCard({
  project,
  priority = false,
}: {
  project: Project;
  /** Preload the images — set for the first card only (above the fold). Others lazy-load. */
  priority?: boolean;
}) {
  const { left, right } = project.images;
  const href = `/work/${project.slug}`;
  const label = `View project: ${project.title}`;

  if (left.link || right.link) {
    return (
      <article className="flex flex-col">
        <div className="grid grid-cols-2 gap-2 md:gap-3">
          {[left, right].map((image) => (
            <Link
              key={image.src}
              href={image.link?.href ?? href}
              aria-label={`View project: ${image.link?.title ?? project.title}`}
              className="group focus-visible:ring-ink/40 outline-none focus-visible:ring-2"
            >
              <Photo image={image} alt={project.title} priority={priority} />
            </Link>
          ))}
        </div>
        <Link
          href={href}
          aria-label={label}
          className="focus-visible:ring-ink/40 outline-none focus-visible:ring-2"
        >
          <CardText project={project} />
        </Link>
      </article>
    );
  }

  return (
    <article className="group flex flex-col">
      <Link
        href={href}
        aria-label={label}
        className="focus-visible:ring-ink/40 flex flex-col outline-none focus-visible:ring-2"
      >
        {/* Two separate photos, side by side with a central gutter. */}
        <div className="grid grid-cols-2 gap-2 md:gap-3">
          <Photo image={left} alt={project.title} priority={priority} />
          <Photo image={right} alt={project.title} priority={priority} />
        </div>
        <CardText project={project} />
      </Link>
    </article>
  );
}

/**
 * Figma: ~52px gap below the images, then a top-aligned two-column row —
 * title on the left, narrative on the right — collapsing to one column on
 * mobile.
 */
function CardText({ project }: { project: Project }) {
  return (
    <div className="mt-8 grid grid-cols-1 gap-y-3 md:mt-[44px] md:grid-cols-2 md:items-center md:gap-x-3 md:px-[clamp(1rem,2vw,2.5rem)]">
      {/* Client review: Figma 80px read as too big and crowded, so the title scales 36-60px */}
      <h2 className="font-cormorant text-ink text-3xl leading-[1.05] tracking-[-0.05em] md:text-[clamp(2.25rem,3.4vw,3.75rem)] md:leading-[1.05]">
        {project.title}
      </h2>
      {/* Figma: Cormorant Garamond 30px, line-height 30px, tracking -1.8px (-0.06em), taupe.
          Block width ~849px in the design. */}
      <p className="font-cormorant text-ink-soft max-w-[640px] text-lg leading-[1.2] tracking-[-0.04em] md:text-[clamp(1rem,1.25vw,1.375rem)] md:leading-[1.25]">
        {project.description}
      </p>
    </div>
  );
}

/**
 * One photo in the pair. Renders at the asset's intrinsic ratio so nothing is
 * cropped (`h-auto w-full`). Zooms slightly while its nearest `group` (the
 * card, or the photo's own link on split cards) is hovered. The src is wrapped
 * in assetPath() because next/image does NOT basePath-prefix a raw string src
 * under static export — required on GitHub Pages, which serves the site under
 * a subpath.
 */
function Photo({ image, alt, priority }: { image: ProjectImage; alt: string; priority: boolean }) {
  return (
    <div className="bg-cream-dark w-full overflow-hidden">
      <OptimizedImage
        src={assetPath(image.src)}
        alt={alt}
        width={image.width}
        height={image.height}
        priority={priority}
        sizes="(min-width: 1536px) 720px, 50vw"
        className="ease-editorial h-auto w-full transition-transform duration-700 group-hover:scale-[1.02]"
      />
    </div>
  );
}
