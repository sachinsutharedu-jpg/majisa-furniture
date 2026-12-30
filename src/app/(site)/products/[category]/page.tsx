import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCategory, productsIn } from "@/lib/data";
import { ProductCard } from "@/components/Cards";
import { PageHeader } from "@/components/CtaBand";
import { WhatsAppLink } from "@/components/WhatsAppButton";

type Props = { params: Promise<{ category: string }> };

// Rendered on first visit, then cached until the admin changes something
export const generateStaticParams = async () => [];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = await getCategory((await params).category);
  return c ? { title: `Custom ${c.name}`, description: `${c.blurb}. Custom-made to your size and style.` } : {};
}

export default async function CategoryPage({ params }: Props) {
  const { category: slug } = await params;
  const category = await getCategory(slug);
  if (!category) notFound();
  const items = await productsIn(slug);

  return (
    <>
      <PageHeader eyebrow="Products" title={category.name} text={`${category.blurb}. Every design is made to order in your size, material and finish.`} />
      <section className="container-x mt-12">
        {items.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((p, i) => <ProductCard key={p.slug} product={p} index={i} />)}
          </div>
        ) : (
          <div className="rounded-2xl glass p-10 text-center">
            <p className="font-serif text-2xl">Designs coming soon</p>
            <p className="mt-2 text-muted">We make {category.name.toLowerCase()} to order. Tell us what you need.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link href={`/quote?type=piece&item=${encodeURIComponent(category.name)}`} className="btn-primary">Request a quote</Link>
              <WhatsAppLink message={`Hi, I'm interested in custom ${category.name.toLowerCase()}.`} />
            </div>
          </div>
        )}
      </section>
    </>
  );
}
