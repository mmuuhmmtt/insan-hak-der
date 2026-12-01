import { BookOpen, Sparkles } from "lucide-react";
import type { ServiceSpiritualSection } from "@/data/service-quotes";

export function ServiceSpiritualQuotes({
  section,
}: {
  section: ServiceSpiritualSection;
}) {
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-wider text-brand-green-text">
        İLHAM VE MANEVÎ DAYANAĞIMIZ
      </p>
      <h2 className="font-display mt-1 text-2xl font-semibold text-text-primary sm:text-[28px]">
        {section.heading}
      </h2>

      <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
        {section.quotes.map((quote) => {
          const isAyet = quote.kind === "ayet";
          return (
            <article
              key={`${quote.kind}-${quote.source}`}
              className="flex flex-col justify-between rounded-2xl border border-brand-green-accent/25 bg-brand-green-soft/55 p-6 shadow-2xs"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-green px-3 py-1 text-xs font-bold text-white">
                  {isAyet ? (
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  {quote.badgeLabel}
                </span>
                <p className="font-display mt-4 text-base leading-relaxed font-semibold text-text-primary sm:text-lg">
                  &ldquo;{quote.text}&rdquo;
                </p>
              </div>
              <p className="mt-3 text-xs font-semibold text-brand-green-text">
                {quote.source}
              </p>
            </article>
          );
        })}
      </div>
    </div>
  );
}
