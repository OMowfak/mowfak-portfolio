import imageMap from "@/data/image-map.json";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * Returns the local copy of a remote image when `npm run images` has downloaded it,
 * otherwise the original Framer CDN URL.
 */
export function src(url: string): string {
  const local = (imageMap as Record<string, string>)[url];
  return local ? `${basePath}${local}` : url;
}
