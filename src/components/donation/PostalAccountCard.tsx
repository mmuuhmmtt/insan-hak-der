import Image from "next/image";
import { CopyActionButton } from "@/components/shared/CopyActionButton";

const postalAccountNumber = "525 61 01";

export function PostalAccountCard() {
  return (
    <article className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border-warm bg-white p-5 shadow-xs sm:p-6">
      <div className="flex items-center gap-3">
        <span className="grid h-14 w-20 shrink-0 place-items-center rounded-xl border border-border-subtle bg-white px-2">
          <Image
            src="/images/logo/ptt-logo.png"
            alt=""
            width={64}
            height={34}
            className="h-auto w-full"
          />
        </span>
        <div>
          <h3 className="text-base font-bold text-text-primary">PTT Posta Çeki Hesabı</h3>
          <p className="mt-1 font-mono text-lg font-semibold text-text-primary tabular-nums">
            {postalAccountNumber}
          </p>
        </div>
      </div>
      <CopyActionButton
        valueToCopy={postalAccountNumber.replaceAll(" ", "")}
        defaultLabel="Hesap Numarasını Kopyala"
        announcementText="PTT posta çeki hesap numarası kopyalandı"
      />
    </article>
  );
}
