export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

/** Image shape used across all data files. Replace `src` with "/images/x.jpg" files in /public. */
export type ImageAsset = {
  src: string;
  alt: string;
};

/**
 * Local stock photo by Unsplash photo id. The photos were downloaded once into
 * /public/images/stock (as WebP), so the site never calls Unsplash at runtime.
 * REPLACE LATER: swap any `unsplash(...)` call in /data for `{ src: "/images/my-photo.webp", alt: "..." }`.
 */
export function unsplash(id: string, width?: number): string {
  void width; // kept so existing calls keep working; the local file is already sized (1600px wide)
  return `/images/stock/${id}.webp`;
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
