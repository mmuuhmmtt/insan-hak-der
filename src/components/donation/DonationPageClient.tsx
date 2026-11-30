"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  AlertCircle,
  CheckCircle2,
  HandCoins,
  Landmark,
  ShieldCheck,
} from "lucide-react";
import {
  BANK_ACCOUNTS,
  DONATION_POLICY_NOTE,
  GENERAL_DONATION_CODES,
} from "@/data/bank-accounts";
import { SERVICE_CATEGORIES } from "@/data/services";
import { formatIbanDisplay, normalizeIban } from "@/lib/iban";
import type { CurrencyCode } from "@/types/site";
import { CopyActionButton } from "@/components/shared/CopyActionButton";
import { BankBrandMark } from "@/components/donation/BankBrandMark";

interface PurposeOption {
  key: string;
  label: string;
  code: string;
  group: "genel" | "hizmet";
}

const PURPOSE_OPTIONS: PurposeOption[] = [
  ...GENERAL_DONATION_CODES.map((g) => ({
    key: g.code,
    label: g.label,
    code: g.code,
    group: "genel" as const,
  })),
  ...SERVICE_CATEGORIES.map((s) => ({
    key: s.slug,
    label: s.title,
    code: s.donationCode,
    group: "hizmet" as const,
  })),
];

const QUICK_PICKS = [
  "GENEL BAGIS",
  "ZEKAT",
  "FITRE",
  "SADAKA",
  "filistin-ve-gazze-yardimlari",
  "su-kuyusu-calismalari",
  "yetim-hamiligi",
  "kurban-calismalari",
];

const CURRENCY_LABELS: Record<CurrencyCode, string> = {
  TRY: "TL",
  USD: "Dolar (USD)",
  EUR: "Euro (EUR)",
};

function resolveInitialPurpose(turParam: string | null): string {
  if (!turParam) return "GENEL BAGIS";
  const normalized = turParam.trim().toLowerCase();
  const byKey = PURPOSE_OPTIONS.find(
    (opt) =>
      opt.key.toLowerCase() === normalized ||
      opt.code.toLowerCase() === normalized
  );
  return byKey ? byKey.key : "GENEL BAGIS";
}

