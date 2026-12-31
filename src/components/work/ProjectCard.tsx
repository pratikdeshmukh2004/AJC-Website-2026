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
        <div className="grid grid-cols-2 md:gap-3">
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
        <div className="grid grid-cols-2 md:gap-3">
          <Photo image={left} alt={project.title} priority={priority} />
          <Photo image={right} alt={project.title} priority={priority} />
        </div>
        <CardText project={project} />
      </Link>
    </article>
  );
}

/**
 * Figma (node 3306:69): ~51px under the photos, a two-column row lined up with
 * them, title 80/65 and narrative 30/30, scaled with the viewport. Phone frame
 * (4380:1189): title 30 at x48, narrative 12/12 at x53 in one 252px column.
 */
function CardText({ project }: { project: Project }) {
  return (
    <div className="grid grid-cols-1 max-md:mt-[calc(32*var(--u))] max-md:pl-[calc(48*var(--u))] md:mt-[clamp(1.5rem,2.65vw,51px)] md:grid-cols-2 md:items-start md:gap-x-3">
      <h2 className="font-cormorant max-md:text-taupe md:text-ink leading-none tracking-[-0.06em] max-md:text-[length:calc(30*var(--u))] md:text-[clamp(2rem,4.1667vw,80px)] md:leading-[0.8125]">
        {project.title}
      </h2>
      <p className="font-cormorant md:text-[#8B7F73] leading-none max-md:mt-[calc(15*var(--u))] max-md:ml-[calc(5*var(--u))] max-md:w-[calc(256*var(--u))] max-md:text-[length:calc(12*var(--u))] max-md:text-[#8B7F73] md:text-[clamp(0.875rem,1.5625vw,30px)] md:tracking-[-0.06em]">
        {project.description}
      </p>
    </div>
  );
}

/**
 * One photo in the pair. Renders at the asset's intrinsic ratio so nothing is
 * cropped (`h-auto w-full`); phones crop to the frame's 195 x 280 so pairs line up. Zooms slightly while its nearest `group` (the
 * card, or the photo's own link on split cards) is hovered. The src is wrapped
 * in assetPath() because next/image does NOT basePath-prefix a raw string src
 * under static export — required on GitHub Pages, which serves the site under
 * a subpath.
 */
function Photo({ image, alt, priority }: { image: ProjectImage; alt: string; priority: boolean }) {
  return (
    <div className="bg-cream-dark w-full overflow-hidden max-md:aspect-[195/280]">
      <OptimizedImage
        src={assetPath(image.src)}
        alt={alt}
        width={image.width}
        height={image.height}
        priority={priority}
        sizes="(min-width: 1536px) 720px, 50vw"
        className="ease-editorial w-full transition-transform duration-700 group-hover:scale-[1.02] max-md:h-full max-md:object-cover md:h-auto"
      />
    </div>
  );
}
