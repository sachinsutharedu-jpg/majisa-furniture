"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ImagePlus, Loader2, Trash2 } from "lucide-react";
import { compressImage } from "@/lib/compress";
import type { Img } from "@/content/types";

type Props = {
  value: Img[];
  onChange: (next: Img[]) => void;
  /** used for file names in Drive + default photo description */
  label: string;
  max?: number;
};

/** Upload photos to Google Drive, reorder them, describe them, remove them. */
export function ImageField({ value, onChange, label, max = 12 }: Props) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState("");

  async function upload(files: FileList | null) {
    if (!files?.length) return;
    setError("");
    const list = Array.from(files).slice(0, max - value.length);
    let current = value;
    for (const [i, f] of list.entries()) {
      setBusy(`Uploading ${i + 1} of ${list.length}…`);
      try {
        if (!/^image\/(jpeg|png|webp)$/.test(f.type)) throw new Error(`"${f.name}" is not a JPG, PNG or WEBP photo.`);
        const small = await compressImage(f, 2000, 0.85);
        const body = new FormData();
        body.append("file", small);
        body.append("label", label);
        const res = await fetch("/api/admin/upload", { method: "POST", body });
        const json = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(json.error ?? "Upload failed.");
        current = [...current, { src: json.src, alt: label }];
        onChange(current);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Upload failed.");
        break;
      }
    }
    setBusy(null);
    if (input.current) input.current.value = "";
  }

  const move = (i: number, d: -1 | 1) => {
    const next = [...value];
    [next[i], next[i + d]] = [next[i + d], next[i]];
    onChange(next);
  };

  return (
    <div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {value.map((img, i) => (
          <div key={img.src} className="overflow-hidden rounded-xl border border-stone-200 bg-white">
            <div className="relative aspect-[4/3] bg-stone-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img.src} alt={img.alt} className="h-full w-full object-cover" />
              {i === 0 && max > 1 && <span className="absolute top-2 left-2 rounded-full bg-wood px-2 py-0.5 text-[11px] font-semibold text-white">Main photo</span>}
            </div>
            <div className="space-y-2 p-2">
              <input
                value={img.alt}
                onChange={(e) => onChange(value.map((x, j) => (j === i ? { ...x, alt: e.target.value } : x)))}
                placeholder="Describe the photo"
                className="w-full rounded-md border border-stone-200 px-2 py-1 text-xs"
                aria-label="Photo description"
              />
              <div className="flex items-center justify-between">
                <div className="flex gap-1">
                  <button type="button" disabled={i === 0} onClick={() => move(i, -1)} className="rounded p-1 hover:bg-stone-100 disabled:opacity-30" aria-label="Move left"><ArrowLeft className="h-4 w-4" /></button>
                  <button type="button" disabled={i === value.length - 1} onClick={() => move(i, 1)} className="rounded p-1 hover:bg-stone-100 disabled:opacity-30" aria-label="Move right"><ArrowRight className="h-4 w-4" /></button>
                </div>
                <button type="button" onClick={() => onChange(value.filter((_, j) => j !== i))} className="rounded p-1 text-red-600 hover:bg-red-50" aria-label="Remove photo"><Trash2 className="h-4 w-4" /></button>
              </div>
            </div>
          </div>
        ))}

        {value.length < max && (
          <button
            type="button"
            onClick={() => input.current?.click()}
            disabled={!!busy}
            className="flex aspect-[4/3] flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-stone-300 text-sm text-stone-500 hover:border-wood hover:text-wood disabled:opacity-60"
          >
            {busy ? <Loader2 className="h-6 w-6 animate-spin" /> : <ImagePlus className="h-6 w-6" />}
            {busy ?? (max === 1 ? "Upload photo" : "Add photos")}
          </button>
        )}
      </div>
      <input ref={input} type="file" accept="image/jpeg,image/png,image/webp" multiple={max > 1} className="hidden" onChange={(e) => upload(e.target.files)} />
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
    </div>
  );
}
