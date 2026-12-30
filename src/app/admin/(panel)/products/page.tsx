import Link from "next/link";
import { Plus } from "lucide-react";
import { allCategories, allProducts } from "@/lib/data";
import { RowControls } from "@/components/admin/ui";
import { deleteProduct } from "../../actions";

export const metadata = { title: "Products" };

type Props = { searchParams: Promise<{ category?: string }> };

export default async function ProductsAdmin({ searchParams }: Props) {
  const { category } = await searchParams;
  const [cats, all] = await Promise.all([allCategories(), allProducts()]);
  const catName = new Map(cats.map((c) => [c.id, c.name]));
  const prods = category ? all.filter((p) => p.categoryId === category) : all;
  const ids = prods.map((p) => p.id);
  const chip = (active: boolean) => `rounded-full px-3 py-1.5 text-sm ${active ? "bg-wood text-white" : "bg-white text-stone-700 ring-1 ring-stone-200 hover:bg-stone-100"}`;

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-serif text-3xl font-bold text-wood-dark">Products</h1>
          <p className="text-sm text-stone-500">★ = shown on the home page. 👁 = visible on the website.</p>
        </div>
        <Link href="/admin/products/new" className="inline-flex items-center gap-2 rounded-full bg-wood px-5 py-2.5 text-sm font-semibold text-white hover:bg-wood-dark"><Plus className="h-4 w-4" /> Add product</Link>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        <Link href="/admin/products" className={chip(!category)}>All ({all.length})</Link>
        {cats.map((c) => (
          <Link key={c.id} href={`/admin/products?category=${c.id}`} className={chip(category === c.id)}>
            {c.name} ({all.filter((p) => p.categoryId === c.id).length})
          </Link>
        ))}
      </div>

      <ul className="divide-y divide-stone-200 overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
        {prods.map((p, i) => (
          <li key={p.id} className={`flex flex-wrap items-center gap-4 p-3 sm:flex-nowrap ${p.visible ? "" : "bg-stone-50 opacity-70"}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {p.images[0] ? <img src={p.images[0].src} alt="" className="h-14 w-20 shrink-0 rounded-lg object-cover" /> : <div className="flex h-14 w-20 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-[10px] text-amber-700">No photo</div>}
            <div className="min-w-0 flex-1">
              <Link href={`/admin/products/${p.id}`} className="font-medium hover:text-wood">{p.name}</Link>
              <p className="truncate text-xs text-stone-500">
                {catName.get(p.categoryId) ?? "No category"} · {p.images.length} photo{p.images.length === 1 ? "" : "s"}{p.visible ? "" : " · hidden"}
              </p>
            </div>
            <RowControls kind="product" id={p.id} ids={ids} index={i} visible={p.visible} featured={p.featured} editHref={`/admin/products/${p.id}`} onDelete={deleteProduct} deleteLabel={p.name} />
          </li>
        ))}
        {prods.length === 0 && <li className="p-8 text-center text-sm text-stone-500">No products here yet.</li>}
      </ul>
    </div>
  );
}
