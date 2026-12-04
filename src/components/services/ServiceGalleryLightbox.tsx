"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import type { ServiceGalleryAsset } from "@/data/service-details";
import { ResponsiveMedia } from "@/components/shared/ResponsiveMedia";
import type { ServiceIconKey } from "@/types/site";

interface ServiceGalleryLightboxProps {
  items: ServiceGalleryAsset[];
  serviceTitle: string;
  iconKey: ServiceIconKey;
}

export function ServiceGalleryLightbox({
  items,
  serviceTitle,
  iconKey,
}: ServiceGalleryLightboxProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const clickableIndexes = items
    .map((item, idx) => (item.url ? idx : -1))
    .filter((idx) => idx !== -1);

  useEffect(() => {
    if (activeIndex === null) return;
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setActiveIndex(null);
      } else if (e.key === "ArrowRight" && clickableIndexes.length > 1) {
        const currentPos = clickableIndexes.indexOf(activeIndex ?? 0);
        const nextIdx =
          clickableIndexes[(currentPos + 1) % clickableIndexes.length];
        setActiveIndex(nextIdx);
      } else if (e.key === "ArrowLeft" && clickableIndexes.length > 1) {
        const currentPos = clickableIndexes.indexOf(activeIndex ?? 0);
        const prevIdx =
          clickableIndexes[
            (currentPos - 1 + clickableIndexes.length) % clickableIndexes.length
          ];
        setActiveIndex(prevIdx);
      }
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeIndex, clickableIndexes]);

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
        {items.map((item, index) => {
          const canZoom = Boolean(item.url);
          return (
            <div
              key={`${item.caption}-${index}`}
              className="group overflow-hidden rounded-xl border border-border-subtle bg-white shadow-2xs"
            >
              {canZoom ? (
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`${item.caption} görselini büyüt`}
                  className="relative block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand-green-accent/35"
                >
                  <ResponsiveMedia
                    src={item.url}
                    alt={item.alt}
                    aspectClass="aspect-[4/3]"
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="group-hover:[&_img]:scale-[1.03]"
                  />
                  <span className="absolute right-2.5 bottom-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/55 text-white opacity-90 transition-opacity group-hover:opacity-100">
                    <ZoomIn className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>
              ) : (
                <ResponsiveMedia
                  src={null}
                  alt={item.alt}
                  aspectClass="aspect-[4/3]"
                  placeholderTitle={serviceTitle}
                  placeholderTone="warm"
                  iconKey={iconKey}
                />
              )}
              <p className="p-3 text-xs font-medium text-text-secondary">
                {item.caption}
              </p>
            </div>
          );
        })}
      </div>

      {/* Accessible Lightbox Dialog */}
      {activeIndex !== null && items[activeIndex]?.url ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={items[activeIndex].caption}
          className="fixed inset-0 z-[100] flex overflow-y-auto overscroll-contain bg-black/80 p-2 sm:p-4"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative m-auto w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-border-subtle px-4 py-3">
              <p className="text-sm font-semibold text-text-primary">
                {items[activeIndex].caption}
              </p>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Görseli kapat"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle text-text-primary hover:bg-surface-neutral cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-surface-footer">
              <ResponsiveMedia
                src={items[activeIndex].url}
                alt={items[activeIndex].alt}
                aspectClass="aspect-[16/10]"
                sizes="(min-width: 960px) 896px, calc(100vw - 32px)"
                objectPositionClass="object-contain"
              />

              {clickableIndexes.length > 1 ? (
                <>
                  <button
                    type="button"
                    aria-label="Önceki görsel"
                    onClick={() => {
                      const pos = clickableIndexes.indexOf(activeIndex);
                      setActiveIndex(
                        clickableIndexes[
                          (pos - 1 + clickableIndexes.length) %
                            clickableIndexes.length
                        ]
                      );
                    }}
                    className="absolute top-1/2 left-3 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80 cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Sonraki görsel"
                    onClick={() => {
                      const pos = clickableIndexes.indexOf(activeIndex);
                      setActiveIndex(
                        clickableIndexes[(pos + 1) % clickableIndexes.length]
                      );
                    }}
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
    </>
  );
}
