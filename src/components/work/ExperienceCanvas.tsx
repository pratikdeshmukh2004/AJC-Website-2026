import type { CSSProperties, ReactNode } from "react";
import OptimizedImage from "@/components/ui/OptimizedImage";
import { at, cn, u } from "@/lib/utils";

/*
  Building blocks shared by the "Experiences" case studies (Virsa Experiences,
  AJC-21; Haveli Experiences, AJC-22). Both Figma frames use the same layout:
  from xl up a scaled canvas where `--u` = 1 Figma px = 100cqw / 1920 and each
  element sits at its Figma coordinates (`at(x, y, w)` + `xl:left-(--x)
  xl:top-(--y)`); below xl the same elements stack in normal flow. The max-md
  values follow the Virsa Experiences mobile frame (390 wide).

  Y values are passed already rebased to the section the element sits in.
  Palette: headings #7d7062, body #9b9484.
*/

/** Section title (Cormorant, tracking -6%) at a Figma coordinate. */
export function Heading({
  children,
  x,
  y,
  level = 2,
  id,
  w = 868,
  size = 97,
  mobile = "text-5xl leading-none",
  className,
}: {
  children: ReactNode;
  x: number;
  y: number;
  level?: 1 | 2;
  id?: string;
  w?: number;
  /** Figma font size from xl up: 97 (page titles) or 80 (Haveli experience titles). */
  size?: 80 | 97;
  /** Size below xl (the mobile frame sets section titles smaller, beside the copy). */
  mobile?: string;
  className?: string;
}) {
  const Tag = level === 1 ? "h1" : "h2";
  return (
    <Tag
      id={id}
      className={cn(
        "font-cormorant scroll-mt-6 tracking-[-0.06em] text-[#7d7062] xl:absolute xl:top-(--y) xl:left-(--x) xl:w-(--w) xl:leading-[calc(76*var(--u))]",
        size === 97
          ? "xl:text-[length:calc(97*var(--u))] xl:tracking-[calc(-5.82*var(--u))]"
          : "xl:text-[length:calc(80*var(--u))] xl:tracking-[calc(-4.8*var(--u))]",
        mobile,
        "max-md:col-span-5 max-md:mb-[16px] max-md:max-w-[289px] max-md:pl-[49px] max-md:text-[45px] max-md:leading-[50px]",
        className,
      )}
      style={at(x, y, w)}
    >
      {children}
    </Tag>
  );
}

/** Body copy (Helvetica 20, tracking +2%, #9b9484) at a Figma coordinate. */
export function Copy({
  children,
  x,
  y,
  w,
}: {
  children: ReactNode;
  x: number;
  y: number;
  w: number;
}) {
  return (
    <p
      className="font-helvetica-regular pt-4 pb-6 text-xs leading-[1.6] tracking-[0.02em] text-[#9b9484] max-md:col-start-2 max-md:col-end-3 max-md:self-end max-md:p-0 max-md:text-[10px] max-md:leading-[11px] xl:absolute xl:top-(--y) xl:left-(--x) xl:w-(--w) xl:p-0 xl:text-[length:calc(20*var(--u))] xl:leading-[1.25] xl:tracking-[calc(0.4*var(--u))]"
      style={at(x, y, w)}
    >
      {children}
    </p>
  );
}

/**
 * A photo at Figma (x, y) with its Figma size; `top` is already rebased.
 * Below xl it fills its container at its own aspect ratio.
 */
