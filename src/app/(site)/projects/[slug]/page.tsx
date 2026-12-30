import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject } from "@/lib/data";
import { SmartImage } from "@/components/SmartImage";
import { Gallery } from "@/components/Gallery";

type Props = { params: Promise<{ slug: string }> };

// Rendered on first visit, then cached until the admin changes something
export const generateStaticParams = async () => [];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getProject((await params).slug);
  return p ? { title: p.title, description: p.summary } : {};
}

export default async function ProjectPage({ params }: Props) {
  const project = await getProject((await params).slug);
  if (!project) notFound();

  return (
    <>
      <section className="relative h-[50vh] min-h-[320px] bg-sand">
        <SmartImage image={project.cover} sizes="100vw" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="container-x absolute inset-x-0 bottom-0 pb-10 text-white">
          <p className="text-sm uppercase tracking-widest text-white/80">
            {[project.propertyType, project.location, project.year].filter(Boolean).join(" · ")}
          </p>
          <h1 className="mt-2 font-serif text-4xl sm:text-5xl">{project.title}</h1>
        </div>
      </section>

      <section className="container-x mt-10">
        <Link href="/projects" className="text-sm text-muted hover:text-wood">← All projects</Link>
        <p className="mt-4 max-w-3xl text-lg text-muted">{project.summary}</p>
      </section>

      {project.rooms.map((room) => (
        <section key={room.name} className="container-x mt-14 grid gap-8 lg:grid-cols-[1fr_2fr]">
          <div>
            <h2 className="font-serif text-2xl">{room.name}</h2>
            {room.note && <p className="mt-2 text-muted">{room.note}</p>}
          </div>
          <Gallery images={room.images} columns={3} />
        </section>
      ))}

    </>
  );
}
