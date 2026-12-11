"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { ServiceCategory } from "@/types/site";
import { ServiceIcon } from "@/components/shared/ServiceIcon";

interface PortraitTheme {
  overlayTitle: string;
  gradientClass: string;
  backdropClass: string;
  showFullImage?: boolean;
}

const SERVICE_PORTRAIT_THEMES: Record<string, PortraitTheme> = {
  "filistin-ve-gazze-yardimlari": {
    overlayTitle: "FİLİSTİN & GAZZE",
    gradientClass: "from-[#6f1217]/95 via-[#8e171d]/55 to-transparent",
    backdropClass: "from-[#2d0a0d] via-[#5c1218] to-[#1a0709]",
  },
  "acil-yardim-calismalari": {
    overlayTitle: "ACİL YARDIM",
    gradientClass: "from-[#7c151a]/95 via-[#9c1d23]/55 to-transparent",
    backdropClass: "from-[#320a0d] via-[#661419] to-[#1d0708]",
  },
  "multeci-yardimlari": {
    overlayTitle: "MÜLTECİ YARDIMLARI",
    gradientClass: "from-[#253b4a]/95 via-[#335266]/55 to-transparent",
    backdropClass: "from-[#122029] via-[#213847] to-[#0b141a]",
  },
  "ramazan-calismalari": {
    overlayTitle: "RAMAZAN",
    gradientClass: "from-[#4b2d5e]/95 via-[#684082]/55 to-transparent",
    backdropClass: "from-[#241330] via-[#402354] to-[#150a1c]",
  },
  "kurban-calismalari": {
    overlayTitle: "KURBAN",
    gradientClass: "from-[#5d3311]/95 via-[#7c4619]/50 to-transparent",
    backdropClass: "from-[#2b1808] via-[#4a2b0f] to-[#1a0f05]",
  },
  "su-kuyusu-calismalari": {
    overlayTitle: "SU KUYUSU",
    gradientClass: "from-[#0e3c38]/95 via-[#155952]/55 to-transparent",
    backdropClass: "from-[#0a2926] via-[#134742] to-[#071d1a]",
  },
  "yetimhane-imari": {
    overlayTitle: "YETİMHANE İMARI",
    gradientClass: "from-[#1a432b]/95 via-[#26603e]/55 to-transparent",
    backdropClass: "from-[#0e2618] via-[#1a472d] to-[#08170e]",
  },
  "okul-ve-medrese-imari": {
    overlayTitle: "OKUL & MEDRESE & CAMİ",
    gradientClass: "from-[#14392c]/95 via-[#1e5441]/55 to-transparent",
    backdropClass: "from-[#0b241b] via-[#164232] to-[#081913]",
  },
  "yol-ve-kopru-imari": {
    overlayTitle: "YOL & KÖPRÜ",
    gradientClass: "from-[#3b3928]/95 via-[#57543b]/55 to-transparent",
    backdropClass: "from-[#1f1e14] via-[#383625] to-[#14130c]",
  },
  "keci-projesi": {
    overlayTitle: "KEÇİ & KOYUN PROJESİ",
    gradientClass: "from-[#5c3c13]/95 via-[#7d521b]/55 to-transparent",
    backdropClass: "from-[#2a1b08] via-[#4a310f] to-[#1a1105]",
  },
  "yetim-hamiligi": {
    overlayTitle: "YETİM HAMİLİĞİ",
    gradientClass: "from-[#133b1d]/95 via-[#1c562a]/55 to-transparent",
    backdropClass: "from-[#0f2f17] via-[#1c4d28] to-[#0a1f0f]",
  },
  "egitim-yardimlari": {
    overlayTitle: "EĞİTİM YARDIMLARI",
    gradientClass: "from-[#173b56]/95 via-[#22567d]/55 to-transparent",
    backdropClass: "from-[#0d2233] via-[#173c59] to-[#081621]",
  },
  "saglik-calismalari": {
    overlayTitle: "SAĞLIK YARDIMLARI",
    gradientClass: "from-[#15453d]/95 via-[#1e6357]/55 to-transparent",
    backdropClass: "from-[#0b2621] via-[#14453c] to-[#071714]",
  },
  "katarakt-ameliyatlari": {
    overlayTitle: "KATARAKT",
    gradientClass: "from-[#144323]/95 via-[#1f6234]/55 to-transparent",
    backdropClass: "from-[#0c2d17] via-[#174d29] to-[#091f10]",
  },
  "kuran-i-kerim-dagitimi": {
    overlayTitle: "KUR'ÂN-I KERÎM",
    gradientClass: "from-[#1b4024]/95 via-[#275c34]/55 to-transparent",
    backdropClass: "from-[#0f2414] via-[#1b4024] to-[#09170c]",
  },
  "kulturel-faaliyetler": {
    overlayTitle: "KÜLTÜREL FAALİYET",
    gradientClass: "from-[#4d2f45]/95 via-[#6e4363]/55 to-transparent",
    backdropClass: "from-[#291724] via-[#47293f] to-[#170c14]",
    showFullImage: true,
  },
  "insani-diplomasi": {
    overlayTitle: "İNSANİ DİPLOMASİ",
    gradientClass: "from-[#1d344f]/95 via-[#2b4d75]/55 to-transparent",
    backdropClass: "from-[#0f1d2e] via-[#1c3452] to-[#09121c]",
  },
  "yurtici-calismalar": {
    overlayTitle: "YURT İÇİ",
    gradientClass: "from-[#194225]/95 via-[#245e35]/55 to-transparent",
    backdropClass: "from-[#0e2615] via-[#1a4527] to-[#08170d]",
  },
  "yurtdisi-calismalar": {
    overlayTitle: "YURT DIŞI",
    gradientClass: "from-[#163f38]/95 via-[#205c52]/55 to-transparent",
    backdropClass: "from-[#0b241f] via-[#14423a] to-[#071714]",
  },
};

