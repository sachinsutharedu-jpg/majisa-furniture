import { Reveal, WordsReveal } from "./motion/Motion";

/** Title banner at the top of inner pages. */
export function PageHeader({ eyebrow, title, text }: { eyebrow?: string; title: string; text?: string }) {
  return (
    <section className="relative overflow-hidden border-b border-white/60 bg-[#fffaf3]/55">
      <div aria-hidden className="blob absolute -top-32 -right-24 h-80 w-80 rounded-full bg-accent/20 blur-3xl" />
      <div className="container-x relative py-16 sm:py-24">
        {eyebrow && <Reveal onLoad y={12}><p className="eyebrow">{eyebrow}</p></Reveal>}
        <h1 className="mt-3 font-serif text-4xl sm:text-6xl">
          <WordsReveal text={title} delay={0.05} />
        </h1>
        {text && <Reveal onLoad delay={0.3} y={16}><p className="mt-5 max-w-2xl text-lg text-muted">{text}</p></Reveal>}
      </div>
    </section>
  );
}
