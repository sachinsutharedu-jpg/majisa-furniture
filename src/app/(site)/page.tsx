import Link from "next/link";
import { ArrowRight, Hammer, Home, MapPin, Ruler, ShieldCheck, Sofa, Truck } from "lucide-react";
import { testimonials } from "@/content/projects";
import { featuredProducts, getCategories, getProjects } from "@/lib/data";
import { CategoryCard, ProductCard, ProjectCard } from "@/components/Cards";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Reveal, Tilt } from "@/components/motion/Motion";
import { SmartImage } from "@/components/SmartImage";
import { site } from "@/lib/site";

const reasons = [
  { icon: Ruler, title: "Made to measure", text: "Every piece is built to your room's exact size and your style." },
  { icon: Hammer, title: "Own workshop", text: "We make everything ourselves — no middlemen, better quality control." },
  { icon: ShieldCheck, title: "Quality materials", text: "BWR/BWP plywood, solid wood and branded hardware." },
  { icon: Truck, title: "Delivery & installation", text: "We deliver and install on site, and stay on call after." },
];

function SectionTitle({ eyebrow, title, link }: { eyebrow: string; title: string; link?: { href: string; label: string } }) {
  return (
    <Reveal className="flex items-end justify-between gap-4">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="mt-3 font-serif text-4xl sm:text-5xl">{title}</h2>
      </div>
      {link && (
        <Link href={link.href} className="group hidden items-center gap-1 text-sm font-semibold text-wood sm:flex">
          {link.label} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </Reveal>
  );
}

export default async function HomePage() {
  const [categories, featured, projects] = await Promise.all([getCategories(), featuredProducts(), getProjects()]);
  return (
    <>
      <Hero />
      <Marquee />

      {/* Two services */}
      <section className="container-x mt-28 grid gap-6 md:grid-cols-2">
        <Reveal>
          <Tilt max={4}>
            <Link href="/products" className="group block h-full rounded-[2rem] glass p-10 transition-shadow duration-500 hover:shadow-2xl hover:shadow-wood/10">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sand text-wood transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                <Sofa className="h-7 w-7" />
              </span>
              <h2 className="mt-6 font-serif text-3xl">Custom Furniture Pieces</h2>
              <p className="mt-3 text-muted">Need just a bed, wardrobe, sofa or kitchen? Pick a design or bring your own — we build it to size.</p>
              <span className="mt-6 inline-flex items-center gap-1 font-semibold text-wood">Browse products <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1.5" /></span>
            </Link>
          </Tilt>
        </Reveal>
        <Reveal delay={0.1}>
          <Tilt max={4}>
            <Link href="/home-interiors" className="group relative block h-full overflow-hidden rounded-[2rem] wood-walnut p-10 text-white">
              <div aria-hidden className="absolute -right-16 -bottom-16 h-56 w-56 rounded-full bg-accent/40 blur-3xl transition-transform duration-700 group-hover:scale-150" />
              <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                <Home className="h-7 w-7" />
              </span>
              <h2 className="relative mt-6 font-serif text-3xl">Full Flat / Home Interiors</h2>
              <p className="relative mt-3 text-white/85">One contract for your whole home — kitchen, wardrobes, beds, TV unit, mandir and more, delivered on schedule.</p>
              <span className="relative mt-6 inline-flex items-center gap-1 font-semibold">How it works <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1.5" /></span>
            </Link>
          </Tilt>
        </Reveal>
      </section>

      {/* Categories */}
      <section className="container-x mt-28">
        <SectionTitle eyebrow="What we make" title="Furniture for every room" link={{ href: "/products", label: "All categories" }} />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.slice(0, 8).map((c, i) => <CategoryCard key={c.slug} category={c} index={i} />)}
        </div>
      </section>

      {/* Featured */}
      <section className="container-x mt-28">
        <SectionTitle eyebrow="Popular designs" title="Featured furniture" />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.slice(0, 6).map((p, i) => <ProductCard key={p.slug} product={p} index={i} />)}
        </div>
      </section>

      {/* Why us — bento grid */}
      <section id="why-us" className="container-x mt-28 scroll-mt-24">
        <SectionTitle eyebrow={`Why ${site.name}`} title="Crafted by hand, built to last" />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:auto-rows-[210px] lg:grid-cols-4">
          {/* big image tile */}
          <Reveal className="relative min-h-[320px] overflow-hidden rounded-[2rem] sm:col-span-2 lg:row-span-2 lg:min-h-0">
            <SmartImage image={{ src: "/images/about/workshop.jpg", alt: "Carpenter shaping wood by hand" }} sizes="(min-width: 1024px) 50vw, 100vw" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-7 pt-24 text-white">
              <p className="font-serif text-3xl">Handcrafted</p>
              <p className="text-white/85">in our own workshop, by people who love wood.</p>
            </div>
          </Reveal>

          {reasons.slice(0, 2).map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={0.1 + i * 0.1} className="glass group flex flex-col justify-between rounded-[2rem] p-7">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-wood text-white transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110"><Icon className="h-6 w-6" /></span>
              <div>
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="mt-1 text-sm text-muted">{text}</p>
              </div>
            </Reveal>
          ))}

          {/* walnut materials tile */}
          <Reveal delay={0.2} className="wood-walnut flex flex-col justify-between rounded-[2rem] p-7 text-white sm:col-span-2">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-6 w-6 text-accent" />
              <h3 className="text-lg font-semibold">Quality materials only</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {["BWR / BWP plywood", "Solid sheesham & teak", "Hettich / Hafele fittings", "Acrylic & PU finishes", "Soft-close hardware"].map((m) => (
                <span key={m} className="rounded-full bg-white/12 px-3 py-1.5 text-sm ring-1 ring-white/20 backdrop-blur">{m}</span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.25} className="glass group flex items-center gap-5 rounded-[2rem] p-7 sm:col-span-2">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-wood text-white transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110"><Truck className="h-7 w-7" /></span>
            <div>
              <h3 className="text-lg font-semibold">Delivery & installation</h3>
              <p className="mt-1 text-sm text-muted">We deliver and install on site, and stay on call after handover.</p>
            </div>
          </Reveal>

          {/* accent CTA tile */}
          <Reveal delay={0.3} className="sm:col-span-2">
            <Link
              href="/quote?type=full_home"
              className="group relative flex h-full min-h-[200px] flex-col justify-between overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#d49a55] via-accent to-wood p-7 text-white shadow-xl shadow-accent/30 transition-transform duration-500 hover:-translate-y-1"
            >
              {/* moving light sweep + glow */}
              <span aria-hidden className="shine pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/30 to-transparent" />
              <span aria-hidden className="absolute -right-10 -bottom-10 h-48 w-48 rounded-full bg-white/20 blur-2xl transition-transform duration-700 group-hover:scale-150" />

              <div className="relative flex items-center gap-2 text-sm font-medium text-white/90">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-white" />
                </span>
                <MapPin className="h-4 w-4 animate-bounce" /> Ahmedabad &amp; nearby
              </div>

              <div className="relative flex items-end justify-between gap-4">
                <div>
                  <p className="font-serif text-3xl leading-tight sm:text-4xl">Book a free site visit</p>
                  {/* cycling steps */}
                  <div className="mt-2 flex items-center gap-2 text-white/90">
                    <span className="text-sm">We</span>
                    <span className="relative inline-block h-[1.5em] overflow-hidden text-sm font-semibold">
                      <span className="word-cycle flex flex-col">
                        {["visit your home", "measure every wall", "design every room", "visit your home"].map((w, i) => (
                          <span key={i} className="h-[1.5em] leading-[1.5em]">{w}</span>
                        ))}
                      </span>
                    </span>
                  </div>
                </div>
                <span className="relative flex h-14 w-14 shrink-0 items-center justify-center">
                  <span className="absolute inset-0 animate-ping rounded-full bg-white/40 [animation-duration:2s]" />
                  <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-white text-wood-dark shadow-lg transition-transform duration-500 group-hover:rotate-[-45deg] group-hover:scale-110">
                    <ArrowRight className="h-6 w-6" />
                  </span>
                </span>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Projects */}
      <section className="container-x mt-28">
        <SectionTitle eyebrow="Our work" title="Recent projects" link={{ href: "/projects", label: "View all" }} />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.filter((p) => p.featured).slice(0, 3).map((p, i) => <ProjectCard key={p.slug} project={p} index={i} />)}
        </div>
      </section>

      {testimonials.length > 0 && (
        <section className="container-x mt-28">
          <SectionTitle eyebrow="Happy customers" title="What our customers say" />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.1}>
                <figure className="h-full rounded-2xl glass p-6">
                  <blockquote className="text-muted">“{t.quote}”</blockquote>
                  <figcaption className="mt-4 text-sm font-semibold">{t.name} <span className="font-normal text-muted">· {t.location}</span></figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </section>
      )}

    </>
  );
}
