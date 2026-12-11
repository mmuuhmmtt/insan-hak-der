import { connection } from "next/server";
import { cache } from "react";
import type { FieldCover } from "@/data/field-media";
import type { BlogPost } from "@/data/blog";
import { cmsOrigin } from "@/data/cms-config";

type ManagedPhoto = { url: string; caption: string; alt: string; aspectRatio: number };

type ManagedContent = {
  photos: Record<string, ManagedPhoto[]>;
  blog: BlogPost[];
  images: Record<string, string>;
  about: { title: string; lead: string; story: string; video: string | null } | null;
};

export const getManagedContent = cache(async (): Promise<ManagedContent | undefined> => {
  if (!cmsOrigin) return undefined;
  await connection();

  try {
    const response = await fetch(`${cmsOrigin}/api/site-content/`, {
      next: { revalidate: process.env.NODE_ENV === "production" ? 30 : 0 },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return undefined;
    const content = await response.json();
    if (!content.photos || !Array.isArray(content.blog) || !content.images) return undefined;
    const groups: Record<string, ManagedPhoto[]> = {};
    for (const [slug, photos] of Object.entries(content.photos)) {
      if (!/^[a-z0-9-]+$/.test(slug) || !Array.isArray(photos)) return undefined;
      groups[slug] = [];
      for (const photo of photos) {
        if (typeof photo?.url !== "string" ||
          !["/images/saha/", "/cms-media/"].some((prefix) => photo.url.startsWith(`${prefix}${slug}/`)) ||
          typeof photo.caption !== "string" || !Number.isFinite(photo.width) || !Number.isFinite(photo.height) ||
          photo.width <= 0 || photo.height <= 0) return undefined;
        groups[slug].push({ url: photo.url, alt: photo.caption, caption: photo.caption, aspectRatio: photo.width / photo.height });
      }
    }
    return { photos: groups, blog: content.blog, images: content.images, about: content.about };
  } catch {
    return undefined;
  }
});

export function getManagedCover(photos: ManagedPhoto[]): FieldCover | undefined {
  const first = photos[0];
  return first && { url: first.url, alt: first.alt, aspectRatio: first.aspectRatio };
}
