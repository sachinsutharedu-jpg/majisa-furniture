import type { Metadata } from "next";
import { getProjects } from "@/lib/data";
import { ProjectCard } from "@/components/Cards";
import { PageHeader } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Projects",
  description: "Flats and homes we have furnished — modular kitchens, wardrobes, beds, TV units and more.",
};

export default async function ProjectsPage() {
  const projects = await getProjects();
  return (
    <>
      <PageHeader eyebrow="Portfolio" title="Homes we've furnished" text="A look at complete flat and home interiors we've designed, built and installed." />
      <section className="container-x mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => <ProjectCard key={p.slug} project={p} index={i} />)}
      </section>
    </>
  );
}
