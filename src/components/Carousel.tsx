"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { SmartImage } from "./SmartImage";
import { Lightbox } from "./Lightbox";
import type { Img } from "@/content/types";

type Props = {
  images: Img[];
  sizes: string;
  /** e.g. "aspect-[4/3]" */
  aspect?: string;
  className?: string;
  priority?: boolean;
  /** larger arrows + always-visible controls (product page) */
  large?: boolean;
};

/**
 * Swipeable photo carousel. One photo → plain image.
 * Click/tap the photo to open it full-screen.
 */
export function Carousel({ images, sizes, aspect = "aspect-[4/3]", className = "", priority, large }: Props) {
  const [i, setI] = useState(0);
  const [open, setOpen] = useState(false);
  const startX = useRef<number | null>(null);
  const moved = useRef(false);
  const many = images.length > 1;
  const go = (d: number) => setI((x) => (x + d + images.length) % images.length);

  if (!images.length) return null;
  const arrow = `absolute top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/85 text-wood-dark shadow-lg backdrop-blur transition-all hover:bg-white hover:scale-110 ${
    large ? "p-3" : "p-2 opacity-0 group-hover/car:opacity-100 focus-visible:opacity-100"
  }`;

  return (
    <div className={`group/car relative overflow-hidden ${aspect} ${className}`}>
      {/* click/swipe area (fixed frame) */}
      <div
        className="absolute inset-0 cursor-zoom-in touch-pan-y"
        onPointerDown={(e) => {
          startX.current = e.clientX;
          moved.current = false;
        }}
        onPointerUp={(e) => {
          if (startX.current === null) return;
          const dx = e.clientX - startX.current;
          startX.current = null;
          if (many && Math.abs(dx) > 40) {
            moved.current = true;
            go(dx < 0 ? 1 : -1);
          }
        }}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          if (!moved.current) setOpen(true);
        }}
        role="button"
        tabIndex={0}
        aria-label="Open photo full screen"
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") setOpen(true);
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
      >
        {/* sliding strip of photos */}
        <div className="pointer-events-none flex h-full w-full transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)]" style={{ transform: `translateX(-${i * 100}%)` }}>
          {images.map((img, n) => (
            <div key={img.src} className="relative h-full w-full shrink-0 overflow-hidden" aria-hidden={n !== i}>
              <SmartImage image={img} sizes={sizes} priority={priority && n === 0} className="object-cover transition-transform duration-700 ease-out group-hover/car:scale-105" />
            </div>
          ))}
        </div>
      </div>

      {many && (
        <>
          <button type="button" className={`${arrow} left-3`} onClick={(e) => { e.preventDefault(); e.stopPropagation(); go(-1); }} aria-label="Previous photo">
            <ChevronLeft className={large ? "h-5 w-5" : "h-4 w-4"} />
          </button>
          <button type="button" className={`${arrow} right-3`} onClick={(e) => { e.preventDefault(); e.stopPropagation(); go(1); }} aria-label="Next photo">
            <ChevronRight className={large ? "h-5 w-5" : "h-4 w-4"} />
          </button>
          <div className="absolute inset-x-0 bottom-3 z-10 flex justify-center gap-1.5">
            {images.map((_, n) => (
              <button
                type="button"
                key={n}
                onClick={(e) => { e.preventDefault(); e.stopPropagation(); setI(n); }}
                className={`h-2 rounded-full shadow transition-all duration-300 ${n === i ? "w-6 bg-white" : "w-2 bg-white/60 hover:bg-white/90"}`}
                aria-label={`Show photo ${n + 1}`}
              />
            ))}
          </div>
        </>
      )}

      <span className={`pointer-events-none absolute top-3 right-3 z-10 flex items-center gap-1.5 rounded-full bg-black/45 px-2.5 py-1 text-xs text-white backdrop-blur transition-opacity ${large ? "" : "opacity-0 group-hover/car:opacity-100"}`}>
        <Expand className="h-3.5 w-3.5" /> {many ? `${i + 1} / ${images.length}` : "View"}
      </span>

      {open && <Lightbox images={images} start={i} onClose={() => setOpen(false)} />}
    </div>
  );
}
