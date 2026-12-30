import type { Category } from "./types";

// To add a category: append here, then add products with `category: "<slug>"`.
// Image src = file in /public/images (or a Cloudinary public ID / full URL).
export const categories: Category[] = [
  { slug: "beds", name: "Beds", blurb: "King, queen, storage and hydraulic beds", image: { src: "/images/categories/beds.jpg", alt: "Wooden bed" } },
  { slug: "wardrobes", name: "Wardrobes", blurb: "Sliding, hinged and walk-in wardrobes", image: { src: "/images/categories/wardrobes.jpg", alt: "Modular wardrobe" } },
  { slug: "modular-kitchens", name: "Modular Kitchens", blurb: "L-shape, U-shape, parallel and island kitchens", image: { src: "/images/categories/modular-kitchens.jpg", alt: "Modular kitchen" } },
  { slug: "sofas", name: "Sofas", blurb: "Sofa sets, sectionals and sofa-cum-beds", image: { src: "/images/categories/sofas.jpg", alt: "Sofa set" } },
  { slug: "chairs", name: "Chairs", blurb: "Dining, accent and study chairs", image: { src: "/images/categories/chairs.jpg", alt: "Wooden chair" } },
  { slug: "dining", name: "Dining Tables", blurb: "4, 6 and 8-seater dining sets", image: { src: "/images/categories/dining.jpg", alt: "Dining table" } },
  { slug: "tv-units", name: "TV Units", blurb: "Wall-mounted and floor TV units with storage", image: { src: "/images/categories/tv-units.jpg", alt: "TV unit" } },
  { slug: "study-tables", name: "Study & Office", blurb: "Study tables, workstations and bookshelves", image: { src: "/images/categories/study-tables.jpg", alt: "Study table" } },
  { slug: "dressing-tables", name: "Dressing Tables", blurb: "Dressers with mirrors and storage", image: { src: "/images/categories/dressing-tables.jpg", alt: "Dressing table" } },
  { slug: "mandir", name: "Pooja Mandir", blurb: "Wall and floor pooja units", image: { src: "/images/categories/mandir.jpg", alt: "Wooden pooja mandir" } },
  { slug: "storage", name: "Shoe Racks & Storage", blurb: "Shoe racks, crockery units and cabinets", image: { src: "/images/categories/storage.jpg", alt: "Shoe rack" } },
];

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
