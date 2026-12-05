"use client";

import { useId, useRef } from "react";
import { DONATION_PURPOSE_OPTIONS } from "@/data/bank-accounts";

const KURBAN_TYPES = ["Vacip Kurban", "Adak", "Akika", "Şükür"] as const;
const EDUCATION_TYPES = ["Öğrenci", "Öğretmen"] as const;
const MEAL_OPTIONS = ["Yemekli", "Yemeksiz"] as const;

const purposeRowClass =
  "block min-h-10 w-full cursor-pointer rounded-md px-3 py-2 text-left text-sm text-text-primary hover:bg-surface-neutral focus-visible:outline-2 focus-visible:outline-brand-green aria-expanded:bg-brand-green-soft aria-pressed:bg-brand-green-soft";

export interface DonationSelection {
  key: string;
  subtype?: (typeof KURBAN_TYPES)[number] | (typeof EDUCATION_TYPES)[number];
  mealOption?: (typeof MEAL_OPTIONS)[number];
}

export function formatDonationDescription(code: string, selection: DonationSelection) {
  return [code, selection.subtype, selection.mealOption].filter(Boolean).join(" - ");
}

export function DonationPurposeSelector({
  label,
  selection,
  onChange,
}: {
  label: string;
  selection: DonationSelection;
  onChange: (selection: DonationSelection) => void;
}) {
  const labelId = useId();
  const purposeMenu = useRef<HTMLDetailsElement>(null);
  const purposeSummary = useRef<HTMLElement>(null);
  const activePurpose =
    DONATION_PURPOSE_OPTIONS.find((option) => option.key === selection.key) ??
    DONATION_PURPOSE_OPTIONS[0];
  const isKurban = activePurpose.key === "kurban-calismalari";
  const subtypes = isKurban
    ? KURBAN_TYPES
    : activePurpose.key === "egitim-yardimlari" ? EDUCATION_TYPES : null;
  const { subtype, mealOption } = selection;

  function closePurposeMenu() {
    if (purposeMenu.current) purposeMenu.current.open = false;
    purposeSummary.current?.focus();
  }

  return (
    <>
      <p id={labelId} className="block text-sm font-semibold text-text-primary">
        {label}
      </p>
      <details ref={purposeMenu} className="mt-1.5 rounded-lg border border-border-subtle bg-surface-neutral">
        <summary ref={purposeSummary} className="min-h-[46px] cursor-pointer px-3.5 py-3 text-sm font-medium text-text-primary">
          {[activePurpose.label, subtype, mealOption].filter(Boolean).join(" · ")}
        </summary>
        <div aria-labelledby={labelId} role="group" className="max-h-80 overflow-y-auto border-t border-border-subtle bg-white p-1.5">
          {DONATION_PURPOSE_OPTIONS.map((opt) => {
            const selected = opt.key === activePurpose.key;
            const hasSubtypes = opt.key === "kurban-calismalari" || opt.key === "egitim-yardimlari";
            return (
              <div key={opt.key}>
                <button
                  type="button"
                  className={purposeRowClass}
                  aria-expanded={hasSubtypes ? selected : undefined}
                  aria-pressed={hasSubtypes ? undefined : selected}
                  onClick={() => {
                    if (!selected) onChange({ key: opt.key });
                    if (!hasSubtypes) closePurposeMenu();
                  }}
                >
                  {opt.label}
                </button>
                {selected && subtypes ? (
                  <div className="ml-4 border-l border-border-subtle pl-2">
                    {subtypes.map((type) => {
                      const selectedSubtype = subtype === type;
                      const hasMeals = isKurban && type !== "Vacip Kurban";
                      return (
                        <div key={type}>
                          <button
                            type="button"
                            className={purposeRowClass}
                            aria-expanded={hasMeals ? selectedSubtype : undefined}
                            aria-pressed={hasMeals ? undefined : selectedSubtype}
                            onClick={() => {
                              if (!selectedSubtype) onChange({ key: opt.key, subtype: type });
                              if (!hasMeals) closePurposeMenu();
                            }}
                          >
                            {type}
                          </button>
                          {hasMeals && selectedSubtype ? (
                            <div className="ml-4 border-l border-border-subtle pl-2">
                              {MEAL_OPTIONS.map((meal) => (
                                <button
                                  key={meal}
                                  type="button"
                                  className={purposeRowClass}
                                  aria-pressed={mealOption === meal}
                                  onClick={() => {
                                    onChange({ key: opt.key, subtype: type, mealOption: meal });
                                    closePurposeMenu();
                                  }}
                                >
                                  {meal}
                                </button>
                              ))}
                            </div>
                          ) : null}
                        </div>
                      );
                    })}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </details>
    </>
  );
}
