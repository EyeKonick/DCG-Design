import type { ImageMetadata } from 'astro';

const all = import.meta.glob<{ default: ImageMetadata }>('../assets/images/*/*.jpg', { eager: true });

/** Client photo by "folder/name" (without .jpg). Throws if the file is missing, so typos fail the build. */
export function photo(name: string): ImageMetadata {
  const hit = all[`../assets/images/${name}.jpg`];
  if (!hit) throw new Error(`Missing photo: ${name}`);
  return hit.default;
}
