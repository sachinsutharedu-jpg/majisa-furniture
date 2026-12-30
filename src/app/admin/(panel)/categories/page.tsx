import Link from "next/link";
import { Plus } from "lucide-react";
import { allCategories, allProducts } from "@/lib/data";
import { RowControls } from "@/components/admin/ui";
import { deleteCategory } from "../../actions";

export const metadata = { title: "Categories" };

export default async function CategoriesAdmin() {
  const [cats, prods] = await Promise.all([allCategories(), allProducts()]);
  const ids = cats.map((c) => c.id);
  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-serif text-3xl font-bold text-wood-dark">Categories</h1>
          <p className="text-sm text-stone-500">Use the arrows to change the order shown on the website.</p>
        </div>
        <Link href="/admin/categories/new" className="inline-flex items-center gap-2 rounded-full bg-wood px-5 py-2.5 text-sm font-semibold text-white hover:bg-wood-dark"><Plus className="h-4 w-4" /> Add category</Link>
      </div>
      <ul className="divide-y divide-stone-200 overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
        {cats.map((c, i) => (
          <li key={c.id} className={`flex flex-wrap items-center gap-4 p-3 sm:flex-nowrap ${c.visible ? "" : "bg-stone-50 opacity-70"}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {c.image ? <img src={c.image.src} alt="" className="h-14 w-20 shrink-0 rounded-lg object-cover" /> : <div className="h-14 w-20 shrink-0 rounded-lg bg-stone-100" />}
            <div className="min-w-0 flex-1">
              <Link href={`/admin/categories/${c.id}`} className="font-medium hover:text-wood">{c.name}</Link>
              <p className="truncate text-xs text-stone-500">{prods.filter((p) => p.categoryId === c.id).length} products · /products/{c.slug}{c.visible ? "" : " · hidden"}</p>
            </div>
            <RowControls kind="category" id={c.id} ids={ids} index={i} visible={c.visible} editHref={`/admin/categories/${c.id}`} onDelete={deleteCategory} deleteLabel={c.name} />
          </li>
        ))}
        {cats.length === 0 && <li className="p-8 text-center text-sm text-stone-500">No categories yet.</li>}
      </ul>
    </div>
  );
}
