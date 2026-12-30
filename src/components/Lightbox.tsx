"use client";

import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { SmartImage } from "./SmartImage";
import type { Img } from "@/content/types";

/** Full-screen photo viewer with prev/next, keyboard and swipe. Rendered in a portal. */
export function Lightbox({ images, start, onClose }: { images: Img[]; start: number; onClose: () => void }) {
  const [i, setI] = useState(start);
  const [touchX, setTouchX] = useState<number | null>(null);
  const step = useCallback((d: number) => setI((x) => (x + d + images.length) % images.length), [images.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, step]);

  return createPortal(
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/92 backdrop-blur-sm"
      role="dialog"
      aria-modal
      aria-label="Photo viewer"
      data-lenis-prevent
      onClick={onClose}
      onTouchStart={(e) => setTouchX(e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX === null) return;
        const dx = e.changedTouches[0].clientX - touchX;
        if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
        setTouchX(null);
      }}
    >
      <button className="absolute top-4 right-4 z-10 rounded-full bg-white/10 p-2 text-white hover:bg-white/20" aria-label="Close"><X className="h-6 w-6" /></button>
      {images.length > 1 && (
        <>
          <button className="absolute left-3 z-10 rounded-full bg-white/10 p-3 text-white hover:bg-white/20" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Previous photo"><ChevronLeft className="h-7 w-7" /></button>
          <button className="absolute right-3 z-10 rounded-full bg-white/10 p-3 text-white hover:bg-white/20" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Next photo"><ChevronRight className="h-7 w-7" /></button>
        </>
      )}
      <div className="relative h-[82vh] w-[88vw]" onClick={(e) => e.stopPropagation()}>
        <SmartImage key={images[i].src} image={images[i]} sizes="90vw" className="animate-[fadein_.35s_ease] object-contain" />
      </div>
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 text-center text-sm text-white/80">
        <p>{images[i].alt}</p>
        {images.length > 1 && <p className="mt-1 text-white/50">{i + 1} / {images.length}</p>}
      </div>
    </div>,
    document.body,
  );
}
