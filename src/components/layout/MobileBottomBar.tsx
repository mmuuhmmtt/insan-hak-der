"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Building2, HeartHandshake } from "lucide-react";

export function MobileBottomBar() {
  const pathname = usePathname();

  if (pathname.startsWith("/bagis-yap")) {
    return null;
  }

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border-subtle bg-white/95 px-3 py-2 shadow-[0_-4px_16px_rgba(20,26,22,0.08)] backdrop-blur-md lg:hidden"
      style={{ paddingBottom: "calc(0.5rem + env(safe-area-inset-bottom))" }}
    >
      <div className="mx-auto flex max-w-md items-center gap-2">
        <Link
          href="/bagis-yap#hesap-numaralari"
          className="flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-lg border border-brand-green-accent/40 bg-brand-green-soft px-3 text-xs font-semibold text-brand-green-text"
        >
          <Building2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>IBAN Bilgileri</span>
        </Link>
        <Link
          href="/bagis-yap"
          className="flex min-h-[44px] flex-[1.15] items-center justify-center gap-1.5 rounded-lg bg-brand-green px-3 text-sm font-semibold text-white"
        >
          <HeartHandshake className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>BAĞIŞ YAP</span>
        </Link>
      </div>
    </div>
  );
}
