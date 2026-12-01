"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUp } from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";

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
    ? "bottom-20 lg:bottom-6"
    : "bottom-5 lg:bottom-6";
  const dashOffset = CIRCLE_CIRCUMFERENCE * (1 - scrollProgress);

  return (
    <>
      {/* Bottom-Left: Circular Scroll-Progress Back-to-Top Indicator */}
      <button
        type="button"
        onClick={scrollToTop}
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
        aria-label="WhatsApp üzerinden bilgi ve dekont paylaşımı (0 553 553 59 99)"
        className={`group fixed right-4 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] p-3.5 text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1ebe5d] hover:shadow-xl focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[#25D366]/45 lg:right-6 ${bottomPositionClass}`}
      >
        <svg
          viewBox="0 0 24 24"
          className="h-6 w-6 fill-current"
          aria-hidden="true"
        >
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.78 14.07c-.24.67-1.4 1.28-1.94 1.36-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.37-.14-.19-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1.01-2.41.26-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.83 2.02.9 2.17.07.14.12.31.02.5-.09.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.29-.12.58.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.42.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.26.1 1.69.8 1.98.94.29.14.48.22.55.34.07.12.07.7-.17 1.37Z" />
        </svg>
        <span className="hidden max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-all duration-200 group-hover:max-w-[180px] group-hover:pr-1 lg:inline-block">
          WhatsApp Bilgi
        </span>
      </a>
    </>
  );
}
