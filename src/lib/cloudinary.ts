export const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ?? "";

/**
 * Cloudinary URL for a public ID (e.g. "majisa/products/beds/king-bed-1").
 * f_auto/q_auto serve WebP/AVIF at an optimal quality; w_ resizes on the CDN.
 */
export function cloudinaryUrl(publicId: string, width?: number, quality?: number) {
  const t = ["f_auto", `q_${quality ?? "auto"}`, "c_limit", width ? `w_${width}` : null]
    .filter(Boolean)
    .join(",");
  return `https://res.cloudinary.com/${cloudName}/image/upload/${t}/${publicId}`;
}
