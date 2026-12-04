import { readdirSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";
import type { ServiceCategory } from "@/types/site";
import { CATARACT_FIELD_PHOTOS, CATARACT_FIELD_VIDEO } from "@/data/gallery";
import type { ServiceGalleryAsset } from "@/data/service-details";
import { SERVICE_CATEGORIES } from "@/data/services";

const fieldPath = "/images/saha";
const photoExtensions = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif", ".gif"]);
const videoExtensions = new Set([".mp4", ".webm"]);
const videoPosterSuffix = ".poster.webp";
const fileOrder = new Intl.Collator("tr", { numeric: true });
const orderPrefix = /^\d+[._ -]+/;
const cataractVideoName = path.posix.basename(CATARACT_FIELD_VIDEO.src);

export interface FieldVideo {
  src: string;
  title: string;
  poster?: string;
  durationLabel?: string;
}

export interface FieldCover {
  url: string;
  alt: string;
  aspectRatio: number;
}

export async function getServiceFieldCover(
  photos: (ServiceGalleryAsset & { url: string })[],
  preferredFile?: string,
): Promise<FieldCover | undefined> {
  let firstLandscape: FieldCover | undefined;
  const preferredPhoto = preferredFile
    ? photos.find(({ url }) => path.posix.basename(url) === encodeURIComponent(preferredFile))
    : undefined;
  const candidates = preferredPhoto
    ? [preferredPhoto, ...photos.filter((photo) => photo !== preferredPhoto)]
    : photos;

  for (const { url, alt } of candidates) {
    const file = path.join(process.cwd(), "public", decodeURIComponent(url));
    const metadata = await sharp(file).metadata().catch(() => null);
    if (!metadata) continue;

    const { width, height } = metadata.autoOrient;
    const cover = { url, alt, aspectRatio: width / height };
    if (url === preferredPhoto?.url) return cover;
    if (width <= height) continue;
    if (cover.aspectRatio >= 1.5) return cover;
    firstLandscape ??= cover;
  }

  return firstLandscape;
}

export function getServiceFieldMedia(service: ServiceCategory) {
  const urlRoot = `${fieldPath}/${service.slug}/`;
  const directory = path.join(process.cwd(), "public", "images", "saha", service.slug);
  let files: string[];
  try {
    files = readdirSync(directory, { withFileTypes: true })
      .filter((entry) => entry.isFile())
      .map((entry) => entry.name)
      .sort((left, right) =>
        Number(orderPrefix.test(right)) - Number(orderPrefix.test(left)) ||
        fileOrder.compare(left, right),
      );
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    return { photos: [], videos: [] };
  }

  const isCataract = service.slug === "katarakt-ameliyatlari";
  const hasOptimizedCataractVideo = isCataract &&
    files.some((name) => name.replace(orderPrefix, "") === cataractVideoName);
  const photos: (ServiceGalleryAsset & { url: string })[] = [];
  const videos: FieldVideo[] = [];

  for (const name of files) {
    if (name.toLowerCase().endsWith(videoPosterSuffix)) continue;

    const extension = path.extname(name).toLowerCase();
    const baseName = name.replace(orderPrefix, "");
    const url = urlRoot + encodeURIComponent(name);
    if (photoExtensions.has(extension)) {
      const original = isCataract
        ? CATARACT_FIELD_PHOTOS.find((photo) => photo.imageUrl === urlRoot + encodeURIComponent(baseName))
        : undefined;
      const caption = original?.title ?? `${service.title} – Saha fotoğrafı ${photos.length + 1}`;
      photos.push({ url, caption, alt: original?.alt ?? caption });
    } else if (videoExtensions.has(extension)) {
      if (hasOptimizedCataractVideo && baseName === "video insani (1).mp4") continue;
      const knownVideo = isCataract && baseName === cataractVideoName ? CATARACT_FIELD_VIDEO : undefined;
      const posterName = path.parse(name).name + videoPosterSuffix;
      const poster = files.includes(posterName) ? urlRoot + encodeURIComponent(posterName) : undefined;
      videos.push({
        src: poster ? url : `${url}#t=0.1`,
        title: knownVideo?.title ?? `${service.title} – Saha videosu ${videos.length + 1}`,
        poster,
        durationLabel: knownVideo?.durationLabel,
      });
    }
  }

  return { photos, videos };
}

export function getGalleryFieldMedia() {
  const groups = SERVICE_CATEGORIES.map((service) => {
    const { photos, videos } = getServiceFieldMedia(service);
    return {
      videos,
      photos: photos.map(({ url, caption, alt }) => ({
        id: url,
        imageUrl: url,
        title: caption,
        alt,
        category: service.slug === "katarakt-ameliyatlari" ? "Katarakt" : service.title,
      })),
    };
  });

  return {
    photos: groups.flatMap((group) => group.photos),
    videos: groups.flatMap((group) => group.videos),
  };
}
