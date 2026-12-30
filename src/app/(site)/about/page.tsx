import type { Metadata } from "next";
import { PageHeader } from "@/components/CtaBand";
import { SmartImage } from "@/components/SmartImage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `${site.name} is run by ${site.owner} — custom furniture and home interiors, built in our own workshop.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="About us" title={`The story of ${site.name}`} />

      <section className="container-x mt-14 grid items-center gap-10 lg:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-sand">
          <SmartImage image={{ src: "/images/about/workshop.jpg", alt: "Shree Majisa Furniture workshop" }} sizes="(min-width: 1024px) 50vw, 100vw" />
        </div>
        <div className="space-y-4 text-lg text-muted">
          {/* TODO: replace with the real story in the owner's words */}
          <p>
            {site.name} is led by <strong className="text-ink">{site.owner}</strong>. We design and build custom furniture in our
            own workshop — from a single bed or wardrobe to the complete interior of a flat or house.
          </p>
          <p>
            Every piece is made to measure, using materials we trust and finishing we&apos;re proud of. We work directly with
            families and builders, so you talk to the people who actually make your furniture.
          </p>
        </div>
      </section>

      {/* Shown only once real numbers are filled in src/lib/site.ts */}
      <section className="container-x mt-16 grid gap-6 sm:grid-cols-3">
        {site.stats.filter((s) => s.value !== "—").map((s) => (
          <div key={s.label} className="rounded-2xl glass p-6 text-center">
            <p className="font-serif text-4xl text-wood">{s.value}</p>
            <p className="mt-1 text-sm text-muted">{s.label}</p>
          </div>
        ))}
      </section>

    </>
  );
}
