// Central business details. TODO: replace every placeholder before going live.
export const site = {
  name: "Shree Majisa Furniture",
  owner: "Dilip V. Suthar",
  tagline: "Custom & modular furniture, crafted for your home",
  description:
    "Shree Majisa Furniture designs and builds custom modular furniture — beds, wardrobes, kitchens, sofas, TV units and more — and takes on complete flat and home interior contracts.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  // TODO: real details
  phone: "+91 95717 80378",
  whatsapp: "919571780378", // country code + number, digits only
  email: "dv.suthar@gmail.com",
  address: "Gota, Ahmedabad, Gujarat",
  city: "Ahmedabad",
  hours: "Open 24×7",
  // For an exact pin: Google Maps -> your workshop -> Share -> Embed a map -> copy the src URL here
  mapEmbedUrl: "https://www.google.com/maps?q=Gota,+Ahmedabad,+Gujarat&output=embed",

  // TODO: confirm real numbers, or remove
  stats: [
    { label: "Years of craftsmanship", value: "—" },
    { label: "Homes furnished", value: "—" },
    { label: "Pieces delivered", value: "—" },
  ],
} as const;

export const navLinks = [
  { href: "/products", label: "Products" },
  { href: "/home-interiors", label: "Full Home Interiors" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
