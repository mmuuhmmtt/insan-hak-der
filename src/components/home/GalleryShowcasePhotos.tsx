import { randomInt } from "node:crypto";
import Link from "next/link";
import { connection } from "next/server";
import { ResponsiveMedia } from "@/components/shared/ResponsiveMedia";
import type { GalleryMediaItem } from "@/data/gallery";
import { getGalleryFieldMedia } from "@/data/field-media";
import { getManagedContent } from "@/data/cms-field-photos";

export async function GalleryShowcasePhotos() {
  await connection();
  const photosByCategory = new Map<string, GalleryMediaItem[]>();
  for (const photo of getGalleryFieldMedia((await getManagedContent())?.photos).photos) {
    const group = photosByCategory.get(photo.category);
    if (group) group.push(photo);
    else photosByCategory.set(photo.category, [photo]);
  }

  const categories = [...photosByCategory.values()];
  const photos = Array.from({ length: Math.min(4, categories.length) }, () => {
    const index = randomInt(categories.length);
    const [group] = categories.splice(index, 1);
    return group[randomInt(group.length)];
  });

  return (
    <div className="grid grid-cols-2 gap-4 lg:col-span-6">
      {photos.map((photo) => (
        <Link
          key={photo.id}
          href="/galeri"
          className="group relative overflow-hidden rounded-xl border border-border-subtle bg-white shadow-xs"
        >
          <ResponsiveMedia
            src={photo.imageUrl}
            alt={photo.alt}
            aspectClass="aspect-[4/3]"
            sizes="(max-width: 1024px) 50vw, 25vw"
            className="group-hover:[&_img]:scale-[1.04]"
          />
          <div className="bg-white p-3">
            <span className="block text-[11px] font-semibold text-brand-green-text">
              {photo.category}
            </span>
            <span className="mt-0.5 block truncate text-xs font-semibold text-text-primary sm:text-sm">
              {photo.title}
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
