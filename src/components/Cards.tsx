import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SmartImage } from "./SmartImage";
import { Carousel } from "./Carousel";
import { Reveal, Tilt } from "./motion/Motion";
import type { Category, Product, Project } from "@/content/types";

const cardSizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw";
const stagger = (i = 0) => (i % 4) * 0.08;
const zoom = "object-cover transition-transform duration-700 ease-out group-hover:scale-110";

export function CategoryCard({ category, index }: { category: Category; index?: number }) {
  return (
    <Reveal delay={stagger(index)}>
      <Tilt>
        <Link href={`/products/${category.slug}`} className="group relative block aspect-[4/3] overflow-hidden rounded-2xl bg-sand shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-wood/25">
          <SmartImage image={category.image} sizes={cardSizes} className={zoom} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent transition-opacity duration-500 group-hover:opacity-90" />
          <div className="absolute inset-x-0 bottom-0 p-5 text-white">
            <div className="flex items-end justify-between gap-3">
              <div>
                <p className="font-serif text-xl">{category.name}</p>
                <p className="mt-1 max-h-0 overflow-hidden text-sm text-white/80 opacity-0 transition-all duration-500 group-hover:max-h-12 group-hover:opacity-100">
                  {category.blurb}
                </p>
              </div>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/20 backdrop-blur transition-all duration-500 group-hover:rotate-45 group-hover:bg-white group-hover:text-wood-dark">
                <ArrowUpRight className="h-5 w-5" />
              </span>
            </div>
          </div>
        </Link>
      </Tilt>
    </Reveal>
  );
}

export function ProductCard({ product, index }: { product: Product; index?: number }) {
  return (
    <Reveal delay={stagger(index)}>
      <Tilt max={4}>
        <div className="group flex h-full flex-col overflow-hidden rounded-2xl glass transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-wood/25">
          {/* swipe through photos; click a photo to open it full-screen */}
          <Carousel images={product.images} sizes={cardSizes} />
          <Link href={`/products/${product.category}/${product.slug}`} className="flex flex-1 flex-col p-5">
            <p className="font-serif text-xl transition-colors group-hover:text-wood">{product.name}</p>
            <p className="mt-1 flex-1 text-sm text-muted">{product.summary}</p>
            <p className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-wood">
              View details <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
            </p>
          </Link>
        </div>
      </Tilt>
    </Reveal>
  );
}

export function ProjectCard({ project, index }: { project: Project; index?: number }) {
  return (
    <Reveal delay={stagger(index)}>
      <Tilt max={5}>
        <Link href={`/projects/${project.slug}`} className="group relative block aspect-[4/5] overflow-hidden rounded-2xl bg-sand">
          <SmartImage image={project.cover} sizes={cardSizes} className={zoom} />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-6 pt-20 text-white">
            <p className="text-xs tracking-widest text-white/80 uppercase">{[project.propertyType, project.location].filter(Boolean).join(" · ")}</p>
            <p className="mt-1 font-serif text-2xl">{project.title}</p>
            <p className="mt-3 inline-flex translate-y-2 items-center gap-1 text-sm font-semibold opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
              View project <ArrowRight className="h-4 w-4" />
            </p>
          </div>
        </Link>
      </Tilt>
    </Reveal>
  );
}
