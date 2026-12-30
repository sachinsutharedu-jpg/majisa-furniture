import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppButton";
import { MotionProvider } from "@/components/motion/Motion";
import { site } from "@/lib/site";

// Pages are cached; the admin portal refreshes them instantly on save. This is a safety net.
export const revalidate = 3600;

const localBusiness = {
  "@context": "https://schema.org",
  "@type": "FurnitureStore",
  name: site.name,
  founder: site.owner,
  description: site.description,
  url: site.url,
  telephone: site.phone,
  email: site.email,
  address: site.address,
};

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="site-bg min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }} />
      <MotionProvider>
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
      </MotionProvider>
    </div>
  );
}
