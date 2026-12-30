"use client";

import Image, { type ImageLoaderProps } from "next/image";
import { Armchair } from "lucide-react";
import { cloudName, cloudinaryUrl } from "@/lib/cloudinary";
import type { Img } from "@/content/types";

type Props = {
  image: Img;
  sizes: string;
  priority?: boolean;
  className?: string;
};

const cloudinaryLoader = ({ src, width, quality }: ImageLoaderProps) => cloudinaryUrl(src, width, quality);

/**
 * Fills its (relatively positioned) parent.
 * - Full URL or /public path → next/image as usual
 * - Cloudinary public ID → resized/converted on Cloudinary's CDN
 * - No Cloudinary configured → neutral placeholder tile so layouts still work in dev
 */
export function SmartImage({ image, sizes, priority, className = "object-cover" }: Props) {
  // Full URL or a file in /public (e.g. "/images/products/bed1.jpg") → served by next/image directly
  const isUrl = /^(https?:\/\/|\/)/.test(image.src);

  if (!isUrl && !cloudName) {
    return (
      <div
        role="img"
        aria-label={image.alt}
        className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-sand to-line p-4 text-center text-muted"
      >
        <Armchair className="h-8 w-8 opacity-60" aria-hidden />
        <span className="text-xs">{image.alt}</span>
      </div>
    );
  }

  return (
    <Image
      src={image.src}
      alt={image.alt}
      fill
      sizes={sizes}
      priority={priority}
      className={className}
      loader={isUrl ? undefined : cloudinaryLoader}
    />
  );
}
