/**
 * Layout for the /our-work route: the paper background, with the category
 * filter row leading the page. The site header is global (root layout) and
 * floats over the top, so the top padding keeps the room the old in-flow
 * header used to take. On phones the gallery leaves room for the header itself.
 */
export default function WorkLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-cream flex min-h-screen flex-col max-md:bg-[#f8f7f2] md:pt-[9.75rem]">
      <main className="flex-1">{children}</main>
    </div>
  );
}
