"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { ArrowDown, ArrowUp, Loader2, Plus, Trash2 } from "lucide-react";
import { saveCategory, saveProduct, saveProject, type ActionResult } from "@/app/admin/actions";
import { slugify } from "@/lib/slug";
import type { CategoryRec, ProductRec, ProjectRec } from "@/content/types";
import { ImageField } from "./ImageField";
import { Card, Field, LinesField, Toggle, inputCls } from "./ui";

/* ---------- shared save bar ---------- */
function useSave(backHref: string) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [error, setError] = useState("");
  const save = (fn: () => Promise<ActionResult>) =>
    start(async () => {
      setError("");
      const r = await fn();
      if (!r.ok) return setError(r.error);
      router.push(backHref);
      router.refresh();
    });
  return { pending, error, save };
}

function SaveBar({ pending, error, backHref }: { pending: boolean; error: string; backHref: string }) {
  return (
    <div className="sticky bottom-0 z-10 -mx-4 mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-stone-200 bg-stone-50/95 px-4 py-4 backdrop-blur sm:-mx-8 sm:px-8">
      {error && <p className="mr-auto text-sm text-red-600" role="alert">{error}</p>}
      <Link href={backHref} className="rounded-full px-5 py-2.5 text-sm font-semibold text-stone-600 hover:bg-stone-200">Cancel</Link>
      <button type="submit" disabled={pending} className="inline-flex items-center gap-2 rounded-full bg-wood px-6 py-2.5 text-sm font-semibold text-white hover:bg-wood-dark disabled:opacity-60">
        {pending && <Loader2 className="h-4 w-4 animate-spin" />} {pending ? "Saving…" : "Save & publish"}
      </button>
    </div>
  );
}

function SlugField({ value, onChange, base, prefix }: { value: string; onChange: (v: string) => void; base: string; prefix: string }) {
  return (
    <Field label="Web address" hint={`${prefix}${value || slugify(base) || "…"} — leave empty to create it from the name`}>
      <input className={inputCls} value={value} placeholder={slugify(base)} onChange={(e) => onChange(slugify(e.target.value))} />
    </Field>
  );
}

/* ---------- Category ---------- */
export function CategoryForm({ initial }: { initial?: CategoryRec & { id: string } }) {
  const [d, setD] = useState<CategoryRec>(initial ?? { slug: "", name: "", blurb: "", image: null, visible: true });
  const { pending, error, save } = useSave("/admin/categories");
  const set = <K extends keyof CategoryRec>(k: K, v: CategoryRec[K]) => setD((x) => ({ ...x, [k]: v }));

  return (
    <form onSubmit={(e) => { e.preventDefault(); save(() => saveCategory({ ...d, id: initial?.id })); }} className="space-y-6">
      <Card title="Details">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Category name *"><input className={inputCls} value={d.name} onChange={(e) => set("name", e.target.value)} placeholder="e.g. Beds" required /></Field>
          <SlugField value={d.slug} onChange={(v) => set("slug", v)} base={d.name} prefix="/products/" />
          <div className="sm:col-span-2">
            <Field label="Short description" hint="Shown under the name, e.g. “King, queen, storage and hydraulic beds”">
              <input className={inputCls} value={d.blurb} onChange={(e) => set("blurb", e.target.value)} />
            </Field>
          </div>
          <Toggle checked={d.visible} onChange={(v) => set("visible", v)} label="Show on website" />
        </div>
      </Card>
      <Card title="Cover photo">
        <ImageField value={d.image ? [d.image] : []} onChange={(v) => set("image", v[0] ?? null)} label={d.name || "category"} max={1} />
      </Card>
      <SaveBar pending={pending} error={error} backHref="/admin/categories" />
    </form>
  );
}

