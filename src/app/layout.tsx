import type { Metadata } from "next";
import { Inter, Lora } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MobileBottomBar } from "@/components/layout/MobileBottomBar";
import { FloatingUtilityButtons } from "@/components/layout/FloatingUtilityButtons";
import { SiteMapBackground } from "@/components/layout/SiteMapBackground";

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin", "latin-ext"],
  weight: ["600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "İnsan Hak-Der | İnsan Hakları ve Hizmet Derneği",
    template: "%s | İnsan Hak-Der",
  },
  description:
    "İnsan Hakları ve Hizmet Derneği (İnsan Hak-Der); acil yardım, Filistin ve Gazze, su kuyusu, yetim hamiliği, yetimhane ve okul imarı başta olmak üzere birçok alanda insani yardım ve hak savunuculuğu yürütür.",
  icons: {
    icon: { url: "/images/logo/insan-hak-der-amblem.svg", type: "image/svg+xml", sizes: "any" },
    apple: "/images/logo/insan-hak-der-amblem.png",
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    siteName: "İnsan Hak-Der",
    title: "İnsan Hak-Der | İnsan Hakları ve Hizmet Derneği",
    description:
      "İnsani onuru koruyan yardım, umutla büyüyen yarınlar. Resmi katılım bankası IBAN hesaplarımızla güvenle destek olabilirsiniz.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="tr" className={`${lora.variable} ${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col site-map text-text-primary">
        <SiteMapBackground />
        <Script id="return-home-on-reload" strategy="beforeInteractive">{`
          (() => {
            const [navigation] = performance.getEntriesByType("navigation");
            if (navigation?.type !== "reload") return;

            if (location.pathname !== "/") {
              location.replace("/");
              return;
            }

            const previousRestoration = history.scrollRestoration;
            history.scrollRestoration = "manual";
            if (location.hash) history.replaceState(history.state, "", location.pathname + location.search);

            const resetScroll = () => requestAnimationFrame(() => {
              window.scrollTo({ top: 0, left: 0, behavior: "instant" });
              history.scrollRestoration = previousRestoration;
            });
            if (document.readyState === "complete") resetScroll();
            else window.addEventListener("load", resetScroll, { once: true });
          })();
        `}</Script>
        <a
          href="#icerik"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-brand-green focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Ana içeriğe atla
        </a>
        <SiteHeader />
        <main id="icerik" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <MobileBottomBar />
        <FloatingUtilityButtons />
      </body>
    </html>
  );
}
