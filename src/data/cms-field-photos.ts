import { cacheLife } from "next/cache";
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

const movedCulturalPhotos = new Set(
  [2, 4].map((number) => "/images/saha/kulturel-faaliyetler/" +
    encodeURIComponent(`WhatsApp Image 2026-12-01 at 10.52.23 (${number}).jpeg`)),
);

async function readManagedContent(): Promise<ManagedContent | undefined> {
  if (!cmsOrigin) return undefined;

  try {
    const response = await fetch(`${cmsOrigin}/api/site-content/`, {
      cache: "no-store",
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
        const url = photo.url.startsWith("/images/saha/")
          ? photo.url.replace(/[^/]+$/, (name: string) => encodeURIComponent(decodeURIComponent(name)))
          : photo.url;
        if (!movedCulturalPhotos.has(url)) {
          groups[slug].push({ url, alt: photo.caption, caption: photo.caption, aspectRatio: photo.width / photo.height });
        }
      }
    }
    return { photos: groups, blog: content.blog, images: content.images, about: content.about };
  } catch {
    return undefined;
  }
}

async function cachedManagedContent() {
  "use cache";
  cacheLife({ stale: 30, revalidate: 30, expire: 86400 });
  return readManagedContent();
}

export const getManagedContent = cache(process.env.NODE_ENV === "production" ? cachedManagedContent : readManagedContent);

export function getManagedCover(photos: ManagedPhoto[]): FieldCover | undefined {
  const first = photos[0];
  return first && { url: first.url, alt: first.alt, aspectRatio: first.aspectRatio };
}
