/**
 * An image src can be:
 * - an uploaded photo served from Google Drive, e.g. "/api/images/<driveFileId>"
 * - a file in /public, e.g. "/images/products/bed1.jpg"
 * - a Cloudinary public ID or a full https URL
 */
export type Img = { src: string; alt: string };

/* ---------- Records as stored by the admin portal ---------- */
export type CategoryRec = { slug: string; name: string; blurb: string; image: Img | null; visible: boolean };
export type ProductRec = {
  slug: string;
  categoryId: string;
  name: string;
  summary: string;
  description: string;
  images: Img[];
  materials: string[];
  sizes: string[];
  features: string[];
  featured: boolean;
  visible: boolean;
};
export type ProjectRec = {
  slug: string;
  title: string;
  location: string;
  propertyType: string;
  year: string;
  summary: string;
  cover: Img | null;
  rooms: { name: string; note: string; images: Img[] }[];
  featured: boolean;
  visible: boolean;
};

/* ---------- Shapes used by the public pages ---------- */

export type Category = {
  slug: string;
  name: string;
  blurb: string;
  image: Img;
};

export type Product = {
  slug: string;
  category: string; // Category.slug
  name: string;
  summary: string;
  description: string;
  images: Img[];
  materials: string[];
  sizes?: string[];
  features?: string[];
  featured?: boolean;
};

export type Project = {
  slug: string;
  title: string;
  location: string;
  propertyType: string; // "2BHK Flat", "Villa", ...
  year?: string;
  summary: string;
  cover: Img;
  rooms: { name: string; images: Img[]; note?: string }[];
  featured?: boolean;
};

export type Testimonial = { name: string; location: string; quote: string };
