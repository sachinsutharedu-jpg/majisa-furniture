import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ChevronRight, Hammer, Layers, Ruler, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { getCategory, getProduct, productsIn } from "@/lib/data";
import { Carousel } from "@/components/Carousel";
import { ProductCard } from "@/components/Cards";
import { Reveal } from "@/components/motion/Motion";

type Props = { params: Promise<{ category: string; slug: string }> };

// Rendered on first visit, then cached until the admin changes something
export const generateStaticParams = async () => [];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, slug } = await params;
  const p = await getProduct(category, slug);
  return p ? { title: p.name, description: p.summary } : {};
}

const promises = [
  { icon: Ruler, title: "Made to measure", text: "Built to your exact size" },
  { icon: Hammer, title: "Own workshop", text: "Crafted by our karigars" },
  { icon: Truck, title: "Delivery & fitting", text: "Installed at your home" },
  { icon: ShieldCheck, title: "Quality checked", text: "Before every handover" },
];

export default async function ProductPage({ params }: Props) {
  const { category: catSlug, slug } = await params;
  const [product, category] = await Promise.all([getProduct(catSlug, slug), getCategory(catSlug)]);
  if (!product || !category) notFound();
  const related = (await productsIn(catSlug)).filter((p) => p.slug !== slug).slice(0, 4);

  return (
    <>
      {/* breadcrumb */}
      <nav className="container-x flex flex-wrap items-center gap-1 pt-8 text-sm text-muted" aria-label="Breadcrumb">
        <Link href="/products" className="hover:text-wood">Products</Link>
        <ChevronRight className="h-4 w-4" />
        <Link href={`/products/${category.slug}`} className="hover:text-wood">{category.name}</Link>
        <ChevronRight className="h-4 w-4" />
        <span className="text-ink">{product.name}</span>
      </nav>

      <section className="container-x mt-6 grid items-start gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
        {/* photos */}
        <Reveal onLoad y={20} className="lg:sticky lg:top-28">
          <div className="rounded-[2rem] bg-[#fffaf3]/70 p-2 shadow-2xl shadow-wood/20 ring-1 ring-white/70">
            <Carousel images={product.images} sizes="(min-width: 1024px) 55vw, 100vw" className="rounded-[1.6rem]" priority large />
          </div>
          {product.images.length > 1 && (
            <p className="mt-3 text-center text-xs text-muted">Swipe or use the arrows · tap a photo to view full screen</p>
          )}
        </Reveal>

        {/* details */}
        <Reveal onLoad delay={0.1} y={20}>
          <div className="flex flex-wrap items-center gap-2">
            <Link href={`/products/${category.slug}`} className="rounded-full bg-wood/10 px-3 py-1 text-xs font-semibold tracking-wider text-wood uppercase hover:bg-wood/20">
              {category.name}
            </Link>
            {product.featured && (
              <span className="inline-flex items-center gap-1 rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-wood-dark">
                <Sparkles className="h-3.5 w-3.5" /> Popular design
              </span>
            )}
          </div>

          <h1 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">{product.name}</h1>
          {product.summary && <p className="mt-3 text-lg text-wood-dark">{product.summary}</p>}
          <div className="mt-5 h-px w-24 bg-gradient-to-r from-accent to-transparent" />
          <p className="mt-5 leading-relaxed text-muted">{product.description}</p>

          {/* features */}
          {product.features && (
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {product.features.map((f) => (
                <li key={f} className="glass flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-wood text-white"><Check className="h-4 w-4" /></span>
                  {f}
                </li>
              ))}
            </ul>
          )}

          {/* specs (hidden when the admin left both empty) */}
          {(product.materials.length > 0 || product.sizes) && (
          <div className="glass mt-7 divide-y divide-line/70 rounded-2xl">
            {product.materials.length > 0 && (
            <div className="flex gap-4 p-5">
              <Layers className="mt-0.5 h-5 w-5 shrink-0 text-wood" />
              <div>
                <p className="text-sm font-semibold">Materials</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.materials.map((m) => <span key={m} className="rounded-full bg-white/80 px-3 py-1 text-sm ring-1 ring-line">{m}</span>)}
                </div>
              </div>
            </div>
            )}
            {product.sizes && (
              <div className="flex gap-4 p-5">
                <Ruler className="mt-0.5 h-5 w-5 shrink-0 text-wood" />
                <div>
                  <p className="text-sm font-semibold">Available sizes</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {product.sizes.map((s) => <span key={s} className="rounded-full bg-white/80 px-3 py-1 text-sm ring-1 ring-line">{s}</span>)}
                  </div>
                </div>
              </div>
            )}
          </div>
          )}

          {/* promises */}
          <ul className="mt-7 grid grid-cols-2 gap-4">
            {promises.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/70 text-wood shadow-sm"><Icon className="h-5 w-5" /></span>
                <div>
                  <p className="text-sm font-semibold">{title}</p>
                  <p className="text-xs text-muted">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {related.length > 0 && (
        <section className="container-x mt-24">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-serif text-3xl sm:text-4xl">More {category.name.toLowerCase()}</h2>
            <Link href={`/products/${category.slug}`} className="text-sm font-semibold text-wood">View all →</Link>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p, i) => <ProductCard key={p.slug} product={p} index={i} />)}
          </div>
        </section>
      )}
    </>
  );
}
