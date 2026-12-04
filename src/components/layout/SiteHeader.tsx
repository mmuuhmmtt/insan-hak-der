"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  ChevronDown,
  HeartHandshake,
  Landmark,
  Mail,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";
import { SERVICE_CATEGORIES, SERVICE_GROUPS } from "@/data/services";

function SocialIcon({
  socialKey,
}: {
  socialKey: (typeof SITE_CONFIG.social)[number]["key"];
}) {
  if (socialKey === "facebook") {
    return (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
        <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 4v2.2H8v3h2.5V21h3Z" />
      </svg>
    );
  }
  if (socialKey === "x") {
    return (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117Z" />
      </svg>
    );
  }
  if (socialKey === "instagram") {
    return (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-none stroke-current" strokeWidth="2" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
      <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46A2.75 2.75 0 0 0 2.42 7.2 28.6 28.6 0 0 0 2 12a28.6 28.6 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95A28.6 28.6 0 0 0 22 12a28.6 28.6 0 0 0-.42-4.81ZM10 15.1V8.9L15.4 12 10 15.1Z" />
    </svg>
  );
}

interface DesktopHeaderBarProps {
  compact?: boolean;
  idPrefix: string;
  corporateOpen: boolean;
  servicesOpen: boolean;
  onOpenCorporate: () => void;
  onOpenServices: () => void;
  onToggleCorporate: () => void;
  onToggleServices: () => void;
  onScheduleClose: (target: "corporate" | "services") => void;
  onCancelClose: () => void;
  onCloseAll: () => void;
  onHomeClick: (event: MouseEvent<HTMLAnchorElement>) => void;
}

function DesktopHeaderBar({
  compact = false,
  idPrefix,
  corporateOpen,
  servicesOpen,
  onOpenCorporate,
  onOpenServices,
  onToggleCorporate,
  onToggleServices,
  onScheduleClose,
  onCancelClose,
  onCloseAll,
  onHomeClick,
}: DesktopHeaderBarProps) {
  return (
    <div
      className={`relative flex items-center justify-between ${
        compact ? "h-[90px]" : "h-[104px]"
      }`}
    >
      {/* Brand Logo */}
      <Link
        href="/"
        onClick={onHomeClick}
        className="group flex shrink-0 items-center gap-2.5 rounded-xl py-1 pr-2 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand-green-accent/35 xl:gap-3"
      >
        <Image
          src={SITE_CONFIG.logoUrl}
          alt="İnsan Hak-Der Amblemi"
          width={783}
          height={751}
          sizes={compact ? "80px" : "92px"}
          loading="eager"
          className={`w-auto shrink-0 object-contain transition-transform duration-200 group-hover:scale-[1.03] ${
            compact ? "h-[64px] xl:h-[74px]" : "h-[68px] xl:h-[86px]"
          }`}
        />
        <Image
          src={SITE_CONFIG.wordmarkUrl}
          alt="İnsan Hakları ve Hizmet Derneği — Human Rights and Aid Organization"
          width={495}
          height={188}
          unoptimized
          loading="eager"
          className={`w-auto shrink-0 object-contain transition-transform duration-200 group-hover:scale-[1.01] ${
            compact ? "h-[52px] xl:h-[60px]" : "h-[56px] xl:h-[70px]"
          }`}
        />
        <Image
          src={SITE_CONFIG.flagUrl}
          alt="Türk Bayrağı"
          width={120}
          height={120}
          unoptimized
          loading="eager"
          className={`w-auto shrink-0 object-contain transition-transform duration-200 group-hover:scale-[1.03] ${
            compact ? "h-[50px] xl:h-[58px]" : "h-[54px] xl:h-[68px]"
          }`}
        />
      </Link>

      {/* Desktop 7-Item Navigation */}
      <nav aria-label="Ana menü" className="flex items-center gap-0.5 xl:gap-1">
        <Link
          href="/"
          onClick={onHomeClick}
          className="rounded-lg px-2 py-2 text-[13px] font-semibold text-text-primary transition-colors hover:bg-surface-neutral hover:text-brand-green-text xl:px-3 xl:text-sm"
        >
          ANASAYFA
        </Link>

        {/* KURUMSAL Dropdown */}
        <div
          className="relative py-7"
          onMouseEnter={onOpenCorporate}
          onMouseLeave={() => onScheduleClose("corporate")}
        >
          <button
            type="button"
            aria-expanded={corporateOpen}
            aria-controls={`${idPrefix}-corporate-menu`}
            onClick={onToggleCorporate}
            className="inline-flex items-center gap-1 rounded-lg px-2 py-2 text-[13px] font-semibold text-text-primary transition-colors hover:bg-surface-neutral hover:text-brand-green-text cursor-pointer xl:px-3 xl:text-sm"
          >
            <span>KURUMSAL</span>
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-200 ${
                corporateOpen ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            />
          </button>

          {corporateOpen ? (
            <div
              id={`${idPrefix}-corporate-menu`}
              className="absolute top-full left-0 -mt-2 w-56 pt-2"
            >
              <div className="rounded-xl border border-border-subtle bg-white p-2 shadow-lg">
                <Link
                  href="/kurumsal/hakkimizda"
                  onClick={onCloseAll}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-text-primary hover:bg-brand-green-soft hover:text-brand-green-text"
                >
                  Hakkımızda
                </Link>
                <Link
                  href="/kurumsal/yonetim-kurulu"
                  onClick={onCloseAll}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-text-primary hover:bg-brand-green-soft hover:text-brand-green-text"
                >
                  Yönetim Kurulu
                </Link>
              </div>
            </div>
          ) : null}
        </div>

        {/* HİZMETLERİMİZ 4-Group Mega Menu */}
        <div
          className="static py-7"
          onMouseEnter={onOpenServices}
          onMouseLeave={() => onScheduleClose("services")}
        >
          <button
            type="button"
            aria-expanded={servicesOpen}
            aria-controls={`${idPrefix}-services-megamenu`}
            onClick={onToggleServices}
            className="inline-flex items-center gap-1 rounded-lg px-2 py-2 text-[13px] font-semibold text-text-primary transition-colors hover:bg-surface-neutral hover:text-brand-green-text cursor-pointer xl:px-3 xl:text-sm"
          >
            <span>HİZMETLERİMİZ</span>
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-200 ${
                servicesOpen ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            />
          </button>

          {servicesOpen ? (
            <div
              id={`${idPrefix}-services-megamenu`}
              onMouseEnter={onCancelClose}
              className="absolute top-full left-0 right-0 -mt-2 pt-2"
            >
              <div className="mx-auto max-w-[1160px] rounded-2xl border border-border-subtle bg-white p-6 shadow-xl">
                <div className="grid grid-cols-4 gap-6">
                  {SERVICE_GROUPS.map((group) => {
                    const items = SERVICE_CATEGORIES.filter(
                      (s) => s.groupId === group.id
                    );
                    return (
                      <div key={group.id}>
                        <p className="mb-2.5 border-b border-border-subtle pb-2 text-xs font-bold uppercase tracking-wider text-brand-green-text">
                          {group.label}
                        </p>
                        <ul className="space-y-1">
                          {items.map((item) => (
                            <li key={item.slug}>
                              <Link
                                href={`/hizmetlerimiz/${item.slug}`}
                                onClick={onCloseAll}
                                className="flex items-center justify-between rounded-md px-2 py-1.5 text-sm text-text-secondary transition-colors hover:bg-surface-warm hover:text-text-primary"
                              >
                                <span>{item.title}</span>
                                {item.accentTone === "red" ? (
                                  <span className="rounded-full bg-brand-red-soft px-1.5 py-0.5 text-[10px] font-bold text-brand-red-text">
                                    ACİL
                                  </span>
                                ) : null}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-brand-red-soft px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <span className="rounded-full bg-brand-red px-2.5 py-0.5 text-xs font-bold text-white">
                      ACİL
                    </span>
                    <span className="text-sm font-medium text-brand-red-text">
                      Filistin ve Gazze Yardımlarına resmi IBAN hesaplarımızla
                      doğrudan destek olabilirsiniz.
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Link
                      href="/hizmetlerimiz"
                      onClick={onCloseAll}
                      className="text-sm font-semibold text-text-primary underline-offset-4 hover:underline"
                    >
                      Tüm Hizmetleri Gör
                    </Link>
                    <Link
                      href="/bagis-yap?tur=filistin-ve-gazze-yardimlari"
                      onClick={onCloseAll}
                      className="rounded-lg bg-brand-red px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-red-hover"
                    >
                      Gazze Bağış Bilgisi →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </div>

        <Link
          href="/galeri"
          onClick={onCloseAll}
          className="rounded-lg px-2 py-2 text-[13px] font-semibold text-text-primary transition-colors hover:bg-surface-neutral hover:text-brand-green-text xl:px-3 xl:text-sm"
        >
          GALERİ
        </Link>
        <Link
          href="/blog"
          onClick={onCloseAll}
          className="rounded-lg px-2 py-2 text-[13px] font-semibold text-text-primary transition-colors hover:bg-surface-neutral hover:text-brand-green-text xl:px-3 xl:text-sm"
        >
          BLOG
        </Link>
        <Link
          href="/iletisim"
          onClick={onCloseAll}
          className="rounded-lg px-2 py-2 text-[13px] font-semibold text-text-primary transition-colors hover:bg-surface-neutral hover:text-brand-green-text xl:px-3 xl:text-sm"
        >
          İLETİŞİM
        </Link>

        <Link
          href="/bagis-yap"
          onClick={onCloseAll}
          className="ml-1.5 inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-lg bg-brand-green px-3.5 py-2 text-[13px] font-semibold text-white shadow-sm transition-colors hover:bg-brand-green-hover focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand-green-accent/35 xl:ml-2 xl:px-4 xl:text-sm"
        >
          <HeartHandshake className="h-4 w-4" aria-hidden="true" />
          <span>BAĞIŞ YAP</span>
        </Link>
      </nav>
    </div>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [corporateOpen, setCorporateOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileCorpOpen, setMobileCorpOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(true);
  const [isStickyActive, setIsStickyActive] = useState(false);
  const closeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    function onScroll() {
      const nextSticky = window.scrollY > 140;
      setIsStickyActive((prev) => {
        if (prev !== nextSticky) {
          setCorporateOpen(false);
          setServicesOpen(false);
        }
        return nextSticky;
      });
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setCorporateOpen(false);
        setServicesOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  function cancelPendingClose() {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }

  function scheduleMenuClose(target: "corporate" | "services") {
    cancelPendingClose();
    closeTimerRef.current = window.setTimeout(() => {
      if (target === "corporate") {
        setCorporateOpen(false);
      } else {
        setServicesOpen(false);
      }
    }, 140);
  }

  function closeDesktopMenus() {
    cancelPendingClose();
    setCorporateOpen(false);
    setServicesOpen(false);
  }

  function handleHomeNavigation(
    event: MouseEvent<HTMLAnchorElement>,
    closeAction: () => void
  ) {
    closeAction();
    if (pathname === "/") {
      event.preventDefault();
      if (window.location.hash) {
        window.history.replaceState(null, "", "/");
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function openCorporate() {
    cancelPendingClose();
    setCorporateOpen(true);
    setServicesOpen(false);
  }

  function openServices() {
    cancelPendingClose();
    setServicesOpen(true);
    setCorporateOpen(false);
  }

  function toggleCorporate() {
    setCorporateOpen((prev) => !prev);
    setServicesOpen(false);
  }

  function toggleServices() {
    setServicesOpen((prev) => !prev);
    setCorporateOpen(false);
  }

  return (
    <>
      {/* Top Accent Bar */}
      <div
        className="h-[3px] w-full bg-gradient-to-r from-brand-green via-brand-green-accent to-brand-red"
        aria-hidden="true"
      />

      {/* Desktop Tier 1 & Tier 2: Utility Strip + Floating Rounded Card (Normal Flow, Zero Border Glitch) */}
      <div className="relative z-40 hidden bg-surface-warm pb-2.5 lg:block">
        <div className="mx-auto flex h-12 max-w-[1380px] items-center justify-between px-8">
          <div className="flex items-center gap-4 text-xs font-medium text-text-secondary">
            {SITE_CONFIG.contact.phones.map((phone) => (
              <a
                key={phone.href}
                href={phone.href}
                className="inline-flex items-center gap-1.5 tabular-nums transition-colors hover:text-brand-green-text"
              >
                <Phone className="h-3.5 w-3.5 text-brand-green-accent" aria-hidden="true" />
                <span>{phone.display}</span>
              </a>
            ))}
            <span className="h-3 w-px bg-border-warm" aria-hidden="true" />
            <a
              href={`mailto:${SITE_CONFIG.contact.email}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-brand-green-text"
            >
              <Mail className="h-3.5 w-3.5 text-brand-green-accent" aria-hidden="true" />
              <span>{SITE_CONFIG.contact.email}</span>
            </a>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5" aria-label="Sosyal medya hesaplarımız">
              {SITE_CONFIG.social.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  title={item.label}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border-warm bg-white text-text-secondary transition-colors hover:border-brand-green-accent hover:bg-brand-green-soft hover:text-brand-green-text"
                >
                  <SocialIcon socialKey={item.key} />
                </a>
              ))}
            </div>

            <span className="mx-1 h-4 w-px bg-border-warm" aria-hidden="true" />

            <Link
              href="/bagis-yap#hesap-numaralari"
              onClick={closeDesktopMenus}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-brand-green px-3.5 text-xs font-semibold text-white shadow-2xs transition-colors hover:bg-brand-green-hover"
            >
              <Landmark className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Hesaplarımız</span>
            </Link>
          </div>
        </div>

        <div className="mx-auto max-w-[1380px] px-8">
          <div className="rounded-2xl border border-border-warm/90 bg-white px-5 shadow-[0_8px_28px_rgba(20,26,22,0.08)]">
            <DesktopHeaderBar
              idPrefix="floating"
              corporateOpen={!isStickyActive && corporateOpen}
              servicesOpen={!isStickyActive && servicesOpen}
              onOpenCorporate={openCorporate}
              onOpenServices={openServices}
              onToggleCorporate={toggleCorporate}
              onToggleServices={toggleServices}
              onScheduleClose={scheduleMenuClose}
              onCancelClose={cancelPendingClose}
              onCloseAll={closeDesktopMenus}
              onHomeClick={(e) => handleHomeNavigation(e, closeDesktopMenus)}
            />
          </div>
        </div>
      </div>

      {/* Desktop Scrolled Full-Width Sticky Header (Slides Smoothly Down Once Floating Card Scrolls Out) */}
      <header
        aria-hidden={!isStickyActive}
        className={`fixed inset-x-0 top-0 z-50 hidden border-b border-border-subtle bg-white shadow-sm transition-all duration-200 ease-out lg:block ${
          isStickyActive
            ? "translate-none opacity-100"
            : "-translate-y-full opacity-0 pointer-events-none"
        }`}
      >
        <div className="mx-auto max-w-[1380px] px-8">
          <DesktopHeaderBar
            compact
            idPrefix="sticky"
            corporateOpen={isStickyActive && corporateOpen}
            servicesOpen={isStickyActive && servicesOpen}
            onOpenCorporate={openCorporate}
            onOpenServices={openServices}
            onToggleCorporate={toggleCorporate}
            onToggleServices={toggleServices}
            onScheduleClose={scheduleMenuClose}
            onCancelClose={cancelPendingClose}
            onCloseAll={closeDesktopMenus}
            onHomeClick={(e) => handleHomeNavigation(e, closeDesktopMenus)}
          />
        </div>
      </header>

      {/* Mobile Sticky Header */}
      <header className="sticky top-0 z-50 border-b border-border-subtle bg-white lg:hidden">
        <div className="mx-auto flex h-[82px] max-w-[1380px] items-center justify-between gap-2 px-3 min-[360px]:px-4 sm:h-[92px] sm:px-6">
          <Link
            href="/"
            onClick={(e) => handleHomeNavigation(e, () => setMobileOpen(false))}
            className="group flex min-w-0 items-center gap-1.5 rounded-xl py-1 sm:gap-2.5"
          >
            <Image
              src={SITE_CONFIG.logoUrl}
              alt="İnsan Hak-Der Amblemi"
              width={783}
              height={751}
              sizes="(max-width: 640px) 56px, 70px"
              loading="eager"
              className="h-10 w-auto shrink-0 object-contain min-[360px]:h-[52px] sm:h-[66px]"
            />
            <Image
              src={SITE_CONFIG.wordmarkUrl}
              alt="İnsan Hakları ve Hizmet Derneği — Human Rights and Aid Organization"
              width={495}
              height={188}
              unoptimized
              loading="eager"
              className="h-8 w-auto min-w-0 object-contain min-[360px]:h-[42px] sm:h-[54px]"
            />
            <Image
              src={SITE_CONFIG.flagUrl}
              alt="Türk Bayrağı"
              width={120}
              height={120}
              unoptimized
              loading="eager"
              className="hidden h-[38px] w-auto shrink-0 object-contain min-[410px]:block sm:h-[52px]"
            />
          </Link>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <Link
              href="/bagis-yap"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-lg bg-brand-green px-2.5 sm:px-3 py-1.5 text-xs font-semibold text-white"
            >
              <HeartHandshake className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Bağış</span>
            </Link>
            <button
              type="button"
              aria-label={mobileOpen ? "Menüyü kapat" : "Menüyü aç"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border-subtle bg-white text-text-primary cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Accordion Drawer */}
      {mobileOpen ? (
        <div
          id="mobile-nav-drawer"
          className="fixed inset-x-0 top-[82px] z-50 h-[calc(100dvh-82px)] overflow-y-auto overscroll-contain border-t border-border-subtle bg-white px-4 py-5 sm:top-[92px] sm:h-[calc(100dvh-92px)] lg:hidden"
        >
          <nav aria-label="Mobil menü" className="space-y-1 pb-8">
            <Link
              href="/"
              onClick={(e) => handleHomeNavigation(e, () => setMobileOpen(false))}
              className="flex min-h-[46px] items-center rounded-lg px-3 text-base font-semibold text-text-primary hover:bg-surface-neutral"
            >
              ANASAYFA
            </Link>

            {/* Mobile Kurumsal Accordion */}
            <div>
              <button
                type="button"
                aria-expanded={mobileCorpOpen}
                onClick={() => setMobileCorpOpen((p) => !p)}
                className="flex min-h-[46px] w-full items-center justify-between rounded-lg px-3 text-base font-semibold text-text-primary hover:bg-surface-neutral cursor-pointer"
              >
                <span>KURUMSAL</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileCorpOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
              {mobileCorpOpen ? (
                <div className="ml-3 space-y-1 border-l-2 border-brand-green-soft pl-3">
                  <Link
                    href="/kurumsal/hakkimizda"
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[44px] items-center text-sm font-medium text-text-secondary"
                  >
                    Hakkımızda
                  </Link>
                  <Link
                    href="/kurumsal/yonetim-kurulu"
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[44px] items-center text-sm font-medium text-text-secondary"
                  >
                    Yönetim Kurulu
                  </Link>
                </div>
              ) : null}
            </div>

            {/* Mobile Hizmetlerimiz Accordion */}
            <div>
              <button
                type="button"
                aria-expanded={mobileServicesOpen}
                onClick={() => setMobileServicesOpen((p) => !p)}
                className="flex min-h-[46px] w-full items-center justify-between rounded-lg px-3 text-base font-semibold text-text-primary hover:bg-surface-neutral cursor-pointer"
              >
                <span>HİZMETLERİMİZ</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileServicesOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
              {mobileServicesOpen ? (
                <div className="ml-3 space-y-3 border-l-2 border-brand-green-soft py-2 pl-3">
                  {SERVICE_GROUPS.map((group) => (
                    <div key={group.id}>
                      <p className="mb-1 text-xs font-bold uppercase tracking-wider text-brand-green-text">
                        {group.label}
                      </p>
                      <div className="space-y-0.5">
                        {SERVICE_CATEGORIES.filter(
                          (s) => s.groupId === group.id
                        ).map((item) => (
                          <Link
                            key={item.slug}
                            href={`/hizmetlerimiz/${item.slug}`}
                            onClick={() => setMobileOpen(false)}
                            className="flex min-h-[40px] items-center justify-between rounded-md px-2 text-sm text-text-secondary hover:bg-surface-warm"
                          >
                            <span>{item.title}</span>
                            {item.accentTone === "red" ? (
                              <span className="rounded-full bg-brand-red-soft px-2 py-0.5 text-[10px] font-bold text-brand-red-text">
                                ACİL
                              </span>
                            ) : null}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>

            <Link
              href="/galeri"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[46px] items-center rounded-lg px-3 text-base font-semibold text-text-primary hover:bg-surface-neutral"
            >
              GALERİ
            </Link>
            <Link
              href="/blog"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[46px] items-center rounded-lg px-3 text-base font-semibold text-text-primary hover:bg-surface-neutral"
            >
              BLOG
            </Link>
            <Link
              href="/iletisim"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[46px] items-center rounded-lg px-3 text-base font-semibold text-text-primary hover:bg-surface-neutral"
            >
              İLETİŞİM
            </Link>

            <div className="space-y-2.5 pt-4">
              <Link
                href="/bagis-yap"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-brand-green px-4 text-base font-semibold text-white"
              >
                <HeartHandshake className="h-5 w-5" aria-hidden="true" />
                <span>BAĞIŞ YAP (IBAN BİLGİLERİ)</span>
              </Link>
              {SITE_CONFIG.contact.phones.map((phone) => (
                <a
                  key={phone.href}
                  href={phone.href}
                  className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg border border-border-subtle bg-surface-warm px-4 text-sm font-semibold text-text-primary tabular-nums"
                >
                  <Phone className="h-4 w-4 text-brand-green-text" aria-hidden="true" />
                  <span>
                    {phone.label}: {phone.display}
                  </span>
                </a>
              ))}
            </div>
          </nav>
        </div>
      ) : null}
    </>
  );
}
