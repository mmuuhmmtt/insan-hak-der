"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Eye, Landmark } from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";

const COMPARISON_IMAGE_URL =
  "https://insanhakder.org/wp-content/uploads/2025/05/IMG_6400-scaled-1.png";

const PRESETS = [
  { label: "Kataraktlı Göz (%80)", value: 80 },
  { label: "Yarı Yarıya (%50)", value: 50 },
  { label: "Ameliyat Sonrası (%15)", value: 15 },
] as const;

export function CataractComparisonSlider() {
  const [splitPercent, setSplitPercent] = useState(55);
  const [imageError, setImageError] = useState(false);

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-2xl border border-border-warm bg-white p-2 shadow-sm">
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#102b16] select-none">
          {/* Right / Full Base Layer: Post-Surgery Crisp View */}
          {!imageError ? (
            <Image
              src={COMPARISON_IMAGE_URL}
              alt="Katarakt ameliyatı sonrası net görüş temsili görünüm – İnsan Hak-Der"
              fill
              sizes="(max-width: 1024px) 100vw, 65vw"
              priority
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
            {!imageError ? (
              <Image
                src={COMPARISON_IMAGE_URL}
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

          {/* Top-Right Badge */}
          <span className="pointer-events-none absolute top-3 right-3 z-20 rounded-full border border-white/30 bg-black/45 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
            Temsilî görünüm
          </span>

          {/* Bottom-Left Label: Kataraktlı Göz */}
          <span className="pointer-events-none absolute bottom-3 left-3 z-20 rounded-full border border-white/60 bg-surface-warm/95 px-3.5 py-1.5 text-xs font-bold text-text-primary shadow-sm backdrop-blur-xs">
            Kataraktlı göz
          </span>

          {/* Bottom-Right Label: Ameliyattan Sonra */}
          <span className="pointer-events-none absolute right-3 bottom-3 z-20 rounded-full bg-brand-green px-3.5 py-1.5 text-xs font-bold text-white shadow-sm">
            Ameliyattan sonra
          </span>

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
        </div>

        {/* Interactive Level Bar & Presets */}
        <div className="flex flex-col gap-3 px-2 pt-3 pb-1.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-semibold text-text-secondary">
              <Eye className="h-3.5 w-3.5 text-brand-green-text" aria-hidden="true" />
              <span>Görüş Karşılaştırması:</span>
            </span>
            {PRESETS.map((preset) => {
              const isSelected = splitPercent === preset.value;
              return (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setSplitPercent(preset.value)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-brand-green text-white"
                      : "border border-border-subtle bg-surface-neutral text-text-secondary hover:text-text-primary"
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2.5 sm:min-w-[200px]">
            <label
              htmlFor="cataract-level-range"
              className="shrink-0 text-xs font-medium text-text-muted"
            >
              Kaydır:
            </label>
            <input
              id="cataract-level-range"
              type="range"
              min={0}
              max={100}
              value={splitPercent}
              onChange={(e) => setSplitPercent(Number(e.target.value))}
              className="h-1.5 w-full accent-brand-green cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Surgery Scope Callout + Direct Non-Card CTAs */}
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
    </div>
  );
}
