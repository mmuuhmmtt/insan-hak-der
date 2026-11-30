import type { BankAccount } from "@/types/site";

export function BankBrandMark({
  bankCode,
}: {
  bankCode: BankAccount["bankCode"];
}) {
  if (bankCode === "VAKIF_KATILIM") {
    return (
      <div
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#1E3A8A]/15 bg-[#EFF6FF]"
        aria-hidden="true"
      >
        <svg viewBox="0 0 32 32" className="h-6 w-6">
          <path
            d="M16 4 21 9 16 14 11 9Z"
            fill="#E6007E"
          />
          <path
            d="M8 12 16 20 24 12 27 15 16 26 5 15Z"
            fill="#1E3A8A"
          />
        </svg>
      </div>
    );
  }

  if (bankCode === "ALBARAKA_TURK") {
    return (
      <div
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E01E26]/15 bg-[#FFF5F5]"
        aria-hidden="true"
      >
        <svg viewBox="0 0 32 32" className="h-6 w-6">
          <path
            d="M12 6c2.5 3.5 3.5 6.8 3.5 9.5a4.5 4.5 0 1 1-9 0C6.5 12.2 8.7 9 12 6Z"
            fill="#F59E0B"
          />
          <path
            d="M21 9c2.5 3.5 3.5 6.8 3.5 9.5a4.5 4.5 0 1 1-9 0c0-3.3 2.2-6.5 5.5-9.5Z"
            fill="#E01E26"
          />
        </svg>
      </div>
    );
  }

  return (
    <div
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#00693C]/20 bg-[#ECFDF5]"
      aria-hidden="true"
    >
      <svg viewBox="0 0 32 32" className="h-6 w-6">
        <circle cx="16" cy="16" r="11" fill="#00693C" />
        <path
          d="M16 8c-2 2.4-2.5 5.2-1.5 7.5h3C18.5 13.2 18 10.4 16 8Zm-5 4.5c1.5.5 3 1.7 3.8 3.2l-2 1.2c-.8-1.4-1.5-2.8-1.8-4.4Zm10 0c-.3 1.6-1 3-1.8 4.4l-2-1.2c.8-1.5 2.3-2.7 3.8-3.2ZM14.5 17h3v7h-3z"
          fill="#D97706"
        />
      </svg>
    </div>
  );
}