export function ServicePortraitCard({
  service,
  subLabel,
  variant = "portrait",
  sizes = "(min-width: 1440px) 320px, (min-width: 1024px) calc(25vw - 40px), 46vw",
}: {
  service: ServiceCategory;
  subLabel?: string;
  variant?: "portrait" | "landscape" | "slanted";
  sizes?: string;
}) {
  const [imageFailed, setImageFailed] = useState(false);
  const isLandscape = variant === "landscape" || variant === "slanted";
  const isSlanted = variant === "slanted";

  const theme: PortraitTheme = SERVICE_PORTRAIT_THEMES[service.slug] ?? {
    overlayTitle: service.title.toLocaleUpperCase("tr-TR"),
    gradientClass:
      service.accentTone === "red"
        ? "from-[#6f1217]/95 via-[#8e171d]/55 to-transparent"
        : "from-[#133b1d]/95 via-[#1c562a]/55 to-transparent",
    backdropClass:
      service.accentTone === "red"
        ? "from-[#2d0a0d] via-[#5c1218] to-[#1a0709]"
        : "from-[#0f2f17] via-[#1c4d28] to-[#0a1f0f]",
  };

  const hasImage = Boolean(service.temporaryImageUrl) && !imageFailed;

  return (
    <Link
      href={`/hizmetlerimiz/${service.slug}`}
      className="group flex min-w-0 flex-col items-center rounded-2xl sm:px-1 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand-green-accent/40"
    >
      <div
        className={`relative w-full overflow-hidden border border-border-warm/80 transition-[translate,scale,box-shadow] duration-300 ease-out motion-safe:group-hover:-translate-y-1 motion-safe:group-active:scale-[0.98] motion-reduce:transition-none group-hover:shadow-lg ${
          isSlanted
            ? "aspect-[16/10] sm:-skew-x-[4deg] rounded-xl shadow-sm group-hover:ring-2 group-hover:ring-brand-green-accent"
            : isLandscape
              ? "aspect-[16/10] rounded-xl shadow-sm"
              : "aspect-[4/5] rounded-xl sm:aspect-[9/15] sm:rounded-2xl shadow-md group-hover:shadow-xl"
        }`}
      >
        {/* Backdrop Fallback */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${theme.backdropClass}`}
        />

        {hasImage && service.temporaryImageUrl ? (
          <div
            className={`absolute inset-0 ${
              isSlanted && !theme.showFullImage ? "sm:skew-x-[4deg] sm:scale-[1.1]" : ""
            }`}
          >
            {theme.showFullImage ? (
              <Image
                src={service.temporaryImageUrl}
                alt=""
                aria-hidden="true"
                fill
                quality={85}
                sizes={sizes}
                className="scale-110 object-cover opacity-75 blur-xl"
              />
            ) : null}
            <Image
              src={service.temporaryImageUrl}
              alt={service.imageAlt}
              fill
              quality={85}
              sizes={sizes}
              onError={() => setImageFailed(true)}
              className={theme.showFullImage
                ? "object-contain object-center"
                : `object-cover ${
                    isLandscape ? "object-[center_24%]" : "object-center"
                  } transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.04] motion-reduce:transition-none`}
            />
          </div>
        ) : (
          <div
            className={`absolute inset-0 flex items-center justify-center opacity-25 ${
              isLandscape ? "pb-4 sm:pb-8" : "pb-8 sm:pb-16"
            } ${isSlanted ? "sm:skew-x-[4deg]" : ""}`}
          >
            <ServiceIcon
              iconKey={service.iconKey}
              className={isLandscape ? "size-10 text-white sm:size-14" : "size-14 text-white sm:size-24"}
            />
          </div>
        )}

        {/* Bottom Tinted Gradient Overlay */}
        <div
          className={`absolute inset-x-0 bottom-0 bg-gradient-to-t ${
            isLandscape ? "h-[68%]" : "h-[68%] sm:h-[58%]"
          } ${theme.gradientClass}`}
        />

        {/* Top Urgent Badge */}
        {service.accentTone === "red" ? (
          <span
            className={`absolute inline-flex items-center gap-1.5 rounded-full bg-brand-red/90 font-bold text-white shadow-xs backdrop-blur-xs ${
              isLandscape
                ? "top-2 left-2 px-2 py-0.5 text-[10px] sm:top-2.5 sm:left-3"
                : "top-2 left-2 px-2 py-0.5 text-[10px] sm:top-3.5 sm:left-3.5 sm:px-2.5 sm:py-1 sm:text-[11px]"
            } ${isSlanted ? "sm:skew-x-[4deg]" : ""}`}
          >
            <span
              className="h-1.5 w-1.5 rounded-full bg-white"
              aria-hidden="true"
            />
            Acil Destek
          </span>
        ) : null}

        {/* Bold Uppercase Title Overlaid Inside Card Bottom */}
        <div
          className={`absolute inset-x-0 bottom-0 text-center ${
            isLandscape ? "p-2 sm:p-3.5" : "p-2.5 sm:p-5"
          } ${isSlanted ? "sm:skew-x-[4deg]" : ""}`}
        >
          <span
            className={`font-display block leading-[1.08] font-extrabold tracking-tight text-white uppercase italic drop-shadow-sm ${
              isLandscape
                ? "text-[12px] sm:text-[17px]"
                : "text-sm sm:text-[23px]"
            }`}
          >
            {theme.overlayTitle}
          </span>
        </div>
      </div>

      {/* Centered Title-Case Label Below Card */}
      <span
        className={`wrap-anywhere text-center font-bold text-brand-green-text transition-colors group-hover:text-brand-green ${
          isLandscape ? "mt-2 text-xs sm:mt-2.5 sm:text-[15px]" : "mt-2 text-sm sm:mt-3.5 sm:text-base"
        }`}
      >
        {service.title}
      </span>
      {subLabel ? (
        <span className="mt-0.5 text-center text-[11px] font-medium text-text-muted">
          {subLabel}
        </span>
      ) : null}
    </Link>
  );
}
