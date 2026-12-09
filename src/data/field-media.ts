import { readdirSync, readFileSync } from "node:fs";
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
const optimizedVideoSources: Record<string, { optimized: string; original: string }> = {
  "katarakt-ameliyatlari": { optimized: cataractVideoName, original: "video insani (1).mp4" },
  "kurban-calismalari": { optimized: "kurban-saha.mp4", original: "IMG_3411_1.mp4" },
};

function compareFieldFiles(left: string, right: string) {
  return Number(orderPrefix.test(right)) - Number(orderPrefix.test(left)) ||
    fileOrder.compare(left, right);
}

function readPhotoOrder(directory: string) {
  const ranks = new Map<string, number>();
  try {
    const names: unknown = JSON.parse(readFileSync(path.join(directory, "siralama.json"), "utf8").trim());
    if (Array.isArray(names)) {
      for (const name of names) {
        if (typeof name === "string" && !ranks.has(name)) ranks.set(name, ranks.size);
      }
    }
  } catch (error) {
    if (!(error instanceof SyntaxError) && (error as NodeJS.ErrnoException).code !== "ENOENT") {
      throw error;
    }
  }
  return ranks;
}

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
  const candidates = photos.filter((photo) => photo !== preferredPhoto).sort((left, right) =>
    compareFieldFiles(decodeURIComponent(path.posix.basename(left.url)), decodeURIComponent(path.posix.basename(right.url)))
  );
  if (preferredPhoto) candidates.unshift(preferredPhoto);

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
      .sort(compareFieldFiles);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    return { photos: [], videos: [], firstListedPhotoFile: undefined };
  }

  const isCataract = service.slug === "katarakt-ameliyatlari";
  const videoOverride = optimizedVideoSources[service.slug];
  const skipOriginalVideo = videoOverride &&
    files.some((name) => name.replace(orderPrefix, "") === videoOverride.optimized)
    ? videoOverride.original
    : undefined;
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
      const isHaniyeMeeting = service.slug === "insani-diplomasi" &&
        baseName === "WhatsApp Image 2026-12-05 at 16.58.18.jpeg";
      const caption = isHaniyeMeeting
        ? "İsmail Haniye ile Filistin ve Gazze’nin durumu görüşüldü"
        : original?.title ?? `${service.title} – Saha fotoğrafı`;
      photos.push({ url, caption, alt: original?.alt ?? caption });
    } else if (videoExtensions.has(extension)) {
      if (skipOriginalVideo && baseName === skipOriginalVideo) continue;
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

  const ranks = readPhotoOrder(directory);
  const photoFile = (url: string) => decodeURIComponent(path.posix.basename(url));
  const rankOf = (url: string) => ranks.get(photoFile(url)) ?? Infinity;
  photos.sort((left, right) => rankOf(left.url) - rankOf(right.url));

  const firstPhoto = photos[0];
  const firstListedPhotoFile = firstPhoto && ranks.has(photoFile(firstPhoto.url))
    ? photoFile(firstPhoto.url)
    : undefined;

  return { photos, videos, firstListedPhotoFile };
}

export function getGalleryFieldMedia(managed?: Record<string, { url: string; caption: string; alt: string }[]>) {
  const groups = SERVICE_CATEGORIES.map((service) => {
    const { photos, videos } = getServiceFieldMedia(service);
    return {
      videos,
      photos: (managed?.[service.slug] ?? photos).map(({ url, caption, alt }) => ({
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
