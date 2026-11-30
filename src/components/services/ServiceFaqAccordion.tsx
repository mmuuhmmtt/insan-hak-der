"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { ServiceFaqItem } from "@/data/service-details";

export function ServiceFaqAccordion({ items }: { items: ServiceFaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (items.length === 0) return null;

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.question}
            className="overflow-hidden rounded-xl border border-border-subtle bg-white"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex min-h-[52px] w-full items-center justify-between gap-4 px-5 py-3.5 text-left text-sm font-semibold text-text-primary transition-colors hover:bg-surface-neutral cursor-pointer sm:text-base"
            >
              <span>{item.question}</span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-text-muted transition-transform duration-200 ${
                  isOpen ? "rotate-180 text-brand-green-text" : ""
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen ? (
              <div className="border-t border-border-subtle bg-surface-warm px-5 py-4 text-sm leading-relaxed text-text-secondary">
                {item.answer}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
