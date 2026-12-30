import type { MetadataRoute } from "next";
import { getCategories, getProducts, getProjects } from "@/lib/data";
import { site } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [categories, products, projects] = await Promise.all([getCategories(), getProducts(), getProjects()]);
  const paths = [
    "", "/products", "/home-interiors", "/projects", "/about", "/contact", "/quote",
    ...categories.map((c) => `/products/${c.slug}`),
    ...products.map((p) => `/products/${p.category}/${p.slug}`),
    ...projects.map((p) => `/projects/${p.slug}`),
  ];
  return paths.map((p) => ({ url: `${site.url}${p}` }));
}