export function DonationPageClient() {
  const searchParams = useSearchParams();
  const turParam = searchParams.get("tur");

  const [selectionOverride, setSelectionOverride] = useState<{
    turParam: string | null;
    key: string;
  } | null>(null);

  const selectedPurposeKey =
    selectionOverride && selectionOverride.turParam === turParam
      ? selectionOverride.key
      : resolveInitialPurpose(turParam);

  function setSelectedPurposeKey(key: string) {
    setSelectionOverride({ turParam, key });
  }

  const activePurpose =
    PURPOSE_OPTIONS.find((item) => item.key === selectedPurposeKey) ??
    PURPOSE_OPTIONS[0];

  return (
    <div className="space-y-8">
      {/* Policy Notice Banner */}
      <div
        role="note"
        className="rounded-2xl border border-brand-red/25 bg-brand-red-soft/60 p-5 sm:p-6"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-brand-red-text shadow-2xs">
              <AlertCircle className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-bold text-text-primary sm:text-base">
                {DONATION_POLICY_NOTE.headline}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-text-secondary">
                {DONATION_POLICY_NOTE.body}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap gap-2">
            <a
              href="#hesap-numaralari"
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-brand-green px-4 text-xs font-semibold text-white transition-colors hover:bg-brand-green-hover sm:text-sm"
            >
              <Landmark className="h-4 w-4" aria-hidden="true" />
              <span>IBAN Hesapları</span>
            </a>
            <a
              href="#elden-bagis"
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-border-warm bg-white px-4 text-xs font-semibold text-text-primary transition-colors hover:bg-surface-neutral sm:text-sm"
            >
              <HandCoins className="h-4 w-4 text-brand-green-text" aria-hidden="true" />
              <span>Elden / İletişim</span>
            </a>
          </div>
        </div>
      </div>

      {/* Step 1: Purpose & Description Code */}
      <section
        aria-labelledby="bagis-turu-baslik"
        className="rounded-2xl border border-border-warm bg-white p-5 shadow-xs sm:p-7"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-green-text">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              1. Adım • Açıklama Kodu Oluşturun
            </span>
            <h2
              id="bagis-turu-baslik"
              className="font-display mt-1 text-xl font-semibold text-text-primary sm:text-2xl"
            >
              Bağış Türünü Seçin ve Açıklama Kodunu Kopyalayın
            </h2>
          </div>
          {turParam && activePurpose.key !== "GENEL BAGIS" ? (
            <span className="rounded-full bg-brand-green-soft px-3 py-1 text-xs font-semibold text-brand-green-text">
              Seçili: {activePurpose.label}
            </span>
          ) : null}
        </div>

        {/* Quick Picks */}
        <div className="mt-4 flex flex-wrap gap-2">
          {QUICK_PICKS.map((pickKey) => {
            const opt = PURPOSE_OPTIONS.find((o) => o.key === pickKey);
            if (!opt) return null;
            const isSelected = activePurpose.key === opt.key;
            return (
              <button
                key={opt.key}
                type="button"
                onClick={() => setSelectedPurposeKey(opt.key)}
                className={`min-h-[38px] rounded-full px-3.5 text-xs font-semibold transition-colors cursor-pointer sm:text-sm ${
                  isSelected
                    ? "bg-brand-green text-white"
                    : "border border-border-subtle bg-surface-neutral text-text-secondary hover:border-border-warm hover:text-text-primary"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        {/* Selector + Code Output */}
        <div className="mt-5 grid grid-cols-1 items-end gap-4 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <label
              htmlFor="donation-page-purpose"
              className="block text-sm font-semibold text-text-primary"
            >
              Tüm Bağış Türleri ve Hizmet Alanları
            </label>
            <select
              id="donation-page-purpose"
              value={activePurpose.key}
              onChange={(e) => setSelectedPurposeKey(e.target.value)}
              className="mt-1.5 min-h-[46px] w-full rounded-lg border border-border-subtle bg-surface-neutral px-3.5 text-sm font-medium text-text-primary focus:border-brand-green focus:bg-white focus:outline-none"
            >
              <optgroup label="Genel Bağış Türleri">
                {PURPOSE_OPTIONS.filter((o) => o.group === "genel").map(
                  (opt) => (
                    <option key={opt.key} value={opt.key}>
                      {opt.label}
                    </option>
                  )
                )}
              </optgroup>
              <optgroup label="Hizmet Alanlarımız">
                {PURPOSE_OPTIONS.filter((o) => o.group === "hizmet").map(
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
              EFT / Havale Açıklama Kodu
            </p>
            <div className="mt-1.5 flex min-h-[46px] items-center rounded-lg border border-brand-green-accent/35 bg-brand-green-soft px-4 font-mono text-sm font-bold tracking-wide text-brand-green-text tabular-nums">
              {activePurpose.code}
            </div>
          </div>

          <div className="lg:col-span-3">
            <CopyActionButton
              valueToCopy={activePurpose.code}
              defaultLabel="Açıklamayı Kopyala"
              copiedLabel="Kod Kopyalandı"
              announcementText={`${activePurpose.code} açıklama kodu panoya kopyalandı`}
              variant="primary"
              className="min-h-[46px] w-full"
            />
          </div>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-text-secondary sm:text-sm">
          İpucu: Banka açıklama alanına{" "}
          <strong className="text-text-primary">{activePurpose.code}</strong>{" "}
          kodunun yanına ad-soyad ve telefon numaranızı eklemeniz, bağış teyidi
          ve bilgilendirme dönüşleri için kolaylık sağlar.
        </p>
      </section>

      {/* Step 2: Official Bank Accounts */}
      <section id="hesap-numaralari" className="scroll-mt-24">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-green-text">
            2. ADIM • RESMİ KATILIM BANKASI HESAPLARIMIZ
          </p>
          <h2 className="font-display mt-1.5 text-[28px] font-bold text-text-primary sm:text-[34px]">
            Hesap Numaraları
          </h2>
          <p className="mt-1 text-base text-text-secondary">
            Paylaştıkça Çoğalır Umutlar!
          </p>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {BANK_ACCOUNTS.map((bank) => {
            const currencyEntries = Object.entries(bank.accounts) as [
              CurrencyCode,
              string,
            ][];
            const primaryTryIban = bank.accounts.TRY ?? "";
            const fullShareSummary = [
              `Banka: ${bank.bankName}`,
              `Alıcı Adı: ${bank.accountHolder}`,
              primaryTryIban
                ? `TL IBAN: ${normalizeIban(primaryTryIban)}`
                : "",
              bank.swiftCode ? `SWIFT: ${bank.swiftCode}` : "",
              `Açıklama: ${activePurpose.code}`,
            ]
              .filter(Boolean)
              .join("\n");

            return (
              <article
                key={bank.id}
                className="flex flex-col rounded-2xl border border-border-warm bg-white p-5 shadow-xs sm:p-6"
              >
                {/* Bank Header */}
                <div className="flex items-center gap-3 border-b border-border-subtle pb-4">
                  <BankBrandMark bankCode={bank.bankCode} />
                  <div>
                    <h3 className="text-base font-bold text-text-primary">
                      {bank.bankName}
                    </h3>
                    <p className="text-xs text-text-muted">
                      Resmi Katılım Hesabı
                    </p>
                  </div>
                </div>

                {/* Recipient */}
                <div className="mt-4 flex items-center justify-between gap-2 rounded-xl bg-surface-neutral px-3.5 py-2.5">
                  <div className="min-w-0">
                    <span className="block text-[11px] font-medium text-text-muted">
                      Alıcı Adı
                    </span>
                    <span className="block truncate text-xs font-semibold text-text-primary sm:text-sm">
                      {bank.accountHolder}
                    </span>
                  </div>
                  <CopyActionButton
                    valueToCopy={bank.accountHolder}
                    defaultLabel="Kopyala"
                    copiedLabel="Alındı"
                    announcementText={`${bank.shortName} alıcı adı kopyalandı`}
                    variant="subtle"
                    className="min-h-[36px] shrink-0 px-2.5 py-1 text-xs"
                  />
                </div>

                {/* All Currency IBAN Rows Visible at Once */}
                <div className="mt-4 space-y-2.5">
                  {currencyEntries.map(([currency, rawIban]) => (
                    <div
                      key={currency}
                      className="rounded-xl border border-border-subtle bg-surface-warm p-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center rounded-md bg-white px-2 py-0.5 text-[11px] font-bold text-brand-green-text border border-border-warm">
                          {CURRENCY_LABELS[currency]}
                        </span>
                        <CopyActionButton
                          valueToCopy={normalizeIban(rawIban)}
                          defaultLabel="IBAN Kopyala"
                          copiedLabel="Kopyalandı"
                          announcementText={`${bank.shortName} ${CURRENCY_LABELS[currency]} IBAN numarası panoya kopyalandı`}
                          variant="soft"
                          className="min-h-[34px] px-2.5 py-1 text-xs"
                        />
                      </div>
                      <p className="mt-2 font-mono text-[13px] font-bold tracking-tight text-text-primary tabular-nums sm:text-[13.5px]">
                        {formatIbanDisplay(rawIban)}
                      </p>
                    </div>
                  ))}
                </div>

                {bank.swiftCode ? (
                  <div className="mt-3 flex items-center justify-between rounded-xl border border-border-subtle px-3.5 py-2.5 text-xs">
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
                      announcementText={`${bank.shortName} SWIFT kodu kopyalandı`}
                      variant="subtle"
                      className="min-h-[34px] px-2.5 py-1 text-xs"
                    />
                  </div>
                ) : null}

                {/* Full Copy Summary */}
                <div className="mt-auto pt-4">
                  <CopyActionButton
                    valueToCopy={fullShareSummary}
                    defaultLabel="Tüm Bilgileri Kopyala"
                    copiedLabel="Bilgiler Kopyalandı"
                    announcementText={`${bank.shortName} hesap ve açıklama özeti panoya kopyalandı`}
                    variant="primary"
                    className="w-full"
                  />
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border-warm bg-white px-5 py-3.5 text-xs text-text-secondary sm:text-sm">
          <span className="inline-flex items-center gap-2">
            <ShieldCheck
              className="h-4 w-4 shrink-0 text-brand-green-accent"
              aria-hidden="true"
            />
            <span>
              IBAN kopyalama butonları banka uygulamasına doğrudan yapıştırabilmeniz
              için boşluksuz formatta kopyalar.
            </span>
          </span>
          <Link
            href="/iletisim"
            className="font-semibold text-brand-green-text hover:underline"
          >
            Dekont / Bağış Teyidi Al →
          </Link>
        </div>
      </section>
    </div>
  );
}
