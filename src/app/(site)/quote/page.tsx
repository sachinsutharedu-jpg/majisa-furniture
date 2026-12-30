import type { Metadata } from "next";
import { PageHeader } from "@/components/CtaBand";
import { QuoteForm } from "@/components/QuoteForm";

export const metadata: Metadata = {
  title: "Get a Free Quote",
  description: "Tell us what you need — a single piece or furniture for your whole home — and get a free quote.",
};

type Props = { searchParams: Promise<{ type?: string; item?: string }> };

export default async function QuotePage({ searchParams }: Props) {
  const { type, item } = await searchParams;
  return (
    <>
      <PageHeader
        eyebrow="Free quote"
        title="Tell us what you need"
        text="Fill in a few details. We'll call you back within one working day with design ideas and a price estimate."
      />
      <section className="container-x mt-12 max-w-3xl">
        <QuoteForm initialType={type === "full_home" ? "full_home" : "piece"} initialItem={item?.slice(0, 80) ?? ""} />
      </section>
    </>
  );
}
