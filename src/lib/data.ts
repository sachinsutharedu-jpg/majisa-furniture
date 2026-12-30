import "server-only";
import { cache } from "react";
import { randomUUID } from "crypto";
import { getSetting, listContent, saveContent, setSetting, type Row } from "./store";
import { categories as starterCategories } from "@/content/categories";
import { products as starterProducts } from "@/content/products";
import { projects as starterProjects } from "@/content/projects";
import type { Category, CategoryRec, Img, Product, ProductRec, Project, ProjectRec } from "@/content/types";

export const PLACEHOLDER_IMG: Img = { src: "/images/home/hero.jpg", alt: "Furniture" };

/* ---------- First run: load the starter catalogue so the site is never empty ---------- */
let seeding: Promise<void> | null = null;

export function ensureSeeded() {
  seeding ??= (async () => {
    if (await getSetting<boolean>("seeded")) return;
    if ((await listContent("category")).length > 0) {
      await setSetting("seeded", true);
      return;
    }
    const catIds = new Map<string, string>();
    for (const [i, c] of starterCategories.entries()) {
      const id = randomUUID();
      catIds.set(c.slug, id);
      await saveContent<CategoryRec>("category", id, { slug: c.slug, name: c.name, blurb: c.blurb, image: c.image, visible: true }, i);
    }
    for (const [i, p] of starterProducts.entries()) {
      await saveContent<ProductRec>(
        "product",
        randomUUID(),
        {
          slug: p.slug,
          categoryId: catIds.get(p.category) ?? "",
          name: p.name,
          summary: p.summary,
          description: p.description,
          images: p.images,
          materials: p.materials,
          sizes: p.sizes ?? [],
          features: p.features ?? [],
          featured: !!p.featured,
          visible: true,
        },
        i,
      );
    }
    for (const [i, p] of starterProjects.entries()) {
      await saveContent<ProjectRec>(
        "project",
        randomUUID(),
        {
          slug: p.slug,
          title: p.title,
          location: p.location,
          propertyType: p.propertyType,
          year: p.year ?? "",
          summary: p.summary,
          cover: p.cover,
          rooms: p.rooms.map((r) => ({ name: r.name, note: r.note ?? "", images: r.images })),
          featured: !!p.featured,
          visible: true,
        },
        i,
      );
    }
    await setSetting("seeded", true);
  })().catch((e) => {
    seeding = null;
    throw e;
  });
  return seeding;
}

/* ---------- Raw records (admin) ---------- */
export async function allCategories() {
  await ensureSeeded();
  return listContent<CategoryRec>("category");
}
export async function allProducts() {
  await ensureSeeded();
  return listContent<ProductRec>("product");
}
export async function allProjects() {
  await ensureSeeded();
  return listContent<ProjectRec>("project");
}

/* ---------- Public site (visible items only) ---------- */
const toCategory = (c: Row<CategoryRec>): Category => ({ slug: c.slug, name: c.name, blurb: c.blurb, image: c.image ?? PLACEHOLDER_IMG });

const loadPublic = cache(async () => {
  const [cats, prods, projs] = await Promise.all([allCategories(), allProducts(), allProjects()]);
  const visibleCats = cats.filter((c) => c.visible);
  const slugById = new Map(visibleCats.map((c) => [c.id, c.slug]));
  const products: Product[] = prods
    .filter((p) => p.visible && slugById.has(p.categoryId) && p.images.length > 0)
    .map((p) => ({
      slug: p.slug,
      category: slugById.get(p.categoryId)!,
      name: p.name,
      summary: p.summary,
      description: p.description,
      images: p.images,
      materials: p.materials,
      sizes: p.sizes.length ? p.sizes : undefined,
      features: p.features.length ? p.features : undefined,
      featured: p.featured,
    }));
  const projects: Project[] = projs
    .filter((p) => p.visible)
    .map((p) => ({
      slug: p.slug,
      title: p.title,
      location: p.location,
      propertyType: p.propertyType,
      year: p.year || undefined,
      summary: p.summary,
      cover: p.cover ?? p.rooms.find((r) => r.images[0])?.images[0] ?? PLACEHOLDER_IMG,
      rooms: p.rooms.filter((r) => r.images.length > 0).map((r) => ({ name: r.name, note: r.note || undefined, images: r.images })),
      featured: p.featured,
    }));
  return { categories: visibleCats.map(toCategory), products, projects };
});

export const getCategories = async () => (await loadPublic()).categories;
export const getCategory = async (slug: string) => (await getCategories()).find((c) => c.slug === slug);
export const getProducts = async () => (await loadPublic()).products;
export const productsIn = async (category: string) => (await getProducts()).filter((p) => p.category === category);
export const getProduct = async (category: string, slug: string) => (await getProducts()).find((p) => p.category === category && p.slug === slug);
export const featuredProducts = async () => (await getProducts()).filter((p) => p.featured);
export const getProjects = async () => (await loadPublic()).projects;
export const getProject = async (slug: string) => (await getProjects()).find((p) => p.slug === slug);
