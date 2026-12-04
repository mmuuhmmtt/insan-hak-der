"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUp } from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";

const CIRCLE_RADIUS = 20;
const CIRCLE_CIRCUMFERENCE = 2 * Math.PI * CIRCLE_RADIUS;

export function FloatingUtilityButtons() {
  const pathname = usePathname();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    function handleScroll() {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setScrollProgress(progress);
      setShowBackToTop(scrollTop > 220);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const hasMobileBottomBar = !pathname.startsWith("/bagis-yap");
  const bottomPositionClass = hasMobileBottomBar
    ? "bottom-[calc(5rem+env(safe-area-inset-bottom))] lg:bottom-6"
    : "bottom-[calc(1.25rem+env(safe-area-inset-bottom))] lg:bottom-6";
  const dashOffset = CIRCLE_CIRCUMFERENCE * (1 - scrollProgress);

  return (
    <>
      {/* Bottom-Left: Circular Scroll-Progress Back-to-Top Indicator */}
      <button
        type="button"
        onClick={scrollToTop}
        tabIndex={showBackToTop ? undefined : -1}
        aria-label="Sayfanın en yukarısına dön"
        className={`fixed left-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-white text-brand-green-text shadow-lg ring-1 ring-border-warm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand-green-accent/40 cursor-pointer lg:left-6 ${bottomPositionClass} ${
          showBackToTop
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-3 opacity-0"
        }`}
      >
        <svg
          className="absolute inset-0 h-full w-full -rotate-90"
          viewBox="0 0 48 48"
          aria-hidden="true"
        >
          <circle
            cx="24"
            cy="24"
            r={CIRCLE_RADIUS}
            fill="none"
            stroke="#eaf5ec"
            strokeWidth="3"
          />
          <circle
            cx="24"
            cy="24"
            r={CIRCLE_RADIUS}
            fill="none"
            stroke="#246f32"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={CIRCLE_CIRCUMFERENCE}
            strokeDashoffset={dashOffset}
          />
        </svg>
        <ArrowUp className="relative z-10 h-4 w-4" aria-hidden="true" />
      </button>

      {/* Bottom-Right: Floating WhatsApp Contact Button */}
      <a
        href={SITE_CONFIG.contact.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`WhatsApp üzerinden bilgi ve dekont paylaşımı (${SITE_CONFIG.contact.secondaryPhoneDisplay})`}
        className={`group fixed right-4 z-40 inline-flex h-12 items-center justify-center gap-0 rounded-full bg-[#25D366] px-3.5 text-white shadow-[0_6px_18px_rgba(37,211,102,0.34)] ring-2 ring-white transition-all duration-200 hover:-translate-y-0.5 hover:gap-2 hover:bg-[#1ebe5d] hover:px-4 hover:shadow-[0_10px_24px_rgba(37,211,102,0.42)] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[#25D366]/45 lg:right-6 ${bottomPositionClass}`}
      >
        <WhatsAppIcon className="h-5 w-5 shrink-0" />
        <span className="hidden max-w-0 overflow-hidden whitespace-nowrap text-xs font-bold tracking-tight transition-all duration-200 group-hover:max-w-[110px] lg:inline-block">
          WhatsApp
        </span>
      </a>
    </>
  );
}
