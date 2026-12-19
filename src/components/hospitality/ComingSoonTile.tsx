/**
 * Face of the "Zhiwaling Hotels" tile in the Hospitality "Our Work" row: a
 * Michelin Key sign, the name and a "Coming Soon" line with a loading ring.
 * Sizes are in `cqw`, so it scales with the tile (the carousel makes every tile
 * a container). The key is a drawn stand-in until the official Michelin Key
 * artwork is supplied.
 */
export function ComingSoonTile() {
  return (
    <span className="absolute inset-0 flex flex-col items-center justify-center bg-[#2a2722] text-center text-[#f8f7f2]">
      <svg
        viewBox="0 0 40 80"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
        aria-hidden
        className="w-[8cqw]"
      >
        <circle cx="20" cy="16" r="12" />
        <circle cx="20" cy="16" r="4" />
        <path d="M20 28v48M20 52h10M20 64h8" strokeLinecap="round" />
      </svg>
      <span className="font-helvetica-ui mt-[2.5cqw] text-[2.6cqw] tracking-[0.12em] uppercase opacity-80">
        Michelin Key
      </span>
      <span className="font-cormorant mt-[6cqw] text-[10cqw] leading-none font-normal tracking-[-0.06em]">
        Zhiwaling Hotels
      </span>
      <span className="font-helvetica-ui mt-[5cqw] flex items-center gap-[2cqw] text-[3cqw] tracking-[0.12em] uppercase">
        <span
          aria-hidden
          className="size-[3.4cqw] animate-spin rounded-full border-[0.45cqw] border-solid border-current border-t-transparent"
        />
        Coming Soon
      </span>
    </span>
  );
}
