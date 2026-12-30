import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { PageHeader } from "@/components/CtaBand";
import { WhatsAppLink } from "@/components/WhatsAppButton";
import { Reveal } from "@/components/motion/Motion";

export const metadata: Metadata = {
  title: "Full Home & Flat Interiors",
  description: "Complete furniture for your flat or house on contract — kitchen, wardrobes, beds, TV unit, mandir and more.",
};

const steps = [
  { title: "Site visit", text: "We visit your flat or home, understand your needs, style and budget." },
  { title: "Measurement", text: "Exact measurements of every room, wall and corner." },
  { title: "Design", text: "Layout and design for each room, with material and colour options." },
  { title: "Quotation", text: "A clear, itemised quote — room by room, no hidden charges." },
  { title: "Manufacturing", text: "Everything is built in our own workshop." },
  { title: "Installation & handover", text: "Delivered and installed on site, checked with you before handover." },
];

const included = [
  "Modular kitchen", "Wardrobes in all bedrooms", "Beds & side tables", "TV unit & living room storage",
  "Pooja mandir", "Dining set", "Study table & bookshelves", "Shoe rack & crockery unit",
  "Dressing tables", "Sofas & seating", "Loft & overhead storage", "Wall panelling",
];

export default function HomeInteriorsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contract work"
        title="Complete furniture for your flat or home"
        text="One team, one contract, every room. We handle everything from design to installation so you can move in stress-free."
      />

      <section className="container-x mt-16">
        <p className="eyebrow">How it works</p>
        <h2 className="h-section mt-2">From empty rooms to a finished home</h2>
        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={(i % 3) * 0.1} className="group h-full rounded-2xl glass p-6 transition-shadow duration-500 hover:shadow-xl hover:shadow-wood/10">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-wood font-semibold text-white transition-transform duration-500 group-hover:scale-110">{i + 1}</span>
                <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
                <p className="mt-1 text-sm text-muted">{s.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section className="container-x mt-20 grid gap-10 lg:grid-cols-2">
        <div>
          <p className="eyebrow">What&apos;s included</p>
          <h2 className="h-section mt-2">Pick what you need</h2>
          <p className="mt-3 text-muted">Choose the full package or only selected rooms — 1BHK, 2BHK, 3BHK, 4BHK, villas, independent houses and offices.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/quote?type=full_home" className="btn-primary">Get a Home Quote</Link>
            <WhatsAppLink message="Hi, I'd like furniture for my complete flat/home. Can we discuss?" />
          </div>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {included.map((item) => (
            <li key={item} className="flex items-center gap-2 rounded-xl glass px-4 py-3">
              <Check className="h-4 w-4 shrink-0 text-wood" /> {item}
            </li>
          ))}
        </ul>
      </section>

    </>
  );
}
