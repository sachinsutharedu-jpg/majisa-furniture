"use client";

import { useState } from "react";
import { CheckCircle2, Paperclip, X } from "lucide-react";
import { ALLOWED_FILE_TYPES, MAX_FILES, MAX_TOTAL_BYTES } from "@/lib/schemas";
import { WhatsAppLink } from "./WhatsAppButton";

type Mode = "piece" | "full_home";

const ROOMS = ["Kitchen", "Master Bedroom", "Bedroom 2", "Bedroom 3", "Kids Room", "Living Room", "Dining", "Pooja Room", "Study", "Balcony"];
const BUDGETS_PIECE = ["Under ₹25,000", "₹25,000 – ₹50,000", "₹50,000 – ₹1 Lakh", "Above ₹1 Lakh", "Not sure"];
const BUDGETS_HOME = ["Under ₹3 Lakh", "₹3 – 6 Lakh", "₹6 – 10 Lakh", "₹10 – 20 Lakh", "Above ₹20 Lakh", "Not sure"];

/** Shrink phone photos (often 3–6 MB) to ~200–400 KB before upload. PDFs are sent as-is. */
async function compressImage(file: File, maxSide = 1600): Promise<File> {
  if (!file.type.startsWith("image/")) return file;
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", 0.8));
  if (!blob || blob.size >= file.size) return file;
  return new File([blob], file.name.replace(/\.\w+$/, "") + ".jpg", { type: "image/jpeg" });
}

const kb = (n: number) => (n > 1024 * 1024 ? `${(n / 1024 / 1024).toFixed(1)} MB` : `${Math.ceil(n / 1024)} KB`);

