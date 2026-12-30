import Link from "next/link";
import { CheckCircle2, CloudOff, FolderKanban, HardDrive, Inbox, LayoutGrid, Plus, Sofa, TriangleAlert } from "lucide-react";
import { allCategories, allProducts, allProjects } from "@/lib/data";
import { DRIVE_FOLDER_NAME, getDriveConn, googleConfigured } from "@/lib/drive";
import { listEnquiries, storeMode } from "@/lib/store";
import { disconnectGoogleDrive } from "../actions";

type Props = { searchParams: Promise<{ drive?: string; msg?: string }> };

export default async function Dashboard({ searchParams }: Props) {
  const { drive: flash, msg } = await searchParams;
  const [cats, prods, projs, enquiries, drive] = await Promise.all([
    allCategories(),
    allProducts(),
    allProjects(),
    listEnquiries(),
    getDriveConn(),
  ]);
  const mode = storeMode();
  const newCount = enquiries.filter((e) => e.status === "new").length;

  const stats = [
    { label: newCount ? `Enquiries (${newCount} new)` : "Enquiries", value: enquiries.length, href: "/admin/enquiries", icon: Inbox },
    { label: "Categories", value: cats.length, href: "/admin/categories", icon: LayoutGrid },
    { label: "Products", value: prods.length, href: "/admin/products", icon: Sofa },
    { label: "Projects", value: projs.length, href: "/admin/projects", icon: FolderKanban },
  ];

  const flashMsg: Record<string, [string, string]> = {
    connected: ["green", "Google Drive connected. New photos will be saved there."],
    disconnected: ["amber", "Google Drive disconnected."],
    cancelled: ["amber", "Google Drive connection was cancelled."],
    error: ["red", `Could not connect Google Drive: ${msg ?? ""}`],
    "not-configured": ["red", "Google sign-in is not configured yet (GOOGLE_CLIENT_ID / GOOGLE_CLIENT_SECRET missing)."],
  };
  const f = flash ? flashMsg[flash] : undefined;
  const tone = { green: "bg-green-50 text-green-800", amber: "bg-amber-50 text-amber-800", red: "bg-red-50 text-red-700" };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-3xl font-bold text-wood-dark">Welcome back</h1>
        <p className="mt-1 text-stone-500">Manage everything on your website from here. Changes go live as soon as you save.</p>
      </div>

      {f && <p className={`rounded-xl p-4 text-sm ${tone[f[0] as keyof typeof tone]}`}>{f[1]}</p>}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(({ label, value, href, icon: Icon }) => (
          <Link key={label} href={href} className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
            <Icon className="h-6 w-6 text-wood" />
            <p className="mt-3 text-3xl font-bold">{value}</p>
            <p className="text-sm text-stone-500">{label}</p>
          </Link>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { href: "/admin/products/new", label: "Add a product" },
          { href: "/admin/projects/new", label: "Add a project" },
          { href: "/admin/categories/new", label: "Add a category" },
        ].map((a) => (
          <Link key={a.href} href={a.href} className="flex items-center justify-center gap-2 rounded-2xl bg-wood px-4 py-4 font-semibold text-white hover:bg-wood-dark">
            <Plus className="h-5 w-5" /> {a.label}
          </Link>
        ))}
      </div>

      {/* Google Drive */}
      <section className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
        <div className="flex items-start gap-4">
          <HardDrive className="mt-1 h-7 w-7 shrink-0 text-wood" />
          <div className="flex-1">
            <h2 className="font-semibold">Photo storage — Google Drive</h2>
            {drive ? (
              <>
                <p className="mt-1 flex items-center gap-2 text-sm text-green-700">
                  <CheckCircle2 className="h-4 w-4" /> Connected{drive.email ? ` to ${drive.email}` : ""}. Photos are saved in the “{DRIVE_FOLDER_NAME}” folder.
                </p>
                <form action={disconnectGoogleDrive} className="mt-4">
                  <button className="rounded-full border border-stone-300 px-4 py-2 text-sm hover:bg-stone-50">Disconnect</button>
                </form>
                <p className="mt-2 text-xs text-stone-500">Don’t delete or move files in that Drive folder — the website shows photos directly from it.</p>
              </>
            ) : (
              <>
                <p className="mt-1 flex items-center gap-2 text-sm text-amber-700">
                  <CloudOff className="h-4 w-4" /> Not connected.{" "}
                  {mode === "local" ? "On this computer, photos are saved locally for testing." : "Connect it before uploading photos."}
                </p>
                {googleConfigured() ? (
                  <a href="/api/admin/google/connect" className="mt-4 inline-flex items-center gap-2 rounded-full bg-wood px-5 py-2.5 text-sm font-semibold text-white hover:bg-wood-dark">
                    Connect Google Drive
                  </a>
                ) : (
                  <p className="mt-3 text-xs text-stone-500">Google sign-in keys are not set yet — see “Google Drive” in SETUP.md §5.</p>
                )}
              </>
            )}
          </div>
        </div>
      </section>

      {mode === "local" && (
        <p className="flex gap-2 rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
          <TriangleAlert className="h-5 w-5 shrink-0" />
          Test mode: content is saved on this computer (.data folder). Add your MongoDB connection (MONGODB_URI) before going live so changes are saved online — see SETUP.md.
        </p>
      )}
    </div>
  );
}
