import { ProjectForm } from "@/components/admin/forms";

export const metadata = { title: "New project" };

export default function NewProject() {
  return (
    <div>
      <h1 className="mb-6 font-serif text-3xl font-bold text-wood-dark">New project</h1>
      <ProjectForm />
    </div>
  );
}