/* ---------- Product ---------- */
export function ProductForm({ initial, categories }: { initial?: ProductRec & { id: string }; categories: { id: string; name: string; slug: string }[] }) {
  const [d, setD] = useState<ProductRec>(
    initial ?? { slug: "", categoryId: categories[0]?.id ?? "", name: "", summary: "", description: "", images: [], materials: [], sizes: [], features: [], featured: false, visible: true },
  );
  const { pending, error, save } = useSave("/admin/products");
  const set = <K extends keyof ProductRec>(k: K, v: ProductRec[K]) => setD((x) => ({ ...x, [k]: v }));
  const catSlug = categories.find((c) => c.id === d.categoryId)?.slug ?? "category";

  return (
    <form onSubmit={(e) => { e.preventDefault(); save(() => saveProduct({ ...d, id: initial?.id })); }} className="space-y-6">
      <Card title="Photos">
        <ImageField value={d.images} onChange={(v) => set("images", v)} label={d.name || "product"} max={12} />
        {d.images.length === 0 && <p className="mt-2 text-xs text-amber-700">Products without photos are not shown on the website.</p>}
      </Card>
      <Card title="Details">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Product name *"><input className={inputCls} value={d.name} onChange={(e) => set("name", e.target.value)} placeholder="e.g. King Hydraulic Storage Bed" required /></Field>
          <Field label="Category *">
            <select className={inputCls} value={d.categoryId} onChange={(e) => set("categoryId", e.target.value)} required>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </Field>
          <div className="sm:col-span-2">
            <Field label="Short summary" hint="One line shown on the product card"><input className={inputCls} value={d.summary} onChange={(e) => set("summary", e.target.value)} /></Field>
          </div>
          <div className="sm:col-span-2">
            <Field label="Full description"><textarea rows={4} className={inputCls} value={d.description} onChange={(e) => set("description", e.target.value)} /></Field>
          </div>
          <SlugField value={d.slug} onChange={(v) => set("slug", v)} base={d.name} prefix={`/products/${catSlug}/`} />
        </div>
      </Card>
      <Card title="Specifications">
        <div className="grid gap-5 sm:grid-cols-3">
          <Field label="Materials" hint="One per line"><LinesField value={d.materials} onChange={(v) => set("materials", v)} placeholder={"Plywood (BWR)\nLaminate"} /></Field>
          <Field label="Sizes" hint="One per line (optional)"><LinesField value={d.sizes} onChange={(v) => set("sizes", v)} placeholder={"King 72×78 in\nCustom"} /></Field>
          <Field label="Key features" hint="One per line (optional)"><LinesField value={d.features} onChange={(v) => set("features", v)} placeholder={"Soft-close\nLoft storage"} /></Field>
        </div>
      </Card>
      <Card title="Display">
        <div className="flex flex-wrap gap-8">
          <Toggle checked={d.visible} onChange={(v) => set("visible", v)} label="Show on website" />
          <Toggle checked={d.featured} onChange={(v) => set("featured", v)} label="Feature on home page" />
        </div>
      </Card>
      <SaveBar pending={pending} error={error} backHref="/admin/products" />
    </form>
  );
}

