import type { Project, Testimonial } from "./types";

// Portfolio. Photos are currently stock images (see /public/images/CREDITS.md) —
// replace them with photos of real completed Shree Majisa projects, and fill in `location`.
export const projects: Project[] = [
  {
    slug: "modern-3bhk-flat",
    title: "Modern 3BHK Flat Interior",
    location: "",
    propertyType: "3BHK Flat",
    year: "2026",
    summary: "Complete furniture for a 3BHK: modular kitchen, wardrobes in all bedrooms, TV unit, beds and pooja unit.",
    cover: { src: "/images/projects/liv-a.jpg", alt: "3BHK living room with shelving" },
    rooms: [
      { name: "Living Room", images: [{ src: "/images/projects/liv-a.jpg", alt: "Living room with built-in shelving" }, { src: "/images/projects/liv-b.jpg", alt: "Living room seating area" }] },
      { name: "Kitchen", images: [{ src: "/images/products/kit3.jpg", alt: "Modular kitchen with marble counter" }] },
      { name: "Master Bedroom", images: [{ src: "/images/projects/bed-a.jpg", alt: "Master bedroom" }] },
    ],
    featured: true,
  },
  {
    slug: "compact-2bhk-flat",
    title: "Compact 2BHK Flat",
    location: "",
    propertyType: "2BHK Flat",
    year: "2026",
    summary: "Space-saving furniture for a compact 2BHK with sliding wardrobes and a parallel kitchen.",
    cover: { src: "/images/projects/bed-b.jpg", alt: "2BHK bedroom" },
    rooms: [
      { name: "Bedroom", images: [{ src: "/images/projects/bed-b.jpg", alt: "Bedroom" }, { src: "/images/products/war1.jpg", alt: "Built-in bedroom wardrobe" }] },
      { name: "Kitchen", images: [{ src: "/images/products/kit1.jpg", alt: "Compact modular kitchen" }] },
    ],
    featured: true,
  },
  {
    slug: "family-home-interiors",
    title: "Family Home – Solid Wood Interiors",
    location: "",
    propertyType: "Independent House",
    summary: "Solid-wood furniture throughout a family home: dining, beds, mandir and study.",
    cover: { src: "/images/projects/din-a.jpg", alt: "Independent house dining room" },
    rooms: [
      { name: "Living Room", images: [{ src: "/images/projects/liv-c.jpg", alt: "Living room" }] },
      { name: "Dining", images: [{ src: "/images/projects/din-a.jpg", alt: "Dining room" }, { src: "/images/products/din1.jpg", alt: "Wooden dining set" }] },
      { name: "Bedroom", images: [{ src: "/images/products/war2.jpg", alt: "Solid wood wardrobe" }] },
      { name: "Pooja Room", images: [{ src: "/images/categories/mandir.jpg", alt: "Pooja wall unit" }] },
    ],
    featured: true,
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

// Add real customer testimonials here; the section stays hidden while this is empty.
export const testimonials: Testimonial[] = [];
