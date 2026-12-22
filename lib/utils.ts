export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

/** Image shape used across all data files. Replace `src` with "/images/x.jpg" files in /public. */
export type ImageAsset = {
  src: string;
  alt: string;
};

/**
 * Builds an Unsplash URL from a photo id. REPLACE LATER: swap any `unsplash(...)`
 * call in /data for `{ src: "/images/my-photo.jpg", alt: "..." }`.
 */
export function unsplash(id: string, width = 1600): string {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}`;
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
