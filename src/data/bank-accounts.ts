import type { BankAccount } from "@/types/site";

export const BANK_ACCOUNTS: BankAccount[] = [
  {
    id: "vakif-katilim",
    bankCode: "VAKIF_KATILIM",
    bankName: "Vakıf Katılım Bankası",
    shortName: "Vakıf Katılım",
    accountHolder: "İnsan Hakları ve Hizmet Derneği",
    accounts: {
      TRY: "TR360021000000063800000001",
      USD: "TR520021000000063800000101",
      EUR: "TR250021000000063800000102",
    },
  },
  {
    id: "albaraka-turk",
    bankCode: "ALBARAKA_TURK",
    bankName: "Albaraka Türk Katılım Bankası",
    shortName: "Albaraka Türk",
    accountHolder: "İnsan Hakları ve Hizmet Derneği",
    accounts: {
      TRY: "TR720020300000343753000001",
      USD: "TR720020300000343753000005",
      EUR: "TR720020300000343753000004",
    },
  },
  {
    id: "kuveyt-turk",
    bankCode: "KUVEYT_TURK",
    bankName: "Kuveyt Türk Katılım Bankası",
    shortName: "Kuveyt Türk",
    accountHolder: "İnsan Hakları ve Hizmet Derneği",
    swiftCode: "KTEFTRISXXX",
    accounts: {
      TRY: "TR250020500000063800000001",
    },
  },
];

export const GENERAL_DONATION_CODES = [
  { code: "GENEL BAGIS", label: "Genel Bağış" },
  { code: "ZEKAT", label: "Zekât" },
  { code: "FITRE", label: "Fitre" },
  { code: "SADAKA", label: "Sadaka" },
] as const;
