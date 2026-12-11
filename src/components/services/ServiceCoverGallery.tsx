"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import { ResponsiveMedia } from "@/components/shared/ResponsiveMedia";
import { useHorizontalSwipe } from "@/lib/use-horizontal-swipe";
import type { ServiceGalleryAsset } from "@/data/service-details";
import type { FieldCover } from "@/data/field-media";
import type { ServiceCategory } from "@/types/site";

interface ServiceCoverGalleryProps {
  service: Pick<ServiceCategory, "title" | "temporaryImageUrl" | "imageAlt" | "iconKey" | "accentTone">;
  items: ServiceGalleryAsset[];
  videos?: { src: string; title: string; poster?: string }[];
  cover?: ReactNode;
  fieldCover?: FieldCover;
}

const panelButtonClass =
  "inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border-warm bg-white text-brand-green-text hover:bg-brand-green-soft focus-visible:ring-2 focus-visible:ring-brand-green";

export function ServiceCoverGallery({ service, items, videos = [], cover, fieldCover }: ServiceCoverGalleryProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const media = [
    ...items.flatMap(({ url, alt, caption }) =>
      url ? [{ kind: "photo" as const, src: url, alt, title: caption, preview: url }] : [],
    ),
    ...videos.map(({ src, title, poster }) => ({
      kind: "video" as const,
      src,
      title,
      preview: poster ?? null,
    })),
  ];
  const active = activeIndex === null ? null : media[activeIndex];
  const swipe = useHorizontalSwipe((direction) => {
    if (media.length > 1) changeSlide(direction);
  });

  useEffect(() => {
    if (activeIndex !== null && dialog.current && !dialog.current.open) {
      dialog.current.showModal();
    }
  }, [activeIndex]);

  function changeSlide(direction: number) {
    setActiveIndex((index) =>
      index === null ? null : (index + direction + media.length) % media.length,
    );
  }

  return (
    <section aria-label={`${service.title} görselleri`} className="space-y-4">
      {cover ?? (
        <div className="overflow-hidden rounded-2xl border border-border-warm bg-white p-2 shadow-sm">
          <ResponsiveMedia
            src={fieldCover?.url ?? service.temporaryImageUrl}
            alt={fieldCover?.alt ?? service.imageAlt}
            aspectClass="aspect-video"
            aspectRatio={fieldCover?.aspectRatio}
            sizes="(max-width: 1023px) calc(100vw - 48px), (max-width: 1280px) 65vw, 800px"
            eager
            placeholderTitle={service.title}
            placeholderTone={service.accentTone}
            iconKey={service.iconKey}
            className="rounded-xl"
          />
        </div>
      )}

      <div>
        <h2 className="font-display text-xl font-semibold text-text-primary">
          Sahadan Fotoğraflar
        </h2>
        {media.length > 0 ? (
          <>
          <div className="mt-3 flex gap-2 overflow-x-auto p-1" role="group" aria-label="Saha görselleri">
            {media.map((item, index) => (
              <button
                key={item.src}
                type="button"
                aria-label={item.kind === "video" ? `${item.title} videosunu aç` : `${item.title} fotoğrafını aç`}
                aria-haspopup="dialog"
                onClick={() => setActiveIndex(index)}
                className="relative w-20 shrink-0 cursor-pointer overflow-hidden rounded-lg border border-border-warm bg-surface-warm-alt hover:border-brand-green focus-visible:ring-2 focus-visible:ring-brand-green sm:w-24"
              >
                {item.kind === "video" && !item.preview ? (
                  <video
                    src={item.src}
                    preload="metadata"
                    muted
                    playsInline
                    aria-hidden="true"
                    className="pointer-events-none block aspect-[4/3] w-full bg-black object-cover"
                  />
                ) : (
                  <ResponsiveMedia
                    src={item.preview}
                    alt=""
                    aspectClass="aspect-[4/3]"
                    sizes="(max-width: 639px) 80px, 96px"
                    iconKey={service.iconKey}
                  />
                )}
                {item.kind === "video" ? (
                  <span className="pointer-events-none absolute inset-0 grid place-items-center bg-black/35 text-white">
                    <span className="grid size-9 place-items-center rounded-full bg-black/65">
                      <Play className="size-4 fill-current" aria-hidden="true" />
                    </span>
                  </span>
                ) : null}
              </button>
            ))}
          </div>

          <dialog
            ref={dialog}
            aria-label={`${service.title} saha galerisi`}
            onClose={() => setActiveIndex(null)}
            onClick={(event) => {
              if (event.target === event.currentTarget) event.currentTarget.close();
            }}
            onKeyDown={(event) => {
              if (active?.kind !== "photo" || media.length < 2) return;
              if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
                event.preventDefault();
                changeSlide(event.key === "ArrowLeft" ? -1 : 1);
              }
            }}
            className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-1.5rem)] max-w-5xl rounded-2xl border border-border-warm bg-white p-0 text-text-primary shadow-2xl backdrop:bg-black/75"
          >
            {active ? (
              <div className="p-3 sm:p-4">
                <div className="mb-2 flex items-center justify-between gap-3">
                  <h3 className="text-sm font-semibold sm:text-base" aria-live="polite">
                    {active.title}
                  </h3>
                  <button type="button" aria-label="Paneli kapat" onClick={() => dialog.current?.close()} className={panelButtonClass}>
                    <X className="size-5" aria-hidden="true" />
                  </button>
                </div>
                {active.kind === "video" ? (
                  <video
                    key={active.src}
                    src={active.src}
                    poster={active.preview ?? undefined}
                    aria-label={active.title}
                    controls
                    playsInline
                    preload={active.preview ? "none" : "metadata"}
                    className="aspect-video max-h-[68dvh] w-full rounded-xl bg-black object-contain"
                  />
                ) : (
                  <div className="touch-[pan-y_pinch-zoom]" {...swipe}>
                    <ResponsiveMedia
                      key={active.src}
                      src={active.src}
                      alt={active.alt}
                      aspectClass="h-[min(66dvh,42rem)]"
                      sizes="(min-width: 1048px) 990px, calc(100vw - 56px)"
                      quality={85}
                      eager
                      objectFit="contain"
                      className="rounded-xl bg-surface-warm-alt"
                    />
                  </div>
                )}
                {media.length > 1 ? (
                  <div className="mt-2 flex items-center justify-center gap-4">
                    <button type="button" aria-label="Önceki medya" onClick={() => changeSlide(-1)} className={panelButtonClass}>
                      <ChevronLeft className="size-5" aria-hidden="true" />
                    </button>
                    <span className="text-sm tabular-nums text-text-secondary">
                      {(activeIndex ?? 0) + 1} / {media.length}
                    </span>
                    <button type="button" aria-label="Sonraki medya" onClick={() => changeSlide(1)} className={panelButtonClass}>
                      <ChevronRight className="size-5" aria-hidden="true" />
                    </button>
                  </div>
                ) : null}
              </div>
            ) : null}
          </dialog>
          </>
        ) : (
          <p className="mt-3 rounded-xl border border-border-warm bg-surface-warm px-4 py-3 text-sm text-text-secondary">
            Bu hizmete ait saha fotoğrafları yakında eklenecek.
          </p>
        )}
      </div>
    </section>
  );
}
