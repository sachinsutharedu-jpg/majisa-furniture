import Link from "next/link";
import { Mail, MapPin, MessageCircle, Paperclip, Phone } from "lucide-react";
import { listEnquiries, type EnquiryRecord, type EnquiryStatus } from "@/lib/store";
import { whatsappToCustomer } from "@/lib/whatsapp";
import { site } from "@/lib/site";
import { EnquiryControls } from "@/components/admin/EnquiryControls";

export const metadata = { title: "Enquiries" };

type Props = { searchParams: Promise<{ status?: string }> };

const STATUS_BADGE: Record<EnquiryStatus, string> = {
  new: "bg-amber-100 text-amber-800",
  contacted: "bg-blue-100 text-blue-800",
  quoted: "bg-purple-100 text-purple-800",
  won: "bg-green-100 text-green-800",
  lost: "bg-stone-200 text-stone-700",
};

const FILTERS: { key: string; label: string }[] = [
  { key: "", label: "All" },
  { key: "new", label: "New" },
  { key: "contacted", label: "Contacted" },
  { key: "quoted", label: "Quoted" },
  { key: "won", label: "Won" },
  { key: "lost", label: "Lost" },
];

function detailEntries(e: EnquiryRecord): [string, string][] {
  const d = e.details ?? {};
  const list: [string, unknown][] =
    e.type === "piece"
      ? [
          ["Furniture", d.furnitureType],
          ["Dimensions", d.dimensions],
          ["Material", d.material],
          ["Budget", d.budget],
        ]
      : [
          ["Property", d.propertyType],
          ["Rooms", Array.isArray(d.rooms) ? d.rooms.join(", ") : d.rooms],
          ["Budget", d.budget],
          ["Possession", d.possession],
          ["Timeline", d.timeline],
        ];
  return list
    .map(([k, v]) => [k, typeof v === "string" ? v.trim() : ""] as [string, string])
    .filter(([, v]) => Boolean(v));
}

function formatDate(iso: string) {
  try {
    return new Date(iso).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });
  } catch {
    return iso;
  }
}

export default async function EnquiriesAdmin({ searchParams }: Props) {
  const { status } = await searchParams;
  const all = await listEnquiries();
  const active = FILTERS.some((f) => f.key === status) ? (status ?? "") : "";
  const shown = active ? all.filter((e) => e.status === active) : all;
  const chip = (on: boolean) =>
    `rounded-full px-3 py-1.5 text-sm ${on ? "bg-wood text-white" : "bg-white text-stone-700 ring-1 ring-stone-200 hover:bg-stone-100"}`;

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-serif text-3xl font-bold text-wood-dark">Enquiries</h1>
        <p className="text-sm text-stone-500">Customer quote requests submitted from the website.</p>
      </div>

      <div className="mb-5 flex flex-wrap gap-2">
        {FILTERS.map((f) => {
          const count = f.key ? all.filter((e) => e.status === f.key).length : all.length;
          return (
            <Link key={f.key || "all"} href={f.key ? `/admin/enquiries?status=${f.key}` : "/admin/enquiries"} className={chip(active === f.key)}>
              {f.label} ({count})
            </Link>
          );
        })}
      </div>

      {shown.length === 0 ? (
        <div className="rounded-2xl border border-stone-200 bg-white p-10 text-center text-sm text-stone-500 shadow-sm">
          {all.length === 0 ? "No enquiries yet. Requests from /quote will appear here." : "No enquiries with this status."}
        </div>
      ) : (
        <ul className="space-y-4">
          {shown.map((e) => {
            const details = detailEntries(e);
            const title =
              e.type === "piece"
                ? `Custom ${String(e.details?.furnitureType || "furniture")}`
                : `Full home – ${String(e.details?.propertyType || "Interior")}`;
            const wa = whatsappToCustomer(e.phone, `Hello ${e.name}, this is ${site.name} regarding your enquiry for ${title}.`);

            return (
              <li key={e.id} className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${STATUS_BADGE[e.status] ?? STATUS_BADGE.new}`}>
                        {e.status}
                      </span>
                      <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-xs font-medium text-stone-700">{title}</span>
                      <span className="text-xs text-stone-400">{formatDate(e.createdAt)}</span>
                    </div>
                    <h2 className="mt-2 font-serif text-xl font-semibold text-stone-900">{e.name}</h2>
                    <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-stone-600">
                      <a href={`tel:${e.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-1 hover:text-wood">
                        <Phone className="h-3.5 w-3.5" /> {e.phone}
                      </a>
                      {e.email && (
                        <a href={`mailto:${e.email}`} className="inline-flex items-center gap-1 hover:text-wood">
                          <Mail className="h-3.5 w-3.5" /> {e.email}
                        </a>
                      )}
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" /> {e.city}
                      </span>
                    </div>
                  </div>
                  <EnquiryControls id={e.id} status={e.status} name={e.name} />
                </div>

                {details.length > 0 && (
                  <dl className="mt-4 grid gap-2 rounded-xl bg-stone-50 p-3 text-sm sm:grid-cols-2 lg:grid-cols-3">
                    {details.map(([k, v]) => (
                      <div key={k}>
                        <dt className="text-xs font-medium text-stone-500">{k}</dt>
                        <dd className="text-stone-800">{v}</dd>
                      </div>
                    ))}
                  </dl>
                )}

                {e.message && <p className="mt-3 whitespace-pre-wrap text-sm text-stone-700">{e.message}</p>}

                {e.files.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {e.files.map((f, i) => (
                      <a
                        key={`${f.url}-${i}`}
                        href={f.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-stone-50 px-3 py-1 text-xs font-medium text-stone-700 hover:border-wood hover:text-wood"
                      >
                        <Paperclip className="h-3 w-3" /> {f.name}
                      </a>
                    ))}
                  </div>
                )}

                <div className="mt-4 flex flex-wrap gap-2">
                  <a
                    href={wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-4 py-1.5 text-xs font-semibold text-white hover:brightness-95"
                  >
                    <MessageCircle className="h-3.5 w-3.5" /> Reply on WhatsApp
                  </a>
                  <a
                    href={`tel:${e.phone.replace(/\s/g, "")}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 px-4 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50"
                  >
                    <Phone className="h-3.5 w-3.5" /> Call
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
