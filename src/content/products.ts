import type { Product } from "./types";

// Product catalogue.
// Images are Unsplash stock placeholders in /public/images (see CREDITS.md there).
// Replace with photos of real Majisa work: drop files in /public/images/... and update `src`.
export const products: Product[] = [
  {
    slug: "king-hydraulic-storage-bed",
    category: "beds",
    name: "King Hydraulic Storage Bed",
    summary: "Full-box storage that lifts with a gentle push.",
    description:
      "A king-size bed with a hydraulic lift-up base for full under-bed storage. Upholstered or laminated headboard, built to your room size.",
    images: [
      { src: "/images/products/bed1.jpg", alt: "King upholstered storage bed" },
      { src: "/images/products/bed6.jpg", alt: "King bed in a sunlit bedroom" },
    ],
    materials: ["Plywood (BWR)", "Laminate / Veneer", "Upholstered headboard"],
    sizes: ["King 72×78 in", "Queen 60×78 in", "Custom"],
    features: ["Hydraulic lift", "Full-box storage", "Custom headboard"],
    featured: true,
  },
  {
    slug: "sheesham-queen-bed",
    category: "beds",
    name: "Solid Sheesham Queen Bed",
    summary: "Solid wood with a hand-finished carved headboard.",
    description: "Solid sheesham wood bed with a carved headboard and natural polish finish. Optional side drawers.",
    images: [{ src: "/images/products/bed3.jpg", alt: "Solid wood queen bed" }, { src: "/images/categories/beds.jpg", alt: "Wooden bed with matching nightstand" }],
    materials: ["Sheesham wood", "PU / Melamine polish"],
    sizes: ["Queen 60×78 in", "King 72×78 in"],
  },
  {
    slug: "sliding-wardrobe",
    category: "wardrobes",
    name: "Sliding Door Wardrobe",
    summary: "Space-saving sliding shutters with mirror or lacquer glass.",
    description:
      "Floor-to-ceiling sliding wardrobe with soft-close channels, internal drawers, hanging space and loft. Shutters in laminate, mirror or lacquered glass.",
    images: [{ src: "/images/categories/wardrobes.jpg", alt: "Floor-to-ceiling wardrobe" }, { src: "/images/products/war1.jpg", alt: "White built-in wardrobe in a bedroom" }],
    materials: ["Plywood (BWR)", "Laminate / Acrylic", "Lacquer glass"],
    sizes: ["Made to measure"],
    features: ["Soft-close", "Loft storage", "Internal drawers"],
    featured: true,
  },
  {
    slug: "l-shape-modular-kitchen",
    category: "modular-kitchens",
    name: "L-Shape Modular Kitchen",
    summary: "Efficient corner layout with tandem drawers and tall unit.",
    description:
      "L-shape modular kitchen with BWP plywood carcass, acrylic or laminate shutters, tandem drawers, corner carousel and tall pantry unit.",
    images: [{ src: "/images/categories/modular-kitchens.jpg", alt: "Modular kitchen with wood cabinets" }, { src: "/images/products/kit1.jpg", alt: "L-shape kitchen with grey cabinets" }, { src: "/images/products/kit3.jpg", alt: "Kitchen with marble countertop" }],
    materials: ["BWP Plywood", "Acrylic / Laminate", "Hettich / Hafele hardware"],
    features: ["Tandem drawers", "Corner carousel", "Tall unit", "Loft"],
    featured: true,
  },
  {
    slug: "l-shape-sofa",
    category: "sofas",
    name: "L-Shape Sectional Sofa",
    summary: "Deep-seat sectional in your choice of fabric.",
    description: "Solid-wood frame sectional with high-density foam and your choice of fabric or leatherette.",
    images: [{ src: "/images/categories/sofas.jpg", alt: "Grey L-shape sectional sofa" }, { src: "/images/products/sof1.jpg", alt: "Grey fabric sectional sofa" }],
    materials: ["Solid wood frame", "HD foam", "Fabric / Leatherette"],
    sizes: ["5-seater", "6-seater", "Custom"],
    featured: true,
  },
  {
    slug: "dining-chair",
    category: "chairs",
    name: "Cushioned Dining Chair",
    summary: "Solid wood chair with upholstered seat.",
    description: "Comfortable dining chair in solid wood with a cushioned seat. Made in sets to match your table.",
    images: [{ src: "/images/categories/chairs.jpg", alt: "Wooden chair with cushioned seat" }, { src: "/images/products/chr2.jpg", alt: "Wooden chair with green cushion" }],
    materials: ["Sheesham / Teak", "Fabric seat"],
  },
  {
    slug: "six-seater-dining",
    category: "dining",
    name: "6-Seater Dining Set",
    summary: "Solid wood table with six matching chairs.",
    description: "Six-seater dining set in solid wood, with optional glass or marble top.",
    images: [{ src: "/images/categories/dining.jpg", alt: "Six-seater wooden dining set" }, { src: "/images/products/din1.jpg", alt: "Wooden dining set in a bright room" }],
    materials: ["Sheesham / Teak", "Glass / Marble top (optional)"],
    sizes: ["6-seater", "4-seater", "8-seater"],
    featured: true,
  },
  {
    slug: "wall-tv-unit",
    category: "tv-units",
    name: "Wall-Mounted TV Unit",
    summary: "Floating unit with back panel, shelves and hidden wiring.",
    description: "Wall-mounted TV unit with fluted or laminated back panel, floating drawers, display shelves and concealed wiring.",
    images: [{ src: "/images/categories/tv-units.jpg", alt: "TV unit with wood panelling and lit shelves" }, { src: "/images/products/tv3.jpg", alt: "White wall-to-wall TV unit" }, { src: "/images/products/tv1.jpg", alt: "Low wooden TV unit" }],
    materials: ["Plywood", "Laminate / PU", "Profile LED lights"],
    featured: true,
  },
  {
    slug: "study-table-bookshelf",
    category: "study-tables",
    name: "Study Table with Bookshelf",
    summary: "Compact desk with overhead shelves for kids or home office.",
    description: "Study table with drawers, overhead bookshelf and cable management. Sized to fit your wall.",
    images: [{ src: "/images/categories/study-tables.jpg", alt: "Study table by a window" }, { src: "/images/products/stu1.jpg", alt: "Wall-mounted study desk" }],
    materials: ["Plywood", "Laminate"],
  },
  {
    slug: "dressing-table-mirror",
    category: "dressing-tables",
    name: "Dressing Table with Mirror",
    summary: "Full-height mirror with drawers and stool.",
    description: "Dressing table with a full-height mirror, drawers, open shelves and a matching stool.",
    images: [{ src: "/images/categories/dressing-tables.jpg", alt: "Dressing table with mirror and stool" }, { src: "/images/products/drs2.jpg", alt: "Dressing table with lamp" }],
    materials: ["Plywood", "Laminate", "Mirror"],
  },
  {
    slug: "wall-pooja-mandir",
    category: "mandir",
    name: "Wall Pooja Mandir",
    summary: "CNC-carved jali panels with storage drawers.",
    description: "Wall-mounted pooja unit with CNC jali, backlit panel, bell hooks and storage below.",
    images: [{ src: "/images/categories/mandir.jpg", alt: "Wall pooja unit with lotus carving" }],
    materials: ["Plywood / Solid wood", "CNC jali", "LED backlight"],
  },
  {
    slug: "shoe-rack-cabinet",
    category: "storage",
    name: "Shoe Rack Cabinet",
    summary: "Tilt-out shoe storage with a seating top.",
    description: "Entrance shoe cabinet with tilt-out compartments, key drawer and optional seating top.",
    images: [{ src: "/images/categories/storage.jpg", alt: "Entrance shoe cabinet with bench" }],
    materials: ["Plywood", "Laminate"],
  },
];

export const getProduct = (category: string, slug: string) =>
  products.find((p) => p.category === category && p.slug === slug);
export const productsIn = (category: string) => products.filter((p) => p.category === category);
export const featuredProducts = () => products.filter((p) => p.featured);
