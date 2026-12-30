import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { navLinks, site } from "@/lib/site";
import { getCategories } from "@/lib/data";
import { Logo } from "./Logo";

const link = "text-white/85 transition-colors hover:text-white";

export async function Footer() {
  const categories = await getCategories();
  return (
    <footer className="panel-walnut relative mt-24 text-white [text-shadow:0_1px_3px_rgba(0,0,0,0.65)]">
      {/* darkening tint so the text stays readable over the wood */}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-[#1e0f04]/50 via-[#1e0f04]/35 to-[#1e0f04]/60" />

      <div className="container-x relative grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-5 text-sm leading-relaxed text-white/85">{site.tagline}.</p>
          <p className="mt-3 text-sm text-white/85">Proprietor: {site.owner}</p>
        </div>

        <div>
          <p className="mb-3 font-semibold tracking-wide text-accent">Explore</p>
          <ul className="space-y-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={link}>{l.label}</Link>
              </li>
            ))}
            <li><Link href="/quote" className={link}>Get a Quote</Link></li>
          </ul>
        </div>

        <div>
          <p className="mb-3 font-semibold tracking-wide text-accent">Furniture</p>
          <ul className="space-y-2 text-sm">
            {categories.slice(0, 7).map((c) => (
              <li key={c.slug}>
                <Link href={`/products/${c.slug}`} className={link}>{c.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3 text-sm text-white/90">
          <p className="mb-3 font-semibold tracking-wide text-accent">Contact</p>
          <p className="flex gap-2"><Phone className="h-4 w-4 shrink-0 text-accent" /> <a href={`tel:${site.phone.replace(/\s/g, "")}`} className={link}>{site.phone}</a></p>
          <p className="flex gap-2"><Mail className="h-4 w-4 shrink-0 text-accent" /> <a href={`mailto:${site.email}`} className={link}>{site.email}</a></p>
          <p className="flex gap-2"><MapPin className="h-4 w-4 shrink-0 text-accent" /> {site.address}</p>
          <p className="flex gap-2"><Clock className="h-4 w-4 shrink-0 text-accent" /> {site.hours}</p>
        </div>
      </div>
      <div className="relative border-t border-white/15 bg-[#1e0f04]/40 py-5 text-center text-xs text-white/75">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </div>
    </footer>
  );
}
