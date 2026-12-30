import { getCategories } from "@/lib/data";
import { site } from "@/lib/site";

/** Endless scrolling strip: the brand name, then everything we make. */
export async function Marquee() {
  const items = [...(await getCategories()).map((c) => c.name), "Full Home Interiors"];
  const row = (hidden?: boolean) => (
    <ul className="marquee-track flex shrink-0 items-center gap-10 pr-10" aria-hidden={hidden}>
      <li className="bg-gradient-to-b from-[#f6e2b8] to-[#c99a4e] bg-clip-text font-serif text-3xl font-bold whitespace-nowrap text-transparent sm:text-4xl">
        {site.name}
      </li>
      <li className="text-accent">✦</li>
      {items.map((t) => (
        <li key={t} className="flex items-center gap-10 font-serif text-2xl whitespace-nowrap text-white sm:text-3xl">
          {t} <span className="text-accent">✦</span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee group mt-10 flex overflow-hidden wood-walnut py-6 select-none">
      {row()}
      {row(true)}
    </div>
  );
}