export function Pic({
  src,
  alt,
  x,
  top,
  w,
  h,
  priority,
  className,
  lead,
  mobileAspect,
  m,
}: {
  /** Image path, already prefixed with assetPath(). */
  src: string;
  alt: string;
  x: number;
  top: number;
  w: number;
  h: number;
  priority?: boolean;
  className?: string;
  /** First photo of a section: sits beside the title and copy below xl (two columns). */
  lead?: boolean;
  /** Crop below xl (the mobile frame shows the full-width photos as portraits). */
  mobileAspect?: string;
  /** Aspect ratio (w / h) of the 390px mobile frame's crop, below md only. */
  m?: string;
}) {
  return (
    <div
      className={cn(
        lead
          ? "col-start-2 row-span-2 row-start-1 self-start max-md:col-start-4 max-md:col-end-5 max-md:row-span-1 max-md:row-start-2"
          : "col-span-2 max-md:col-span-5",
        m && "max-md:aspect-(--arm)",
        "relative aspect-(--ar) w-full overflow-hidden xl:absolute xl:top-(--y) xl:left-(--x) xl:aspect-auto xl:h-(--h) xl:w-(--w) [&_img]:absolute [&_img]:inset-0 [&_img]:h-full [&_img]:w-full [&_img]:object-cover",
        className,
      )}
      style={
        {
          ...at(x, top, w),
          "--h": u(h),
          "--ar": mobileAspect ?? `${w} / ${h}`,
          "--arm": m,
        } as CSSProperties
      }
    >
      <OptimizedImage
        src={src}
        alt={alt}
        width={w}
        height={h}
        priority={priority}
        sizes={`(min-width: 1920px) ${w}px, (min-width: 1280px) ${+((w / 1920) * 100).toFixed(2)}vw, 100vw`}
      />
    </div>
  );
}

/**
 * Photos side by side below xl, widths in the Figma ratio (e.g. 896 : 458), with
 * the thin gutter the mobile frame uses. Dissolves at xl, where each sits on the canvas.
 */
export function Row({
  cols,
  children,
  className,
}: {
  cols: number[];
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "col-span-2 grid gap-0.5 max-md:col-span-5 max-md:gap-[3px] xl:contents [&>div]:col-span-1",
        className,
      )}
      style={{ gridTemplateColumns: cols.map((c) => `${c}fr`).join(" ") }}
    >
      {children}
    </div>
  );
}

/**
 * A press or listing logo at Figma (x, y, w, h), `y` already rebased; below xl
 * the logos wrap in a row. With `href` it links out to the feature.
 */
export function PressLogo({
  src,
  alt,
  href,
  x,
  y,
  w,
  h,
  cover,
  className,
}: {
  src: string;
  alt: string;
  href?: string;
  x: number;
  y: number;
  w: number;
  h: number;
  /** For a file with transparent padding around the logo: crop to the box instead of fitting. */
  cover?: boolean;
  /** Mobile frame position inside the logo group. */
  className?: string;
}) {
  const boxClass = cn(
    "block h-10 w-24 xl:absolute xl:top-(--y) xl:left-(--x) xl:h-(--h) xl:w-(--w)",
    href && "transition-opacity duration-300 hover:opacity-70",
    className,
  );
  const style = { ...at(x, y, w), "--h": u(h) } as CSSProperties;
  const image = (
    <OptimizedImage
      src={src}
      alt={alt}
      width={w}
      height={h}
      sizes={`(min-width: 1920px) ${w}px, 96px`}
      className={cn("h-full w-full", cover ? "object-cover" : "object-contain")}
    />
  );
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={boxClass} style={style}>
      {image}
    </a>
  ) : (
    <div className={boxClass} style={style}>
      {image}
    </div>
  );
}

/** One team row: bold role, then the name beside it at its Figma x (`y` already rebased). */
export function TeamRow({
  role,
  name,
  x,
  nameX,
  y,
}: {
  role: string;
  name: string;
  x: number;
  nameX: number;
  y: number;
}) {
  return (
    <p
      className="text-sm tracking-[0.02em] text-[#9b9484] uppercase xl:absolute xl:top-(--y) xl:left-(--x) xl:text-[length:calc(20*var(--u))] xl:leading-[calc(23*var(--u))] xl:tracking-[calc(0.4*var(--u))] xl:whitespace-nowrap"
      style={at(x, y, nameX - x)}
    >
      <span className="font-helvetica mr-3 font-bold xl:mr-0 xl:inline-block xl:w-(--w)">
        {role}
      </span>
      <span className="font-helvetica-regular">{name}</span>
    </p>
  );
}

/**
 * One experience: title across the top, copy left and the lead photo right
 * (mobile frame columns x59 / x192), then the rest of the photos full width.
 */
export function ExperienceSection({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "grid grid-cols-2 gap-x-4 gap-y-0.5 max-md:grid-cols-[59px_105px_28px_163px_35px] max-md:gap-x-0 max-md:gap-y-[3px] xl:contents",
        className,
      )}
    >
      {children}
    </section>
  );
}