export function QuoteForm({ initialType = "piece", initialItem = "" }: { initialType?: Mode; initialItem?: string }) {
  const [mode, setMode] = useState<Mode>(initialType);
  const [files, setFiles] = useState<File[]>([]);
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const totalBytes = files.reduce((s, f) => s + f.size, 0);

  async function onPickFiles(e: React.ChangeEvent<HTMLInputElement>) {
    setError("");
    const picked = Array.from(e.target.files ?? []);
    e.target.value = "";
    const bad = picked.find((f) => !ALLOWED_FILE_TYPES.includes(f.type));
    if (bad) return setError(`"${bad.name}" is not supported. Use JPG, PNG, WEBP or PDF.`);
    const next = [...files, ...(await Promise.all(picked.map((f) => compressImage(f))))].slice(0, MAX_FILES);
    if (next.reduce((s, f) => s + f.size, 0) > MAX_TOTAL_BYTES) return setError("Attachments are too large (max 4 MB total). Try fewer files or send them on WhatsApp.");
    setFiles(next);
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    setFieldErrors({});
    const data = new FormData(e.currentTarget);
    data.set("type", mode);
    files.forEach((f) => data.append("files", f));

    try {
      const res = await fetch("/api/enquiry", { method: "POST", body: data });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (json.fieldErrors) setFieldErrors(json.fieldErrors);
        throw new Error(json.error ?? "Something went wrong. Please try again or contact us on WhatsApp.");
      }
      setStatus("done");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "done") {
    return (
      <div className="rounded-3xl glass bg-white/80 p-10 text-center">
        <CheckCircle2 className="mx-auto h-14 w-14 text-wood" />
        <h2 className="mt-4 font-serif text-3xl">Thank you!</h2>
        <p className="mx-auto mt-2 max-w-md text-muted">We&apos;ve received your requirements and will call you within one working day. Want a faster reply?</p>
        <div className="mt-6 flex justify-center"><WhatsAppLink message="Hi, I just sent an enquiry on your website." /></div>
      </div>
    );
  }

  const err = (name: string) => fieldErrors[name] && <p className="mt-1 text-xs text-red-600">{fieldErrors[name]}</p>;

  return (
    <form onSubmit={onSubmit} className="rounded-3xl glass bg-white/80 p-6 sm:p-10" noValidate>
      {/* Mode switch */}
      <div className="grid grid-cols-2 gap-2 rounded-full bg-sand p-1" role="tablist">
        {([["piece", "Single furniture piece"], ["full_home", "Full flat / home"]] as const).map(([m, label]) => (
          <button
            key={m}
            type="button"
            role="tab"
            aria-selected={mode === m}
            onClick={() => setMode(m)}
            className={`rounded-full px-3 py-2.5 text-sm font-semibold transition-colors ${mode === m ? "bg-wood text-white" : "text-muted hover:text-ink"}`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Honeypot: hidden from people, bots fill it */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <div><label className="label" htmlFor="name">Your name *</label><input id="name" name="name" className="field" required autoComplete="name" />{err("name")}</div>
        <div><label className="label" htmlFor="phone">Phone / WhatsApp *</label><input id="phone" name="phone" type="tel" className="field" required autoComplete="tel" />{err("phone")}</div>
        <div><label className="label" htmlFor="email">Email</label><input id="email" name="email" type="email" className="field" autoComplete="email" />{err("email")}</div>
        <div><label className="label" htmlFor="city">City / Area *</label><input id="city" name="city" className="field" required />{err("city")}</div>
      </div>

      {mode === "piece" ? (
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <div><label className="label" htmlFor="furnitureType">What do you need? *</label><input id="furnitureType" name="furnitureType" className="field" defaultValue={initialItem} placeholder="e.g. King bed with storage" required />{err("furnitureType")}</div>
          <div><label className="label" htmlFor="dimensions">Size / dimensions</label><input id="dimensions" name="dimensions" className="field" placeholder="e.g. Wall is 10 ft × 9 ft" /></div>
          <div><label className="label" htmlFor="material">Preferred material</label>
            <select id="material" name="material" className="field" defaultValue="">
              <option value="">Not sure / suggest one</option>
              <option>Plywood + Laminate</option><option>Plywood + Veneer</option><option>Acrylic / PU finish</option><option>Solid Sheesham</option><option>Solid Teak</option>
            </select>
          </div>
          <div><label className="label" htmlFor="budget">Budget</label>
            <select id="budget" name="budget" className="field" defaultValue="">
              <option value="">Select</option>{BUDGETS_PIECE.map((b) => <option key={b}>{b}</option>)}
            </select>
          </div>
        </div>
      ) : (
        <>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div><label className="label" htmlFor="propertyType">Property type *</label>
              <select id="propertyType" name="propertyType" className="field" defaultValue="" required>
                <option value="" disabled>Select</option>
                {["1BHK Flat", "2BHK Flat", "3BHK Flat", "4BHK+ Flat", "Independent House / Villa", "Office / Shop"].map((p) => <option key={p}>{p}</option>)}
              </select>{err("propertyType")}
            </div>
            <div><label className="label" htmlFor="budget">Approx. budget</label>
              <select id="budget" name="budget" className="field" defaultValue="">
                <option value="">Select</option>{BUDGETS_HOME.map((b) => <option key={b}>{b}</option>)}
              </select>
            </div>
            <div><label className="label" htmlFor="possession">Possession status</label>
              <select id="possession" name="possession" className="field" defaultValue="">
                <option value="">Select</option><option>Already have keys</option><option>Within 3 months</option><option>Under construction</option><option>Renovating existing home</option>
              </select>
            </div>
            <div><label className="label" htmlFor="timeline">When do you need it?</label>
              <select id="timeline" name="timeline" className="field" defaultValue="">
                <option value="">Select</option><option>As soon as possible</option><option>1–2 months</option><option>3–6 months</option><option>Just exploring</option>
              </select>
            </div>
          </div>
          <fieldset className="mt-5">
            <legend className="label">Rooms to furnish</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {ROOMS.map((r) => (
                <label key={r} className="cursor-pointer">
                  <input type="checkbox" name="rooms" value={r} className="peer sr-only" />
                  <span className="inline-block rounded-full border border-line px-3 py-1.5 text-sm peer-checked:border-wood peer-checked:bg-wood peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-wood/40">{r}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </>
      )}

      <div className="mt-5">
        <label className="label" htmlFor="message">Anything else?</label>
        <textarea id="message" name="message" rows={4} className="field" placeholder="Design ideas, colours, special requirements…" />
      </div>

      {/* Files */}
      <div className="mt-5">
        <p className="label">{mode === "piece" ? "Reference photos or sketch" : "Floor plan or site photos"} <span className="font-normal text-muted">(optional, up to {MAX_FILES})</span></p>
        <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border-2 border-dashed border-line px-4 py-6 text-sm text-muted hover:border-wood hover:text-wood">
          <Paperclip className="h-4 w-4" /> Add photos or PDF
          <input type="file" multiple accept={ALLOWED_FILE_TYPES.join(",")} onChange={onPickFiles} className="sr-only" disabled={files.length >= MAX_FILES} />
        </label>
        {files.length > 0 && (
          <ul className="mt-3 space-y-2">
            {files.map((f, i) => (
              <li key={`${f.name}-${i}`} className="flex items-center justify-between rounded-lg bg-sand/60 px-3 py-2 text-sm">
                <span className="truncate">{f.name} <span className="text-muted">· {kb(f.size)}</span></span>
                <button type="button" onClick={() => setFiles(files.filter((_, j) => j !== i))} aria-label={`Remove ${f.name}`}><X className="h-4 w-4" /></button>
              </li>
            ))}
            <li className="text-xs text-muted">Total {kb(totalBytes)} of 4 MB</li>
          </ul>
        )}
      </div>

      {error && <p className="mt-5 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">{error}</p>}

      <button type="submit" className="btn-primary mt-8 w-full py-3 text-base" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Get My Free Quote"}
      </button>
      <p className="mt-3 text-center text-xs text-muted">We&apos;ll only use your details to reply to this enquiry.</p>
    </form>
  );
}
