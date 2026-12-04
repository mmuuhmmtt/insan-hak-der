"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, Play } from "lucide-react";
import { FEATURED_VIDEO } from "@/data/homepage";
import type { GalleryMediaItem } from "@/data/gallery";
import { ResponsiveMedia } from "@/components/shared/ResponsiveMedia";

export function GalleryShowcaseSection({ photos }: { photos: GalleryMediaItem[] }) {
  const [videoActivated, setVideoActivated] = useState(false);

  return (
    <section
      id="galeri"
      className="bg-background py-14 lg:py-20 scroll-mt-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-brand-green-text">
              SAHADAN KARELER
            </p>
            <h2 className="font-display mt-1.5 text-[26px] leading-tight font-semibold text-text-primary lg:text-[34px]">
              Fotoğraf ve Video Galerisi
            </h2>
          </div>
          <Link
            href="/galeri"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-green-text underline-offset-4 hover:underline"
          >
            <span>Tüm Galeriye Git</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Video Facade (No iframe loaded until user interaction) */}
          <div className="lg:col-span-6">
            <div className="flex flex-col overflow-hidden rounded-2xl border border-border-subtle bg-surface-neutral shadow-xs">
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-surface-footer">
                {videoActivated && FEATURED_VIDEO.youtubeId ? (
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${FEATURED_VIDEO.youtubeId}?autoplay=1`}
                    title={FEATURED_VIDEO.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                ) : (
                  <>
                    <ResponsiveMedia
                      src={FEATURED_VIDEO.thumbnailUrl}
                      alt={FEATURED_VIDEO.title}
                      aspectClass="aspect-[16/9]"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 p-6 text-center text-white">
                      {FEATURED_VIDEO.youtubeId ? (
                        <button
                          type="button"
                          onClick={() => setVideoActivated(true)}
                          aria-label="Videoyu oynat"
                          className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-red text-white shadow-lg transition-transform hover:scale-105 cursor-pointer"
                        >
                          <Play className="ml-1 h-7 w-7 fill-current" aria-hidden="true" />
                        </button>
                      ) : (
                        <a
                          href={FEATURED_VIDEO.channelUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-brand-red px-5 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-105"
                        >
                          <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                          <span>YouTube Kanalımızı İzleyin</span>
                          <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </>
                )}
              </div>

              <div className="p-6">
                <span className="rounded-full bg-brand-red-soft px-3 py-1 text-xs font-semibold text-brand-red-text">
                  Video Galeri
                </span>
                <h3 className="mt-3 text-xl font-semibold text-text-primary">
                  {FEATURED_VIDEO.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                  {FEATURED_VIDEO.subtitle}
                </p>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4">
                  <span className="text-xs font-medium text-text-muted">
                    Video oynatıcı yalnızca tıklandığında yüklenir
                  </span>
                  <Link
                    href="/galeri"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-brand-green-text hover:underline underline-offset-4"
                  >
                    <span>Video Arşivini Gör</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* 2x2 Photo Grid */}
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
        </div>
      </div>
    </section>
  );
}
