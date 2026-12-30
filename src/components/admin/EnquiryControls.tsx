"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { Trash2 } from "lucide-react";
import { deleteEnquiryAction, setEnquiryStatus } from "@/app/admin/actions";
import type { EnquiryStatus } from "@/lib/store";

const STATUSES: { value: EnquiryStatus; label: string }[] = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "quoted", label: "Quoted" },
  { value: "won", label: "Won" },
  { value: "lost", label: "Lost" },
];

export function EnquiryControls({ id, status, name }: { id: string; status: EnquiryStatus; name: string }) {
  const router = useRouter();
  const [pending, start] = useTransition();

  return (
    <div className={`flex items-center gap-2 ${pending ? "opacity-60" : ""}`}>
      <select
        value={status}
        disabled={pending}
        aria-label={`Status for ${name}`}
        onChange={(e) => {
          const next = e.target.value as EnquiryStatus;
          start(async () => {
            const r = await setEnquiryStatus(id, next);
            if (!r.ok) alert(r.error);
            router.refresh();
          });
        }}
        className="rounded-full border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium outline-none focus:border-wood focus:ring-2 focus:ring-wood/20"
      >
        {STATUSES.map((s) => (
          <option key={s.value} value={s.value}>{s.label}</option>
        ))}
      </select>
      <button
        type="button"
        disabled={pending}
        aria-label={`Delete enquiry from ${name}`}
        title="Delete enquiry"
        onClick={() => {
          if (!confirm(`Delete enquiry from "${name}"? This cannot be undone.`)) return;
          start(async () => {
            const r = await deleteEnquiryAction(id);
            if (!r.ok) alert(r.error);
            router.refresh();
          });
        }}
        className="rounded-full p-2 text-red-600 hover:bg-red-50 disabled:opacity-40"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </div>
  );
}
