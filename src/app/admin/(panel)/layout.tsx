import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth";
import { listEnquiries } from "@/lib/store";
import { AdminNav } from "./AdminNav";

export const metadata: Metadata = { title: { default: "Admin", template: "%s · Admin" }, robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  const newEnquiries = (await listEnquiries()).filter((e) => e.status === "new").length;
  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 lg:flex">
      <AdminNav newEnquiries={newEnquiries} />
      <main className="flex-1 px-4 py-6 sm:px-8 sm:py-8 lg:ml-64">
        <div className="mx-auto max-w-5xl">{children}</div>
      </main>
    </div>
  );
}
