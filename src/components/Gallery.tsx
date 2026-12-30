"use client";

import { useState } from "react";
import { Maximize2 } from "lucide-react";
import { SmartImage } from "./SmartImage";
import { Lightbox } from "./Lightbox";
import type { Img } from "@/content/types";

/**
 * All photos at the same size in an even grid (used for project rooms).
 * Hover: the tile pops up and zooms. Click: full-screen viewer.
 */
export function Gallery({ images, columns = 2 }: { images: Img[]; columns?: 2 | 3 }) {
  const [active, setActive] = useState<number | null>(null);
  if (images.length === 0) return null;

  return (
    <div>
      <div className={`grid gap-3 ${columns === 3 ? "grid-cols-2 sm:grid-cols-3" : "grid-cols-2"}`}>
        {images.map((img, i) => (
          <button
            type="button"
            key={img.src}
            onClick={() => setActive(i)}
            className="group relative aspect-[4/3] cursor-zoom-in overflow-hidden rounded-2xl bg-sand shadow-sm transition-all duration-500 ease-out hover:z-10 hover:scale-[1.06] hover:shadow-2xl hover:shadow-wood/25 focus-visible:z-10 focus-visible:scale-[1.06]"
            aria-label={`Open photo ${i + 1}: ${img.alt}`}
          >
            <SmartImage image={img} sizes="(min-width: 1024px) 25vw, 50vw" priority={i < 2} className="object-cover transition-transform duration-700 ease-out group-hover:scale-110" />
            <span className="absolute top-2 right-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/85 text-wood-dark opacity-0 shadow backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
              <Maximize2 className="h-4 w-4" />
            </span>
          </button>
        ))}
      </div>
      {active !== null && <Lightbox images={images} start={active} onClose={() => setActive(null)} />}
    </div>
  );
}
