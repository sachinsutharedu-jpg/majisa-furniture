import { notFound } from "next/navigation";
import { allCategories } from "@/lib/data";
import { CategoryForm } from "@/components/admin/forms";

export const metadata = { title: "Edit category" };

export default async function EditCategory({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const cat = (await allCategories()).find((c) => c.id === id);
  if (!cat) notFound();
  return (
    <div>
      <h1 className="mb-6 font-serif text-3xl font-bold text-wood-dark">Edit: {cat.name}</h1>
      <CategoryForm initial={cat} />
    </div>
  );
}
