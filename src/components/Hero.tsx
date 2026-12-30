"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Hand, MousePointer2 } from "lucide-react";
import { EASE, WordsReveal } from "./motion/Motion";
import { WhatsAppLink } from "./WhatsAppButton";
import { LogoMark } from "./Logo";
import { site } from "@/lib/site";

// three.js only runs in the browser; load it after the page is interactive
const HeroScene = dynamic(() => import("./three/HeroScene"), {
  ssr: false,
  loading: () => <div className="h-full w-full animate-pulse rounded-full bg-sand/40 blur-3xl" />,
});

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: EASE, delay },
});

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* soft animated background blobs */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="blob absolute -top-32 -right-20 h-[520px] w-[520px] rounded-full bg-accent/25 blur-3xl" />
        <div className="blob blob-2 absolute top-1/2 -left-40 h-[420px] w-[420px] rounded-full bg-sand blur-3xl" />
      </div>

      <div className="container-x relative grid items-center gap-2 pt-10 pb-4 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[1fr_1.2fr] lg:py-0">
        <div className="relative z-10">
          <motion.div className="glass inline-flex items-center gap-3 rounded-full py-1.5 pr-5 pl-1.5" {...fadeUp(0)}>
            <LogoMark className="h-9 w-9" />
            <span className="font-serif text-lg font-bold text-wood-dark sm:text-xl">{site.name}</span>
          </motion.div>
          <h1 className="mt-6 font-serif text-5xl leading-[1.05] sm:text-6xl xl:text-7xl">
            <WordsReveal text="Furniture made for your home." highlight="your" delay={0.1} />
          </h1>
          <motion.p className="mt-6 max-w-xl text-lg text-muted" {...fadeUp(0.55)}>
            From a single bed to the complete interior of your flat — we design, build and install custom modular furniture in our own workshop.
          </motion.p>
          <motion.div className="mt-8 flex flex-wrap gap-3" {...fadeUp(0.7)}>
            <Link href="/quote" className="btn-primary group">
              Get a Free Quote <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <WhatsAppLink />
          </motion.div>
          <motion.ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted" {...fadeUp(0.85)}>
            {["Made to measure", "Own workshop", "Installation included"].map((t) => (
              <li key={t} className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-accent" />{t}</li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          className="relative h-[340px] cursor-grab sm:h-[440px] lg:h-[640px]"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: EASE, delay: 0.2 }}
        >
          {/* warm spotlight on the wall behind the piece */}
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_50%_at_50%_45%,rgba(255,247,235,0.95),rgba(255,240,220,0.4)_45%,transparent_72%)]" />
          <HeroScene />
          <motion.p
            className="pointer-events-none absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-white/70 px-4 py-2 text-xs text-muted shadow-sm backdrop-blur"
            {...fadeUp(2.8)}
          >
            <MousePointer2 className="hidden h-3.5 w-3.5 sm:block" />
            <Hand className="h-3.5 w-3.5 sm:hidden" />
            <span className="hidden sm:inline">Hover to see every modular part</span>
            <span className="sm:hidden">Tap to see every modular part</span>
          </motion.p>
        </motion.div>
      </div>

      {/* scroll cue */}
      <div className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 lg:block" aria-hidden>
        <div className="flex h-10 w-6 justify-center rounded-full border-2 border-ink/25 pt-2">
          <span className="scroll-dot h-2 w-1 rounded-full bg-ink/50" />
        </div>
      </div>
    </section>
  );
}
