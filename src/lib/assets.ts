import type { ImageMetadata } from "astro";

// Eager glob over all webp files in src/assets: gives build-time access to
// ImageMetadata so pages can pass src to the astro:assets <Image> component
// (which then generates optimized formats, srcset, and intrinsic dimensions).
const images = import.meta.glob("../assets/*.webp", { eager: true, import: "default" }) as Record<string, ImageMetadata>;

export function asset(name: string): ImageMetadata {
  const meta = images[`../assets/${name}`];
  if (!meta) throw new Error(`Missing image in src/assets: ${name}`);
  return meta;
}