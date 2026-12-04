"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Info, ShieldCheck } from "lucide-react";
import {
  BANK_ACCOUNTS,
  DONATION_PURPOSE_OPTIONS,
} from "@/data/bank-accounts";
import { formatIbanDisplay, normalizeIban } from "@/lib/iban";
import type { CurrencyCode } from "@/types/site";
import { CopyActionButton } from "@/components/shared/CopyActionButton";
import { BankBrandMark } from "@/components/donation/BankBrandMark";

export function QuickIbanSection() {
  const [selectedPurposeKey, setSelectedPurposeKey] = useState(
    "filistin-ve-gazze-yardimlari"
  );
  const [selectedCurrencies, setSelectedCurrencies] = useState<
    Record<string, CurrencyCode>
  >({
    "vakif-katilim": "TRY",
    "albaraka-turk": "TRY",
    "kuveyt-turk": "TRY",
  });

  const activePurpose =
    DONATION_PURPOSE_OPTIONS.find((p) => p.key === selectedPurposeKey) ??
    DONATION_PURPOSE_OPTIONS[0];

  function handleCurrencyChange(bankId: string, currency: CurrencyCode) {
    setSelectedCurrencies((prev) => ({ ...prev, [bankId]: currency }));
  }

  return (
    <section
      id="hizli-iban"
      className="border-y border-border-warm bg-surface-warm-alt py-14 lg:py-20 scroll-mt-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-green-text">
              RESMİ DERNEK HESAPLARI
            </p>
            <h2 className="font-display mt-1.5 text-[26px] leading-tight font-semibold text-text-primary lg:text-[34px]">
              IBAN ile Güvenli Bağış
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-text-secondary">
              Hassasiyetimiz gereği POS cihazı ve kredi kartı ile bağış
              yapılamamaktadır. Bağışlarınızdan hiçbir kesinti yapılmadan
              resmi katılım bankası hesaplarımıza EFT/havale (açıklama koduyla)
              veya iletişim yoluyla ulaştırabilirsiniz.
            </p>
          </div>

          <Link
            href="/bagis-yap"
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-lg bg-brand-green px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-green-hover"
          >
            <span>Tüm Bağış Sayfasına Git</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* 3-Step Visual Guide */}
        <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            {
              step: "1",
              title: "Bağış Türünü Seçin",
              desc: "Açıklama kodunun otomatik hazırlanması için niyetinizi belirleyin.",
            },
            {
              step: "2",
              title: "IBAN ve Alıcıyı Kopyalayın",
              desc: "Tek dokunuşla boşluksuz IBAN numarasını ve hesap sahibi adını panoya alın.",
            },
            {
              step: "3",
              title: "Açıklamayı Ekleyip Gönderin",
              desc: "Banka uygulamanızın açıklama alanına kopyaladığınız kodu yapıştırın.",
            },
          ].map((item) => (
            <div
              key={item.step}
              className="flex items-start gap-3 rounded-xl border border-border-warm bg-white/90 p-4"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-green text-sm font-bold text-white tabular-nums">
                {item.step}
              </span>
              <div>
                <p className="text-sm font-semibold text-text-primary">
                  {item.title}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-text-secondary">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Description Code Generator */}
        <div className="mt-6 rounded-2xl border border-border-warm bg-white p-5 shadow-xs sm:p-6">
          <div className="grid grid-cols-1 items-end gap-4 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <label
                htmlFor="quick-donation-purpose"
                className="block text-sm font-semibold text-text-primary"
              >
                Bağış Türü / Hizmet Seçimi
              </label>
              <select
                id="quick-donation-purpose"
                value={selectedPurposeKey}
                onChange={(e) => setSelectedPurposeKey(e.target.value)}
                className="mt-1.5 min-h-[46px] w-full rounded-lg border border-border-subtle bg-surface-neutral px-3.5 text-sm font-medium text-text-primary focus:border-brand-green focus:bg-white focus:outline-none"
              >
                <optgroup label="Temel Bağış Türleri">
                  {DONATION_PURPOSE_OPTIONS.filter((o) => o.group === "genel").map(
                    (opt) => (
                      <option key={opt.key} value={opt.key}>
                        {opt.label}
                      </option>
                    )
                  )}
                </optgroup>
                <optgroup label="Hizmet Alanlarımız">
                  {DONATION_PURPOSE_OPTIONS.filter((o) => o.group === "hizmet").map(
                    (opt) => (
                      <option key={opt.key} value={opt.key}>
                        {opt.label}
                      </option>
                    )
                  )}
                </optgroup>
              </select>
            </div>

            <div className="lg:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">
                Havale / EFT Açıklama Kodu
              </p>
              <div className="mt-1.5 min-h-[46px] content-center wrap-anywhere rounded-lg border border-brand-green-accent/30 bg-brand-green-soft px-4 font-mono text-sm font-bold tracking-wide text-brand-green-text tabular-nums">
                {activePurpose.code}
              </div>
            </div>

            <div className="lg:col-span-3">
              <CopyActionButton
                valueToCopy={activePurpose.code}
                defaultLabel="Açıklamayı Kopyala"
                copiedLabel="Kod Kopyalandı"
                announcementText={`${activePurpose.code} açıklama kodu kopyalandı`}
                variant="primary"
                className="w-full min-h-[46px]"
              />
            </div>
          </div>
        </div>

        {/* 3 Real Participation Banks */}
        <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {BANK_ACCOUNTS.map((bank) => {
            const availableCurrencies = Object.keys(
              bank.accounts
            ) as CurrencyCode[];
            const currentCurrency =
              selectedCurrencies[bank.id] &&
              bank.accounts[selectedCurrencies[bank.id]]
                ? selectedCurrencies[bank.id]
                : availableCurrencies[0];
            const rawIban = bank.accounts[currentCurrency] ?? "";

            return (
              <article
                key={bank.id}
                className="flex flex-col rounded-2xl border border-border-warm bg-white p-5 shadow-xs transition-all duration-200 hover:border-brand-green-accent/45 hover:shadow-md sm:p-6"
              >
                <div className="flex items-start justify-between gap-3 border-b border-border-subtle pb-4">
                  <div className="flex items-center gap-3.5 sm:gap-4">
                    <BankBrandMark bankCode={bank.bankCode} />
                    <div>
                      <h3 className="text-lg font-bold leading-snug text-text-primary sm:text-[19px]">
                        {bank.bankName}
                      </h3>
                      <p className="mt-0.5 text-xs font-medium text-text-muted sm:text-sm">
                        Resmi Katılım Hesabı
                      </p>
                    </div>
                  </div>
                </div>

                {/* Currency Selector */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {availableCurrencies.map((cur) => (
                    <button
                      key={cur}
                      type="button"
                      onClick={() => handleCurrencyChange(bank.id, cur)}
                      className={`min-h-[38px] rounded-lg px-3.5 text-xs font-bold transition-colors cursor-pointer sm:text-sm ${
                        currentCurrency === cur
                          ? "bg-brand-green text-white shadow-2xs"
                          : "border border-border-subtle bg-surface-neutral text-text-secondary hover:text-text-primary"
                      }`}
                    >
                      {cur === "TRY" ? "TL (₺)" : cur}
                    </button>
                  ))}
                </div>

                {/* Recipient */}
                <div className="mt-4 flex items-center justify-between gap-2 rounded-xl bg-surface-neutral px-3.5 py-3">
                  <div className="min-w-0">
                    <span className="block text-xs font-medium text-text-muted">
                      Alıcı Adı
                    </span>
                    <span className="mt-0.5 block truncate text-[13px] font-semibold text-text-primary sm:text-sm">
                      {bank.accountHolder}
                    </span>
                  </div>
                  <CopyActionButton
                    valueToCopy={bank.accountHolder}
                    defaultLabel="Alıcı"
                    copiedLabel="Alındı"
                    announcementText="Alıcı adı kopyalandı"
                    variant="subtle"
                    className="min-h-[36px] shrink-0 px-3 py-1 text-xs"
                  />
                </div>

                {/* IBAN Display */}
                <div className="mt-3 rounded-xl border border-border-subtle bg-surface-warm p-4">
                  <span className="block text-xs font-semibold uppercase tracking-wide text-text-muted">
                    IBAN ({currentCurrency})
                  </span>
                  <p className="mt-1.5 font-mono wrap-anywhere text-[13.5px] font-bold tracking-tight text-text-primary tabular-nums sm:text-[15px] lg:text-[13.5px] xl:text-[15px]">
                    {formatIbanDisplay(rawIban)}
                  </p>
                </div>

                {bank.swiftCode ? (
                  <div className="mt-3 flex items-center justify-between rounded-xl border border-border-subtle px-3.5 py-2.5 text-xs sm:text-sm">
                    <span className="text-text-secondary">
                      SWIFT Kodu:{" "}
                      <strong className="font-mono text-text-primary tabular-nums">
                        {bank.swiftCode}
                      </strong>
                    </span>
                    <CopyActionButton
                      valueToCopy={bank.swiftCode}
                      defaultLabel="SWIFT"
                      copiedLabel="Kopyalandı"
                      announcementText="SWIFT kodu kopyalandı"
                      variant="subtle"
                      className="min-h-[34px] px-3 py-1 text-xs"
                    />
                  </div>
                ) : null}

                <div className="mt-auto pt-4">
                  <CopyActionButton
                    valueToCopy={normalizeIban(rawIban)}
                    defaultLabel="IBAN'ı Kopyala"
                    copiedLabel="IBAN Kopyalandı"
                    announcementText={`${bank.shortName} ${currentCurrency} IBAN numarası panoya kopyalandı`}
                    variant="soft"
                    className="w-full"
                  />
                </div>
              </article>
            );
          })}
        </div>

        {/* Donation Policy Notice */}
        <div className="mt-6 flex flex-col items-start justify-between gap-3 rounded-xl border border-border-warm bg-white px-5 py-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-2.5">
            <Info
              className="mt-0.5 h-5 w-5 shrink-0 text-brand-green-accent"
              aria-hidden="true"
            />
            <p className="text-xs leading-relaxed text-text-secondary sm:text-sm">
              <strong className="text-text-primary">
                Hassasiyetimiz gereği POS cihazı ve kredi kartı ile bağış
                yapılamamaktadır.
              </strong>{" "}
              Bağışlarınızdan hiçbir kesinti yapılmadan doğrudan ihtiyaç
              sahiplerine ulaştırmak üzere EFT/havale veya{" "}
              <Link
                href="/iletisim"
                className="font-semibold text-brand-green-text underline-offset-2 hover:underline"
              >
                iletişim yoluyla
              </Link>{" "}
              destek olabilirsiniz.
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-brand-green-text">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            Kredi Kartı / POS Yok
          </span>
        </div>
      </div>
    </section>
  );
}
