import Link from "next/link";
import { ArrowLeft, Layers } from "lucide-react";

interface PhasePreviewShellProps {
  phaseLabel: string;
  title: string;
  description: string;
}

export function PhasePreviewShell({
  phaseLabel,
  title,
  description,
}: PhasePreviewShellProps) {
  return (
    <section className="bg-surface-warm py-16 lg:py-24">
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
        <span className="inline-flex items-center gap-2 rounded-full bg-brand-green-soft px-3.5 py-1.5 text-xs font-bold text-brand-green-text">
          <Layers className="h-3.5 w-3.5" aria-hidden="true" />
          {phaseLabel}
        </span>
        <h1 className="font-display mt-4 text-3xl font-bold text-text-primary sm:text-4xl">
          {title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-text-secondary">
          {description}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-brand-green px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-green-hover"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Ana Sayfaya Dön</span>
          </Link>
          <Link
            href="/#hizli-iban"
            className="inline-flex min-h-[44px] items-center rounded-lg border border-border-warm bg-white px-5 text-sm font-semibold text-text-primary transition-colors hover:bg-surface-neutral"
          >
            Hızlı IBAN Hesapları
          </Link>
        </div>
      </div>
    </section>
  );
}
