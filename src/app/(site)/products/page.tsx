import type { Metadata } from "next";
import { getCategories } from "@/lib/data";
import { CategoryCard } from "@/components/Cards";
import { PageHeader } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Furniture Products",
  description: "Beds, wardrobes, modular kitchens, sofas, dining tables, TV units and more — all custom-made to size.",
};

export default async function ProductsPage() {
  const categories = await getCategories();
  return (
    <>
      <PageHeader
        eyebrow="Products"
        title="Custom furniture, built to size"
        text="Every design below can be changed — size, material, colour and finish. Don't see what you want? Send us a photo."
      />
      <section className="container-x mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((c, i) => <CategoryCard key={c.slug} category={c} index={i} />)}
      </section>
    </>
  );
}
