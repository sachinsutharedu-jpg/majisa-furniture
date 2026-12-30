"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { ArrowDown, ArrowUp, Eye, EyeOff, Pencil, Star, Trash2 } from "lucide-react";
import { reorder, toggleFlag, type ActionResult } from "@/app/admin/actions";
import type { Kind } from "@/lib/store";

/* ---------- Form building blocks ---------- */
export function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-stone-800">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-stone-500">{hint}</span>}
    </label>
  );
}

export const inputCls = "w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm outline-none focus:border-wood focus:ring-2 focus:ring-wood/20";

export function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <label className="inline-flex cursor-pointer items-center gap-2 text-sm">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 rounded-full transition-colors ${checked ? "bg-wood" : "bg-stone-300"}`}
      >
        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${checked ? "left-[22px]" : "left-0.5"}`} />
      </button>
      {label}
    </label>
  );
}

/** "one per line" text area ↔ string[] */
export function LinesField({ value, onChange, placeholder }: { value: string[]; onChange: (v: string[]) => void; placeholder?: string }) {
  return (
    <textarea
      rows={3}
      className={inputCls}
      placeholder={placeholder}
      defaultValue={value.join("\n")}
      onChange={(e) => onChange(e.target.value.split("\n").map((s) => s.trim()).filter(Boolean))}
    />
  );
}

export function Card({ title, children, actions }: { title?: string; children: React.ReactNode; actions?: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6">
      {(title || actions) && (
        <div className="mb-4 flex items-center justify-between gap-3">
          {title && <h2 className="font-semibold text-stone-900">{title}</h2>}
          {actions}
        </div>
      )}
      {children}
    </section>
  );
}

/* ---------- Row controls in lists ---------- */
function useAct() {
  const router = useRouter();
  const [pending, start] = useTransition();
  const run = (fn: () => Promise<ActionResult>) =>
    start(async () => {
      const r = await fn();
      if (!r.ok) alert(r.error);
      router.refresh();
    });
  return { pending, run };
}

export function RowControls({
  kind,
  id,
  ids,
  index,
  visible,
  featured,
  editHref,
  onDelete,
  deleteLabel,
}: {
  kind: Kind;
  id: string;
  ids: string[];
  index: number;
  visible: boolean;
  featured?: boolean;
  editHref: string;
  onDelete: (id: string) => Promise<ActionResult>;
  deleteLabel: string;
}) {
  const { pending, run } = useAct();
  const swap = (d: -1 | 1) => {
    const next = [...ids];
    [next[index], next[index + d]] = [next[index + d], next[index]];
    run(() => reorder(kind, next));
  };
  const btn = "rounded-lg p-2 text-stone-600 hover:bg-stone-100 disabled:opacity-30";
  return (
    <div className={`flex items-center gap-0.5 ${pending ? "pointer-events-none opacity-50" : ""}`}>
      <button className={btn} disabled={index === 0} onClick={() => swap(-1)} title="Move up" aria-label="Move up"><ArrowUp className="h-4 w-4" /></button>
      <button className={btn} disabled={index === ids.length - 1} onClick={() => swap(1)} title="Move down" aria-label="Move down"><ArrowDown className="h-4 w-4" /></button>
      {featured !== undefined && (
        <button className={btn} onClick={() => run(() => toggleFlag(kind, id, "featured"))} title={featured ? "Featured on home page (click to remove)" : "Feature on home page"} aria-label="Toggle featured">
          <Star className={`h-4 w-4 ${featured ? "fill-accent text-accent" : ""}`} />
        </button>
      )}
      <button className={btn} onClick={() => run(() => toggleFlag(kind, id, "visible"))} title={visible ? "Visible on website (click to hide)" : "Hidden (click to show)"} aria-label="Toggle visible">
        {visible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4 text-red-500" />}
      </button>
      <Link href={editHref} className={btn} title="Edit" aria-label="Edit"><Pencil className="h-4 w-4" /></Link>
      <button
        className={`${btn} text-red-600 hover:bg-red-50`}
        onClick={() => confirm(`Delete "${deleteLabel}"? This cannot be undone.`) && run(() => onDelete(id))}
        title="Delete"
        aria-label="Delete"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </div>
  );
}
