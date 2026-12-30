import { notFound } from "next/navigation";
import { allCategories, allProducts } from "@/lib/data";
import { ProductForm } from "@/components/admin/forms";

export const metadata = { title: "Edit product" };

export default async function EditProduct({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [cats, prods] = await Promise.all([allCategories(), allProducts()]);
  const product = prods.find((p) => p.id === id);
  if (!product) notFound();
  return (
    <div>
      <h1 className="mb-6 font-serif text-3xl font-bold text-wood-dark">Edit: {product.name}</h1>
      <ProductForm initial={product} categories={cats.map((c) => ({ id: c.id, name: c.name, slug: c.slug }))} />
    </div>
  );
}
