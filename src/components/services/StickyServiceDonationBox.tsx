"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Building2, Phone, ShieldCheck } from "lucide-react";
import { BANK_ACCOUNTS } from "@/data/bank-accounts";
import { SITE_CONFIG } from "@/data/site-config";
import { formatIbanDisplay, normalizeIban } from "@/lib/iban";
import type { CurrencyCode, ServiceAccentTone } from "@/types/site";
import { CopyActionButton } from "@/components/shared/CopyActionButton";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";

interface StickyServiceDonationBoxProps {
  serviceSlug: string;
  serviceTitle: string;
  donationCode: string;
  accentTone: ServiceAccentTone;
}

export function StickyServiceDonationBox({
  serviceSlug,
  serviceTitle,
  donationCode,
  accentTone,
}: StickyServiceDonationBoxProps) {
  const [selectedBankId, setSelectedBankId] = useState(BANK_ACCOUNTS[0].id);
  const [currency, setCurrency] = useState<CurrencyCode>("TRY");

  const activeBank =
    BANK_ACCOUNTS.find((b) => b.id === selectedBankId) ?? BANK_ACCOUNTS[0];
  const availableCurrencies = Object.keys(activeBank.accounts) as CurrencyCode[];
  const activeCurrency = activeBank.accounts[currency]
    ? currency
    : availableCurrencies[0];
  const rawIban = activeBank.accounts[activeCurrency] ?? "";

  const isRed = accentTone === "red";

  return (
    <aside
      aria-label={`${serviceTitle} bağış kutusu`}
      className="rounded-2xl border border-border-warm bg-white p-5 shadow-sm sm:p-6"
    >
      <div
        className={`mb-4 h-1 w-full rounded-full ${
          isRed ? "bg-brand-red" : "bg-brand-green"
        }`}
      />
      <p
        className={`text-xs font-bold uppercase tracking-wider ${
          isRed ? "text-brand-red-text" : "text-brand-green-text"
        }`}
      >
        IBAN İLE DESTEK OLUN
      </p>
      <h2 className="font-display mt-1 text-xl font-bold text-text-primary">
        {serviceTitle} Bağışı
      </h2>
      <p className="mt-1.5 text-xs leading-relaxed text-text-secondary">
        Hassasiyetimiz gereği POS cihazı ve kredi kartı ile bağış
        yapılamamaktadır. Bağışlarınızdan hiçbir kesinti yapılmadan EFT/havale
        veya iletişim yoluyla ulaştırabilirsiniz.
      </p>

      {/* Recommended Description Code */}
      <div className="mt-5 rounded-xl border border-brand-green-accent/25 bg-brand-green-soft p-3.5">
        <span className="block text-[11px] font-semibold uppercase tracking-wide text-brand-green-text">
          Önerilen Havale / EFT Açıklaması
        </span>
        <div className="mt-2 flex items-center justify-between gap-2">
          <span className="font-mono text-sm font-bold text-brand-green-text tabular-nums">
            {donationCode}
          </span>
          <CopyActionButton
            valueToCopy={donationCode}
            defaultLabel="Kodu Kopyala"
            copiedLabel="Kopyalandı"
            announcementText={`${donationCode} açıklama kodu kopyalandı`}
            variant="primary"
            className="min-h-[36px] px-3 py-1 text-xs"
          />
        </div>
      </div>

      {/* Bank Tabs */}
      <div className="mt-5">
        <span className="block text-xs font-semibold text-text-primary">
          Katılım Bankası Seçin
        </span>
        <div className="mt-2 grid grid-cols-3 gap-1.5">
          {BANK_ACCOUNTS.map((bank) => {
            const active = bank.id === activeBank.id;
            return (
              <button
                key={bank.id}
                type="button"
                onClick={() => setSelectedBankId(bank.id)}
                className={`min-h-[40px] rounded-lg px-2 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? "bg-brand-green text-white"
                    : "border border-border-subtle bg-surface-neutral text-text-secondary hover:text-text-primary"
                }`}
              >
                {bank.shortName}
              </button>
            );
          })}
        </div>
      </div>

      {/* Currency & IBAN */}
      <div className="mt-4 rounded-xl border border-border-subtle bg-surface-warm p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-text-primary">
            <Building2 className="h-4 w-4 text-brand-green-text" aria-hidden="true" />
            {activeBank.bankName}
          </span>
          <div className="flex gap-1">
            {availableCurrencies.map((cur) => (
              <button
                key={cur}
                type="button"
                onClick={() => setCurrency(cur)}
                className={`rounded px-2 py-0.5 text-[11px] font-bold cursor-pointer ${
                  activeCurrency === cur
                    ? "bg-brand-green text-white"
                    : "bg-white text-text-secondary border border-border-subtle"
                }`}
              >
                {cur === "TRY" ? "TL" : cur}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-3 text-[11px] font-medium text-text-muted">
          Alıcı: <strong className="text-text-primary">{activeBank.accountHolder}</strong>
        </p>

        <p className="mt-2 font-mono text-[13px] font-bold tracking-tight text-text-primary tabular-nums break-all sm:break-normal">
          {formatIbanDisplay(rawIban)}
        </p>

        {activeBank.swiftCode ? (
          <p className="mt-1.5 text-[11px] text-text-secondary">
            SWIFT: <strong className="tabular-nums">{activeBank.swiftCode}</strong>
          </p>
        ) : null}

        <div className="mt-3.5">
          <CopyActionButton
            valueToCopy={normalizeIban(rawIban)}
            defaultLabel="IBAN'ı Kopyala"
            copiedLabel="IBAN Kopyalandı"
            announcementText={`${activeBank.shortName} ${activeCurrency} IBAN numarası kopyalandı`}
            variant="primary"
            className="w-full"
          />
        </div>
      </div>

      {/* Secondary Links */}
      <div className="mt-4 space-y-2.5">
        <Link
          href={`/bagis-yap?tur=${serviceSlug}`}
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-border-subtle bg-white px-4 text-sm font-semibold text-text-primary transition-colors hover:bg-surface-neutral"
        >
          <span>Tüm Banka Hesapları & Rehber</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>

        <a
          href={SITE_CONFIG.contact.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg border border-brand-green-accent/35 bg-brand-green-soft px-4 text-xs font-semibold text-brand-green-text transition-colors hover:bg-brand-green hover:text-white"
        >
          <WhatsAppIcon className="h-3.5 w-3.5" />
          <span>WhatsApp Bilgi & Dekont: {SITE_CONFIG.contact.secondaryPhoneDisplay}</span>
        </a>

        <a
          href={SITE_CONFIG.contact.phoneHref}
          className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg bg-surface-warm-alt px-4 text-xs font-semibold text-text-secondary transition-colors hover:text-text-primary"
        >
          <Phone className="h-3.5 w-3.5 text-brand-green-text" aria-hidden="true" />
          <span>Sabit Hat: {SITE_CONFIG.contact.phoneDisplay}</span>
        </a>
      </div>

      <p className="mt-4 inline-flex items-center gap-1.5 text-[11px] text-text-muted">
        <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-brand-green-accent" aria-hidden="true" />
        <span>Kredi kartı / POS kullanılmamaktadır.</span>
      </p>
    </aside>
  );
}
