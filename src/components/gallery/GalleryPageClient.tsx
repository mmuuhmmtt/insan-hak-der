"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, Play, X, ZoomIn } from "lucide-react";
import {
  GALLERY_VIDEO_ITEMS,
  type GalleryMediaItem,
} from "@/data/gallery";
import type { FieldVideo } from "@/data/field-media";
import { ResponsiveMedia } from "@/components/shared/ResponsiveMedia";
import { useHorizontalSwipe } from "@/lib/use-horizontal-swipe";
import { CorporateVideoCard } from "@/components/shared/CorporateVideoCard";

type MediaTypeTab = "all" | "photos" | "videos";
const PHOTO_BATCH_SIZE = 24;

export function GalleryPageClient({ photos, videos }: { photos: GalleryMediaItem[]; videos: FieldVideo[] }) {
  const [mediaTab, setMediaTab] = useState<MediaTypeTab>("all");
  const [selectedCategory, setSelectedCategory] =
    useState("Tümü");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [visiblePhotoCount, setVisiblePhotoCount] = useState(PHOTO_BATCH_SIZE);
  const [activeVideoIds, setActiveVideoIds] = useState<Record<string, boolean>>(
    {}
  );

  const categories = Array.from(new Set(photos.map((photo) => photo.category)));
  const filteredPhotos =
    selectedCategory === "Tümü"
      ? photos
      : photos.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    if (lightboxIndex === null || filteredPhotos.length === 0) return;

    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredPhotos.length
        );
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
        );
      }
    }

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxIndex, filteredPhotos.length]);

  const showPhotos = mediaTab === "all" || mediaTab === "photos";
  const showVideos = mediaTab === "all" || mediaTab === "videos";
  const activePhoto = lightboxIndex === null ? null : filteredPhotos[lightboxIndex];
  const swipe = useHorizontalSwipe((direction) => {
    const total = filteredPhotos.length;
    if (total > 1) {
      setLightboxIndex((index) => index === null ? null : (index + direction + total) % total);
    }
  });

  function selectCategory(category: string) {
    setSelectedCategory(category);
    setVisiblePhotoCount(PHOTO_BATCH_SIZE);
  }

  return (
    <div className="space-y-10">
      {/* Top Controls */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-border-subtle bg-white p-4 shadow-2xs lg:flex-row lg:items-center">
        {/* Media Type Switcher */}
        <div role="tablist" aria-label="Medya türü" className="flex flex-wrap gap-2">
          {[
            { id: "all" as const, label: "Tümü" },
            {
              id: "photos" as const,
              label: `Fotoğraflar (${photos.length})`,
            },
            {
              id: "videos" as const,
              label: `Videolar (${GALLERY_VIDEO_ITEMS.length + videos.length})`,
            },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={mediaTab === tab.id}
              onClick={() => setMediaTab(tab.id)}
              className={`min-h-11 rounded-lg px-3 sm:px-4 text-sm font-semibold transition-colors cursor-pointer ${
                mediaTab === tab.id
                  ? "bg-brand-green text-white"
                  : "border border-border-subtle bg-surface-neutral text-text-secondary hover:text-text-primary"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Category Filter Pills (for photos) */}
        {showPhotos ? (
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              aria-pressed={selectedCategory === "Tümü"}
              onClick={() => selectCategory("Tümü")}
              className={`min-h-11 rounded-full px-3 text-xs font-semibold transition-colors cursor-pointer ${
                selectedCategory === "Tümü"
                  ? "bg-brand-green-soft text-brand-green-text border border-brand-green-accent/40"
                  : "border border-border-subtle bg-white text-text-secondary hover:text-text-primary"
              }`}
            >
              Tüm Kategoriler
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={selectedCategory === cat}
                onClick={() => selectCategory(cat)}
                className={`min-h-11 rounded-full px-3 text-xs font-semibold transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-brand-green-soft text-brand-green-text border border-brand-green-accent/40"
                    : "border border-border-subtle bg-white text-text-secondary hover:text-text-primary"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        ) : null}
      </div>

      {/* Photo Grid */}
      {showPhotos ? (
        <div>
          <div className="mb-5 flex items-center justify-between">
            <h2 className="font-display text-2xl font-semibold text-text-primary">
              Saha Fotoğrafları
            </h2>
            <span className="text-xs font-medium text-text-muted tabular-nums">
              {filteredPhotos.length} fotoğraf listeleniyor
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPhotos.slice(0, visiblePhotoCount).map((photo, index) => (
              <article
                key={photo.id}
                className="overflow-hidden rounded-xl border border-border-subtle bg-white shadow-2xs transition-shadow hover:shadow-md"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`${photo.title} fotoğrafını büyüt`}
                  className="relative block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand-green-accent/35"
                >
                  <ResponsiveMedia
                    src={photo.imageUrl}
                    alt={photo.alt}
                    aspectClass="aspect-[4/3]"
                    sizes="(min-width: 1280px) 392px, (min-width: 1024px) calc(33.3vw - 35px), (min-width: 640px) calc(50vw - 34px), calc(100vw - 32px)"
                    objectFit="contain"
                    className="bg-surface-neutral"
                  />
                  <span className="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white">
                    <ZoomIn className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>
                {photo.category !== "Katarakt" ? (
                  <div className="p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-brand-green-soft px-2.5 py-0.5 text-[11px] font-semibold text-brand-green-text">
                        {photo.category}
                      </span>
                      <span className="text-[11px] text-text-muted">
                        {photo.location}
                      </span>
                    </div>
                    <h3 className="mt-2 text-base font-semibold text-text-primary">
                      {photo.title}
                    </h3>
                  </div>
                ) : null}
              </article>
            ))}
          </div>
          {visiblePhotoCount < filteredPhotos.length ? (
            <button
              type="button"
              onClick={() => setVisiblePhotoCount((count) => count + PHOTO_BATCH_SIZE)}
              className="mx-auto mt-6 block min-h-11 cursor-pointer rounded-lg border border-border-subtle bg-white px-4 text-sm font-semibold text-brand-green-text hover:bg-brand-green-soft"
            >
              Daha fazla fotoğraf göster
            </button>
          ) : null}
        </div>
      ) : null}

      {/* Video Facade Grid */}
      {showVideos ? (
        <div>
          <h2 className="font-display mb-5 text-2xl font-semibold text-text-primary">
            Video Kayıtları ve Medya
          </h2>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {videos.map((video) => (
              <CorporateVideoCard
                key={video.src}
                {...video}
                durationLabel={video.durationLabel ?? ""}
                preload={video.poster ? "none" : "metadata"}
              />
            ))}
            {GALLERY_VIDEO_ITEMS.map((video) => {
              const isActivated = Boolean(activeVideoIds[video.id]);
              return (
                <article
                  key={video.id}
                  className="overflow-hidden rounded-2xl border border-border-subtle bg-white shadow-2xs"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-surface-footer">
                    {isActivated && video.youtubeId ? (
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1`}
                        title={video.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="h-full w-full border-0"
                      />
                    ) : (
                      <>
                        <ResponsiveMedia
                          src={video.thumbnailUrl}
                          alt={video.title}
                          aspectClass="aspect-[16/9]"
                          sizes="(max-width: 1024px) 100vw, 50vw"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/40 p-4">
                          {video.youtubeId ? (
                            <button
                              type="button"
                              onClick={() =>
                                setActiveVideoIds((prev) => ({
                                  ...prev,
                                  [video.id]: true,
                                }))
                              }
                              aria-label={`${video.title} videosunu oynat`}
                              className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-red text-white shadow-lg transition-transform hover:scale-105 cursor-pointer"
                            >
                              <Play className="ml-1 h-7 w-7 fill-current" aria-hidden="true" />
                            </button>
                          ) : (
                            <a
                              href={video.channelUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-brand-red px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-105"
                            >
                              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                              <span>YouTube Kanalında İzle</span>
                              <ExternalLink className="h-4 w-4" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                  <div className="p-5">
                    <span className="rounded-full bg-brand-red-soft px-2.5 py-0.5 text-[11px] font-semibold text-brand-red-text">
                      {video.category}
                    </span>
                    <h3 className="mt-2.5 text-lg font-semibold text-text-primary">
                      {video.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                      {video.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      ) : null}

      {/* Accessible Photo Lightbox */}
      {lightboxIndex !== null && activePhoto ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-[100] flex overflow-y-auto overscroll-contain bg-black/80 p-2 sm:p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative m-auto w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2 border-b border-border-subtle px-4 py-3">
              <div>
                <p className="text-sm font-semibold text-text-primary">
                  {activePhoto.title}
                </p>
                <p className="text-xs text-text-muted">
                  {activePhoto.category}
                  {activePhoto.location && ` • ${activePhoto.location}`}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                {activePhoto.imageUrl ? (
                  <a
                    href={activePhoto.imageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-9 items-center gap-1 rounded-lg px-2 text-xs font-semibold text-brand-green-text hover:bg-surface-neutral"
                  >
                    Orijinali aç
                    <ExternalLink className="size-3.5" aria-hidden="true" />
                  </a>
                ) : null}
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Görseli kapat"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle text-text-primary hover:bg-surface-neutral cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="relative touch-[pan-y_pinch-zoom] bg-surface-footer" {...swipe}>
              <ResponsiveMedia
                key={activePhoto.id}
                src={activePhoto.imageUrl}
                alt={activePhoto.alt}
                aspectClass="h-[min(66dvh,42rem)]"
                sizes="(min-width: 960px) 896px, calc(100vw - 32px)"
                quality={85}
                eager
                objectFit="contain"
              />

              {filteredPhotos.length > 1 ? (
                <>
                  <button
                    type="button"
                    aria-label="Önceki fotoğraf"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredPhotos.length) %
                          filteredPhotos.length
                      )
                    }
                    className="absolute top-1/2 left-3 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80 cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Sonraki fotoğraf"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length)
                    }
                    className="absolute top-1/2 right-3 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80 cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
