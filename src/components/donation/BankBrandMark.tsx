import Image from "next/image";
import type { BankAccount } from "@/types/site";

const bankLogoFiles: Record<BankAccount["bankCode"], string> = {
  VAKIF_KATILIM: "vakif-katilim.svg",
  ALBARAKA_TURK: "albaraka-turk.svg",
  KUVEYT_TURK: "kuveyt-turk.svg",
};

export function BankBrandMark({ bankCode }: { bankCode: BankAccount["bankCode"] }) {
  return (
    <div className="grid h-14 w-24 shrink-0 place-items-center rounded-xl border border-border-subtle bg-white px-2">
      <Image
        src={"/images/logo/" + bankLogoFiles[bankCode]}
        alt=""
        width={80}
        height={32}
        unoptimized
        className="h-8 w-full object-contain"
      />
    </div>
  );
}
