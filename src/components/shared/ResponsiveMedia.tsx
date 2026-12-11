"use client";

import { useState } from "react";
import Image from "next/image";
import coverManifest from "@/data/field-covers.json";
import { ServiceIcon } from "@/components/shared/ServiceIcon";
import type { ServiceAccentTone, ServiceIconKey } from "@/types/site";

const fieldCovers: Record<string, { src: string; width: number }[]> = coverManifest;

interface ResponsiveMediaProps {
  src: string | null;
  alt: string;
  aspectClass?: string;
  aspectRatio?: number;
  sizes?: string;
  quality?: number;
  eager?: boolean;
  unoptimized?: boolean;
  objectFit?: "cover" | "contain";
  objectPositionClass?: string;
  placeholderTitle?: string;
  placeholderTone?: ServiceAccentTone | "warm";
  iconKey?: ServiceIconKey;
  className?: string;
}

/**
 * Modular media frame supporting fixed aspect ratios, focal points, and
 * brand-matched fallback slots until original association photos arrive.
 */
export function ResponsiveMedia({
  src,
  alt,
  aspectClass = "aspect-[16/10]",
  aspectRatio,
  sizes = "(max-width: 768px) 100vw, 33vw",
  quality,
  eager = false,
  unoptimized = false,
  objectFit = "cover",
  objectPositionClass = "object-center",
  placeholderTitle,
  placeholderTone = "warm",
  iconKey = "heart-handshake",
  className = "",
}: ResponsiveMediaProps) {
  const [hasError, setHasError] = useState(false);

  const variants = eager && src && objectFit === "cover" ? fieldCovers[src] : undefined;
  const showPlaceholder = !src || hasError;

  const placeholderBg =
    placeholderTone === "red"
      ? "bg-brand-red-soft text-brand-red-text border-brand-red/15"
      : placeholderTone === "green"
      ? "bg-brand-green-soft text-brand-green-text border-brand-green-accent/20"
      : "bg-surface-warm-alt text-text-secondary border-border-warm";

  return (
    <div
      className={`relative w-full overflow-hidden ${aspectClass} ${className}`}
      style={aspectRatio ? { aspectRatio } : undefined}
    >
      {showPlaceholder ? (
        <div
          className={`flex h-full w-full flex-col items-center justify-center border p-6 text-center ${placeholderBg}`}
          aria-hidden="true"
        >
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-white/85 shadow-sm">
            <ServiceIcon iconKey={iconKey} className="h-6 w-6" />
          </div>
          {placeholderTitle ? (
            <span className="max-w-[22ch] text-sm font-semibold tracking-tight">
              {placeholderTitle}
            </span>
          ) : null}
          <span className="mt-1 text-xs opacity-75">
            {hasError ? "Görsel yüklenemedi" : "Saha görseli güncellenecektir"}
          </span>
        </div>
      ) : variants?.length ? (
        // Static variants are encoded before deployment, including on the first visit.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={variants[variants.length - 1].src}
          srcSet={variants.map(item => item.src + " " + item.width + "w").join(", ")}
          sizes={sizes} alt={alt} fetchPriority="high"
          onError={() => setHasError(true)}
          className={`absolute inset-0 size-full object-cover ${objectPositionClass}`}
        />
      ) : (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          quality={quality}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : undefined}
          unoptimized={unoptimized}
          onError={() => setHasError(true)}
          className={`${objectFit === "contain" ? "object-contain" : "object-cover"} transition-transform duration-300 ${objectPositionClass}`}
        />
      )}
    </div>
  );
}
