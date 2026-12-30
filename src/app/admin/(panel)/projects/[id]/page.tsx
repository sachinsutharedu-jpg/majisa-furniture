import { notFound } from "next/navigation";
import { allProjects } from "@/lib/data";
import { ProjectForm } from "@/components/admin/forms";

export const metadata = { title: "Edit project" };

export default async function EditProject({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = (await allProjects()).find((p) => p.id === id);
  if (!project) notFound();
  return (
    <div>
      <h1 className="mb-6 font-serif text-3xl font-bold text-wood-dark">Edit: {project.title}</h1>
      <ProjectForm initial={project} />
    </div>
  );
}
