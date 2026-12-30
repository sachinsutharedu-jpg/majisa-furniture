import Link from "next/link";
import { allCategories } from "@/lib/data";
import { ProductForm } from "@/components/admin/forms";

export const metadata = { title: "New product" };

export default async function NewProduct() {
  const cats = await allCategories();
  return (
    <div>
      <h1 className="mb-6 font-serif text-3xl font-bold text-wood-dark">New product</h1>
      {cats.length ? (
        <ProductForm categories={cats.map((c) => ({ id: c.id, name: c.name, slug: c.slug }))} />
      ) : (
        <p className="rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
          Create a <Link href="/admin/categories/new" className="font-semibold underline">category</Link> first.
        </p>
      )}
    </div>
  );
}
