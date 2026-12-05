"use client";

import { useState, type FormEvent } from "react";
import {
  CheckCircle2,
  ExternalLink,
  Mail,
  Send,
  UserCheck,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";
import { SERVICE_CATEGORIES } from "@/data/services";
import { CopyActionButton } from "@/components/shared/CopyActionButton";

type InquiryType =
  | "genel"
  | "gonullu"
  | "bagis-teyit"
  | "is-birligi";

const INQUIRY_OPTIONS: {
  id: InquiryType;
  label: string;
  hint: string;
}[] = [
  {
    id: "genel",
    label: "Genel Bilgi",
    hint: "Dernek faaliyetleri ve projeler hakkında sorularınız",
  },
  {
    id: "gonullu",
    label: "Gönüllülük",
    hint: "Ankara ve saha çalışmalarımızda gönüllü olmak için",
  },
  {
    id: "bagis-teyit",
    label: "Bağış Teyidi",
    hint: "Havale/EFT dekontu veya proje kodu bilgisi için",
  },
  {
    id: "is-birligi",
    label: "Kurumsal İş Birliği",
    hint: "STK, kurum ve ortak proje teklifleriniz için",
  },
];

interface FormErrors {
  fullName?: string;
  email?: string;
  message?: string;
  consent?: string;
}

export function ContactPageClient() {
  const [inquiryType, setInquiryType] = useState<InquiryType>("genel");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [relatedArea, setRelatedArea] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedSummary, setPreparedSummary] = useState<string | null>(null);

  const activeInquiry =
    INQUIRY_OPTIONS.find((item) => item.id === inquiryType) ??
    INQUIRY_OPTIONS[0];

  function validate(): FormErrors {
    const nextErrors: FormErrors = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = "Lütfen adınızı ve soyadınızı yazınız.";
    }
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = "Lütfen geçerli bir e-posta adresi giriniz.";
    }
    if (message.trim().length < 10) {
      nextErrors.message = "Lütfen mesajınızı en az 10 karakter olarak yazınız.";
    }
    if (!consent) {
      nextErrors.consent =
        "Mesajınızı hazırlayabilmemiz için iletişim onayını işaretlemeniz gerekir.";
    }
    return nextErrors;
  }

  function buildSummaryText() {
    const lines = [
      `Başvuru Türü: ${activeInquiry.label}`,
      `Ad Soyad: ${fullName.trim()}`,
      `E-posta: ${email.trim()}`,
    ];
    if (phone.trim()) {
      lines.push(`Telefon: ${phone.trim()}`);
    }
    if (relatedArea) {
      lines.push(`İlgili Çalışma Alanı: ${relatedArea}`);
    }
    lines.push("", "Mesaj:", message.trim());
    return lines.join("\n");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    // FAZ 8 backend API hazır olduğunda form doğrudan sunucuya gönderilecektir.
    setPreparedSummary(buildSummaryText());
  }

  function handleReset() {
    setPreparedSummary(null);
    setFullName("");
    setEmail("");
    setPhone("");
    setRelatedArea("");
    setMessage("");
    setConsent(false);
    setErrors({});
  }

  const mailtoHref = preparedSummary
    ? `mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(
        `[İnsan Hak-Der Web] ${activeInquiry.label} - ${fullName.trim()}`
      )}&body=${encodeURIComponent(preparedSummary)}`
    : "#";

  const inputBaseClass =
    "mt-1.5 min-h-[44px] w-full rounded-lg border border-border-subtle bg-surface-neutral px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted transition-colors focus:border-brand-green focus:bg-white focus:outline-none";

  return (
    <div className="rounded-2xl border border-border-warm bg-white p-6 shadow-xs sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border-subtle pb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-green-soft px-3 py-1 text-xs font-semibold text-brand-green-text">
            <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
            İletişim & Gönüllü Formu
          </span>
          <h2 className="font-display mt-2.5 text-2xl font-semibold text-text-primary">
            Bize Mesaj Gönderin
          </h2>
          <p className="mt-1 text-sm text-text-secondary">
            {activeInquiry.hint}
          </p>
        </div>
      </div>

      {preparedSummary ? (
        <div
          className="mt-6 rounded-xl border border-brand-green-accent/35 bg-brand-green-soft/60 p-5 sm:p-6"
          role="status"
          aria-live="polite"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="mt-0.5 h-6 w-6 shrink-0 text-brand-green"
              aria-hidden="true"
            />
            <div className="min-w-0 flex-1">
              <h3 className="font-display text-lg font-semibold text-text-primary">
                Mesajınız Hazırlandı
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-text-secondary">
                Otomatik form gönderim altyapısı (FAZ 8 yönetim paneli aşaması)
                henüz devreye alınmadığı için mesajınızı tek tıkla e-posta
                uygulamanızdan iletebilir veya metni kopyalayabilirsiniz.
              </p>

              <pre className="mt-4 overflow-x-auto rounded-lg border border-border-warm bg-white p-3.5 font-sans text-xs leading-relaxed whitespace-pre-wrap text-text-primary sm:text-sm">
                {preparedSummary}
              </pre>

              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={mailtoHref}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-brand-green px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-green-hover"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>E-posta ile Gönder</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <CopyActionButton
                  valueToCopy={preparedSummary}
                  defaultLabel="Mesajı Kopyala"
                  copiedLabel="Mesaj Kopyalandı"
                  announcementText="Hazırlanan iletişim mesajı panoya kopyalandı"
                  variant="subtle"
                />
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex min-h-[44px] items-center rounded-lg px-3 text-sm font-semibold text-text-secondary transition-colors hover:text-text-primary cursor-pointer"
                >
                  Yeni Mesaj Yaz
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
          {/* Inquiry Type Tabs */}
          <div>
            <span className="block text-xs font-bold uppercase tracking-wider text-text-muted">
              Başvuru / Mesaj Konusu
            </span>
            <div
              role="radiogroup"
              aria-label="Başvuru veya mesaj konusu"
              className="mt-2 grid grid-cols-1 gap-2 min-[360px]:grid-cols-2 sm:grid-cols-4"
            >
              {INQUIRY_OPTIONS.map((option) => {
                const isSelected = inquiryType === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setInquiryType(option.id)}
                    className={`min-h-[42px] rounded-lg border px-3 py-2 text-center text-xs font-semibold transition-colors cursor-pointer sm:text-sm ${
                      isSelected
                        ? "border-brand-green bg-brand-green text-white"
                        : "border-border-subtle bg-surface-neutral text-text-secondary hover:border-border-warm hover:text-text-primary"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-full-name"
                className="block text-sm font-semibold text-text-primary"
              >
                Ad Soyad <span className="text-brand-red">*</span>
              </label>
              <input
                id="contact-full-name"
                name="fullName"
                type="text"
                autoComplete="name"
                required
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (errors.fullName) {
                    setErrors((prev) => ({ ...prev, fullName: undefined }));
                  }
                }}
                placeholder="Örn. Ahmet Yılmaz"
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={
                  errors.fullName ? "contact-full-name-error" : undefined
                }
                className={inputBaseClass}
              />
              {errors.fullName ? (
                <p
                  id="contact-full-name-error"
                  className="mt-1 text-xs font-medium text-brand-red-text"
                >
                  {errors.fullName}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-sm font-semibold text-text-primary"
              >
                E-posta Adresi <span className="text-brand-red">*</span>
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) {
                    setErrors((prev) => ({ ...prev, email: undefined }));
                  }
                }}
                placeholder="ornek@eposta.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={
                  errors.email ? "contact-email-error" : undefined
                }
                className={inputBaseClass}
              />
              {errors.email ? (
                <p
                  id="contact-email-error"
                  className="mt-1 text-xs font-medium text-brand-red-text"
                >
                  {errors.email}
                </p>
              ) : null}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-phone"
                className="block text-sm font-semibold text-text-primary"
              >
                Telefon Numarası{" "}
                <span className="text-xs font-normal text-text-muted">
                  (İsteğe bağlı)
                </span>
              </label>
              <input
                id="contact-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="05XX XXX XX XX"
                className={inputBaseClass}
              />
            </div>

            <div>
              <label
                htmlFor="contact-area"
                className="block text-sm font-semibold text-text-primary"
              >
                İlgilendiğiniz Alan{" "}
                <span className="text-xs font-normal text-text-muted">
                  (İsteğe bağlı)
                </span>
              </label>
              <select
                id="contact-area"
                name="relatedArea"
                value={relatedArea}
                onChange={(e) => setRelatedArea(e.target.value)}
                className={inputBaseClass}
              >
                <option value="">Genel / Belirtmek istemiyorum</option>
                {SERVICE_CATEGORIES.map((service) => (
                  <option key={service.slug} value={service.title}>
                    {service.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block text-sm font-semibold text-text-primary"
            >
              Mesajınız <span className="text-brand-red">*</span>
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              required
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (errors.message) {
                  setErrors((prev) => ({ ...prev, message: undefined }));
                }
              }}
              placeholder={
                inquiryType === "gonullu"
                  ? "Bulunduğunuz il/ilçe, müsaitlik durumunuz ve destek olmak istediğiniz alanı kısaca paylaşabilirsiniz..."
                  : inquiryType === "bagis-teyit"
                  ? "Bağış tarihi, banka adı ve gönderici adını paylaşabilirsiniz..."
                  : "Sorunuzu veya talebinizi kısaca yazabilirsiniz..."
              }
              aria-invalid={Boolean(errors.message)}
              aria-describedby={
                errors.message ? "contact-message-error" : undefined
              }
              className={`${inputBaseClass} min-h-[132px] resize-y`}
            />
            {errors.message ? (
              <p
                id="contact-message-error"
                className="mt-1 text-xs font-medium text-brand-red-text"
              >
                {errors.message}
              </p>
            ) : null}
          </div>

          <div>
            <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-text-secondary sm:text-sm">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => {
                  setConsent(e.target.checked);
                  if (errors.consent) {
                    setErrors((prev) => ({ ...prev, consent: undefined }));
                  }
                }}
                aria-invalid={Boolean(errors.consent)}
                aria-describedby={
                  errors.consent ? "contact-consent-error" : undefined
                }
                className="mt-1 h-4 w-4 rounded border-border-subtle text-brand-green accent-brand-green"
              />
              <span>
                Paylaştığım iletişim bilgilerinin yalnızca talebime dönüş
                yapılması amacıyla kullanılmasını onaylıyorum.
              </span>
            </label>
            {errors.consent ? (
              <p
                id="contact-consent-error"
                className="mt-1 text-xs font-medium text-brand-red-text"
              >
                {errors.consent}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-text-muted">
              Doğrudan görüşme için:{" "}
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="font-semibold text-brand-green-text hover:underline tabular-nums"
              >
                {SITE_CONFIG.contact.phoneDisplay}
              </a>
            </p>

            <button
              type="submit"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-brand-green px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-green-hover cursor-pointer"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Mesajı Hazırla & Gönder</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
