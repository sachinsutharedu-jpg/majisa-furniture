import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageHeader } from "@/components/CtaBand";
import { WhatsAppLink } from "@/components/WhatsAppButton";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Contact", description: `Call, WhatsApp or visit ${site.name}.` };

export default function ContactPage() {
  const items = [
    { icon: Phone, label: "Phone", value: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` },
    { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
    { icon: MapPin, label: "Workshop", value: site.address },
    { icon: Clock, label: "Hours", value: site.hours },
  ];

  return (
    <>
      <PageHeader eyebrow="Contact" title="Let's talk about your furniture" text="Call, WhatsApp, or send us your requirements and we'll get back within a day." />
      <section className="container-x mt-12 grid gap-10 lg:grid-cols-2">
        <div>
          <ul className="space-y-5">
            {items.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sand text-wood"><Icon className="h-5 w-5" /></span>
                <div>
                  <p className="text-sm text-muted">{label}</p>
                  {href ? <a href={href} className="font-medium hover:text-wood">{value}</a> : <p className="font-medium">{value}</p>}
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <WhatsAppLink />
            <Link href="/quote" className="btn-outline">Send requirements</Link>
          </div>
        </div>
        <div className="min-h-[320px] overflow-hidden rounded-3xl glass">
          {site.mapEmbedUrl ? (
            <iframe src={site.mapEmbedUrl} title="Map" className="h-full min-h-[320px] w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          ) : (
            <div className="flex h-full min-h-[320px] items-center justify-center p-6 text-center text-muted">Google Map will appear here (set mapEmbedUrl in src/lib/site.ts)</div>
          )}
        </div>
      </section>
    </>
  );
}
