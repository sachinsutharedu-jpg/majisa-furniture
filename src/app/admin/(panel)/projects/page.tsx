import Link from "next/link";
import { Plus } from "lucide-react";
import { allProjects } from "@/lib/data";
import { RowControls } from "@/components/admin/ui";
import { deleteProject } from "../../actions";

export const metadata = { title: "Projects" };

export default async function ProjectsAdmin() {
  const projs = await allProjects();
  const ids = projs.map((p) => p.id);
  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-serif text-3xl font-bold text-wood-dark">Projects</h1>
          <p className="text-sm text-stone-500">Completed homes and flats. ★ = shown on the home page.</p>
        </div>
        <Link href="/admin/projects/new" className="inline-flex items-center gap-2 rounded-full bg-wood px-5 py-2.5 text-sm font-semibold text-white hover:bg-wood-dark"><Plus className="h-4 w-4" /> Add project</Link>
      </div>
      <ul className="divide-y divide-stone-200 overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
        {projs.map((p, i) => {
          const cover = p.cover ?? p.rooms.find((r) => r.images[0])?.images[0];
          const photos = p.rooms.reduce((n, r) => n + r.images.length, 0);
          return (
            <li key={p.id} className={`flex flex-wrap items-center gap-4 p-3 sm:flex-nowrap ${p.visible ? "" : "bg-stone-50 opacity-70"}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {cover ? <img src={cover.src} alt="" className="h-14 w-20 shrink-0 rounded-lg object-cover" /> : <div className="h-14 w-20 shrink-0 rounded-lg bg-stone-100" />}
              <div className="min-w-0 flex-1">
                <Link href={`/admin/projects/${p.id}`} className="font-medium hover:text-wood">{p.title}</Link>
                <p className="truncate text-xs text-stone-500">
                  {[p.propertyType, p.location, p.year].filter(Boolean).join(" · ")} · {p.rooms.length} rooms · {photos} photos{p.visible ? "" : " · hidden"}
                </p>
              </div>
              <RowControls kind="project" id={p.id} ids={ids} index={i} visible={p.visible} featured={p.featured} editHref={`/admin/projects/${p.id}`} onDelete={deleteProject} deleteLabel={p.title} />
            </li>
          );
        })}
        {projs.length === 0 && <li className="p-8 text-center text-sm text-stone-500">No projects yet.</li>}
      </ul>
    </div>
  );
}
