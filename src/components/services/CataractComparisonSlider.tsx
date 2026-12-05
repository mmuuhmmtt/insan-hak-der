"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Landmark } from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import type { FieldCover } from "@/data/field-media";

export function CataractComparisonSlider({
  fieldCover,
  fallbackImageUrl,
}: {
  fieldCover?: FieldCover;
  fallbackImageUrl: string | null;
}) {
  const [splitPercent, setSplitPercent] = useState(40);
  const [imageError, setImageError] = useState(false);
  const imageUrl = fieldCover?.url ?? fallbackImageUrl;

  return (
    <>
      <div className="overflow-hidden rounded-2xl border border-border-warm bg-white p-2 shadow-sm">
        <div
          className="relative aspect-video w-full overflow-hidden rounded-xl bg-[#102b16] select-none"
          style={fieldCover ? { aspectRatio: fieldCover.aspectRatio } : undefined}
        >
          {/* Right / Full Base Layer: Post-Surgery Crisp View */}
          {imageUrl && !imageError ? (
            <Image
              src={imageUrl}
              alt={fieldCover?.alt ?? "Katarakt ameliyatı sonrası net görüş temsili görünüm – İnsan Hak-Der"}
              fill
              sizes="(max-width: 1024px) 100vw, 65vw"
              loading="eager"
              fetchPriority="high"
              onError={() => setImageError(true)}
              className="object-cover object-[center_30%]"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-[#174622] via-[#246f32] to-[#0f2b15]" />
          )}

          {/* Left Clipped Layer: Cataract Blurred / Cloudy Vision */}
          <div
            aria-hidden="true"
            className="absolute inset-0 overflow-hidden"
            style={{
              clipPath: `inset(0 ${100 - splitPercent}% 0 0)`,
            }}
          >
            {imageUrl && !imageError ? (
              <Image
                src={imageUrl}
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 65vw"
                className="scale-[1.03] object-cover object-[center_30%] blur-[9px] brightness-105 contrast-75 saturate-50"
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-[#525b54] via-[#6e736b] to-[#3f4540] blur-sm" />
            )}
            <div className="absolute inset-0 bg-[#f6f1e4]/30" />
          </div>

          {/* Vertical Divider Line & Circular < > Handle */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 z-20 -translate-x-1/2"
            style={{ left: `${splitPercent}%` }}
          >
            <div className="mx-auto h-full w-[2.5px] bg-white shadow-[0_0_8px_rgba(0,0,0,0.45)]" />
            <span className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-border-warm bg-white text-brand-green-text shadow-lg">
              <ChevronLeft className="h-4 w-4 -mr-0.5" />
              <ChevronRight className="h-4 w-4 -ml-0.5" />
            </span>
          </div>

          {/* Interactive Range Control Overlay */}
          <input
            type="range"
            min={0}
            max={100}
            value={splitPercent}
            onChange={(e) => setSplitPercent(Number(e.target.value))}
            aria-label="Kataraktlı göz ve ameliyat sonrası görüş karşılaştırma kaydırıcısı"
            aria-valuetext={`Görselin yüzde ${splitPercent} kadarı kataraktlı göz görünümü`}
            className="absolute inset-0 z-30 h-full w-full cursor-ew-resize opacity-0"
          />
          <div className="pointer-events-none absolute inset-x-2 bottom-2 z-40 flex justify-between gap-2 text-center text-sm font-bold sm:inset-x-4 sm:bottom-4 sm:text-base">
            <span className="rounded-lg bg-surface-warm px-2.5 py-1.5 text-text-primary shadow-sm sm:px-4 sm:py-2">
              Kataraktlı göz
            </span>
            <span className="rounded-lg bg-brand-green px-2.5 py-1.5 text-white shadow-sm sm:px-4 sm:py-2">
              Ameliyattan sonra
            </span>
          </div>
        </div>
      </div>

    </>
  );
}

export function CataractSupportCallout() {
  return (
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-border-warm bg-surface-warm p-5 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-brand-green-text">
            AMELİYAT DESTEĞİ KAPSAMI
          </p>
          <p className="mt-1 text-sm leading-relaxed text-text-secondary">
            Ön muayene, steril katarakt ameliyatı, göz içi mercek, ilaçlar ve
            bandaj açılış kontrolü dahildir. Güncel ameliyat bedeli için bize
            ulaşabilir veya IBAN üzerinden destek olabilirsiniz.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2.5">
          <Link
            href="/bagis-yap?tur=katarakt-ameliyatlari"
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-brand-green px-4 text-xs font-semibold text-white transition-colors hover:bg-brand-green-hover sm:text-sm"
          >
            <Landmark className="h-4 w-4" aria-hidden="true" />
            <span>IBAN Hesapları</span>
          </Link>
          <a
            href={SITE_CONFIG.contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-brand-green-accent/40 bg-white px-4 text-xs font-semibold text-brand-green-text transition-colors hover:bg-brand-green-soft sm:text-sm"
          >
            <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
            <span>WhatsApp Bilgi Al</span>
          </a>
        </div>
      </div>
  );
}