/* ---------- Project ---------- */
export function ProjectForm({ initial }: { initial?: ProjectRec & { id: string } }) {
  const [d, setD] = useState<ProjectRec>(
    initial ?? { slug: "", title: "", location: "", propertyType: "", year: String(new Date().getFullYear()), summary: "", cover: null, rooms: [{ name: "Living Room", note: "", images: [] }], featured: true, visible: true },
  );
  const { pending, error, save } = useSave("/admin/projects");
  const set = <K extends keyof ProjectRec>(k: K, v: ProjectRec[K]) => setD((x) => ({ ...x, [k]: v }));
  const setRoom = (i: number, patch: Partial<ProjectRec["rooms"][number]>) => set("rooms", d.rooms.map((r, j) => (j === i ? { ...r, ...patch } : r)));
  const moveRoom = (i: number, dir: -1 | 1) => {
    const next = [...d.rooms];
    [next[i], next[i + dir]] = [next[i + dir], next[i]];
    set("rooms", next);
  };

  return (
    <form onSubmit={(e) => { e.preventDefault(); save(() => saveProject({ ...d, id: initial?.id })); }} className="space-y-6">
      <Card title="Details">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Project title *"><input className={inputCls} value={d.title} onChange={(e) => set("title", e.target.value)} placeholder="e.g. Modern 3BHK Flat Interior" required /></Field>
          <Field label="Property type *"><input className={inputCls} value={d.propertyType} onChange={(e) => set("propertyType", e.target.value)} placeholder="e.g. 3BHK Flat" required /></Field>
          <Field label="Location"><input className={inputCls} value={d.location} onChange={(e) => set("location", e.target.value)} placeholder="e.g. Gota, Ahmedabad" /></Field>
          <Field label="Year"><input className={inputCls} value={d.year} onChange={(e) => set("year", e.target.value)} placeholder="2026" /></Field>
          <div className="sm:col-span-2">
            <Field label="Summary"><textarea rows={3} className={inputCls} value={d.summary} onChange={(e) => set("summary", e.target.value)} placeholder="What did you make for this home?" /></Field>
          </div>
          <SlugField value={d.slug} onChange={(v) => set("slug", v)} base={d.title} prefix="/projects/" />
        </div>
      </Card>

      <Card title="Cover photo">
        <ImageField value={d.cover ? [d.cover] : []} onChange={(v) => set("cover", v[0] ?? null)} label={d.title || "project"} max={1} />
        <p className="mt-2 text-xs text-stone-500">Shown on the projects list. If empty, the first room photo is used.</p>
      </Card>

      <Card
        title="Rooms & photos"
        actions={
          <button type="button" onClick={() => set("rooms", [...d.rooms, { name: "", note: "", images: [] }])} className="inline-flex items-center gap-1 rounded-full bg-stone-100 px-3 py-1.5 text-sm font-medium hover:bg-stone-200">
            <Plus className="h-4 w-4" /> Add room
          </button>
        }
      >
        <div className="space-y-5">
          {d.rooms.map((room, i) => (
            <div key={i} className="rounded-xl border border-stone-200 p-4">
              <div className="mb-3 flex flex-wrap items-end gap-3">
                <div className="min-w-[180px] flex-1"><Field label="Room name"><input className={inputCls} value={room.name} onChange={(e) => setRoom(i, { name: e.target.value })} placeholder="e.g. Kitchen" /></Field></div>
                <div className="min-w-[220px] flex-[2]"><Field label="Note (optional)"><input className={inputCls} value={room.note} onChange={(e) => setRoom(i, { note: e.target.value })} /></Field></div>
                <div className="flex gap-1">
                  <button type="button" disabled={i === 0} onClick={() => moveRoom(i, -1)} className="rounded-lg p-2 hover:bg-stone-100 disabled:opacity-30" aria-label="Move room up"><ArrowUp className="h-4 w-4" /></button>
                  <button type="button" disabled={i === d.rooms.length - 1} onClick={() => moveRoom(i, 1)} className="rounded-lg p-2 hover:bg-stone-100 disabled:opacity-30" aria-label="Move room down"><ArrowDown className="h-4 w-4" /></button>
                  <button type="button" onClick={() => confirm("Remove this room and its photos?") && set("rooms", d.rooms.filter((_, j) => j !== i))} className="rounded-lg p-2 text-red-600 hover:bg-red-50" aria-label="Remove room"><Trash2 className="h-4 w-4" /></button>
                </div>
              </div>
              <ImageField value={room.images} onChange={(v) => setRoom(i, { images: v })} label={`${d.title} ${room.name}`.trim() || "room"} max={12} />
            </div>
          ))}
          {d.rooms.length === 0 && <p className="text-sm text-stone-500">No rooms yet — click “Add room”.</p>}
        </div>
      </Card>

      <Card title="Display">
        <div className="flex flex-wrap gap-8">
          <Toggle checked={d.visible} onChange={(v) => set("visible", v)} label="Show on website" />
          <Toggle checked={d.featured} onChange={(v) => set("featured", v)} label="Show on home page" />
        </div>
      </Card>
      <SaveBar pending={pending} error={error} backHref="/admin/projects" />
    </form>
  );
}
