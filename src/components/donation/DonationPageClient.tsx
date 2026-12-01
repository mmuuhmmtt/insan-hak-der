"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  HandCoins,
  Landmark,
  ShieldCheck,
} from "lucide-react";
import { BANK_ACCOUNTS, DONATION_POLICY_NOTE } from "@/data/bank-accounts";
import { SERVICE_CATEGORIES } from "@/data/services";
import { formatIbanDisplay, normalizeIban } from "@/lib/iban";
import type { CurrencyCode } from "@/types/site";
import { CopyActionButton } from "@/components/shared/CopyActionButton";
import { BankBrandMark } from "@/components/donation/BankBrandMark";

const CURRENCY_LABELS: Record<CurrencyCode, string> = {
  TRY: "TL",
  USD: "Dolar (USD)",
  EUR: "Euro (EUR)",
};

export function DonationPageClient() {
  const searchParams = useSearchParams();
  const turParam = searchParams.get("tur");

  const selectedService = turParam
    ? SERVICE_CATEGORIES.find(
        (service) => service.slug.toLowerCase() === turParam.trim().toLowerCase()
      ) ?? null
    : null;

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

      {/* Optional Selected Campaign Context */}
      {selectedService ? (
        <div className="flex flex-col justify-between gap-3 rounded-2xl border border-brand-green-accent/30 bg-brand-green-soft/60 px-5 py-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-brand-green-text">
              SEÇİLİ BAĞIŞ ALANI
            </p>
            <p className="font-display mt-0.5 text-lg font-semibold text-text-primary">
              {selectedService.title}
            </p>
            <p className="mt-0.5 text-xs text-text-secondary sm:text-sm">
              {selectedService.shortSummary}
            </p>
          </div>
          <Link
            href={`/hizmetlerimiz/${selectedService.slug}`}
            className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-lg border border-brand-green-accent/35 bg-white px-4 text-xs font-semibold text-brand-green-text transition-colors hover:bg-brand-green hover:text-white sm:text-sm"
          >
            <span>Çalışma Detayına Dön</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      ) : null}

      {/* Official Bank Accounts */}
      <section id="hesap-numaralari" className="scroll-mt-24">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-green-text">
            RESMİ KATILIM BANKASI HESAPLARIMIZ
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
            ]
              .filter(Boolean)
              .join("\n");

            return (
              <article
                key={bank.id}
                className="flex flex-col rounded-2xl border border-border-warm bg-white p-5 shadow-xs transition-all duration-200 hover:border-brand-green-accent/45 hover:shadow-md sm:p-6"
              >
                {/* Bank Header */}
                <div className="flex items-center gap-3.5 border-b border-border-subtle pb-4 sm:gap-4">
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
                    defaultLabel="Kopyala"
                    copiedLabel="Alındı"
                    announcementText={`${bank.shortName} alıcı adı kopyalandı`}
                    variant="subtle"
                    className="min-h-[36px] shrink-0 px-3 py-1 text-xs"
                  />
                </div>

                {/* All Currency IBAN Rows Visible at Once */}
                <div className="mt-4 space-y-2.5">
                  {currencyEntries.map(([currency, rawIban]) => (
                    <div
                      key={currency}
                      className="rounded-xl border border-border-subtle bg-surface-warm p-3.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center rounded-md border border-border-warm bg-white px-2.5 py-0.5 text-xs font-bold text-brand-green-text">
                          {CURRENCY_LABELS[currency]}
                        </span>
                        <CopyActionButton
                          valueToCopy={normalizeIban(rawIban)}
                          defaultLabel="IBAN Kopyala"
                          copiedLabel="Kopyalandı"
                          announcementText={`${bank.shortName} ${CURRENCY_LABELS[currency]} IBAN numarası panoya kopyalandı`}
                          variant="soft"
                          className="min-h-[34px] px-3 py-1 text-xs"
                        />
                      </div>
                      <p className="mt-2 font-mono text-[13.5px] font-bold tracking-tight text-text-primary tabular-nums sm:text-[15px] lg:text-[13.5px] xl:text-[15px]">
                        {formatIbanDisplay(rawIban)}
                      </p>
                    </div>
                  ))}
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
                      announcementText={`${bank.shortName} SWIFT kodu kopyalandı`}
                      variant="subtle"
                      className="min-h-[34px] px-3 py-1 text-xs"
                    />
                  </div>
                ) : null}

                {/* Full Copy Summary */}
                <div className="mt-auto pt-4">
                  <CopyActionButton
                    valueToCopy={fullShareSummary}
                    defaultLabel="Hesap Bilgilerini Kopyala"
                    copiedLabel="Bilgiler Kopyalandı"
                    announcementText={`${bank.shortName} hesap bilgileri panoya kopyalandı`}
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
