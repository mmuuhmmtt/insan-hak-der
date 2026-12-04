import type { BankAccount } from "@/types/site";
import { SERVICE_CATEGORIES } from "@/data/services";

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
  { code: "SADAKA", label: "Sadaka" },
  { code: "ZEKAT", label: "Zekât" },
  { code: "FITRE", label: "Fitre" },
  { code: "SERBEST", label: "Serbest" },
] as const;

export interface DonationPurposeOption {
  key: string;
  label: string;
  code: string;
  group: "genel" | "hizmet";
}

export const DONATION_PURPOSE_OPTIONS: DonationPurposeOption[] = [
  ...GENERAL_DONATION_CODES.map((g) => ({
    key: g.code,
    label: g.label,
    code: g.code,
    group: "genel" as const,
  })),
  ...SERVICE_CATEGORIES.map((s) => ({
    key: s.slug,
    label: s.title,
    code: s.donationCode,
    group: "hizmet" as const,
  })),
];

export function resolveDonationPurposeKey(turParam: string | null): string {
  if (!turParam) return GENERAL_DONATION_CODES[0].code;
  const normalized = turParam.trim().toLowerCase();
  const matched = DONATION_PURPOSE_OPTIONS.find(
    (opt) =>
      opt.key.toLowerCase() === normalized ||
      opt.code.toLowerCase() === normalized
  );
  return matched?.key ?? GENERAL_DONATION_CODES[0].code;
}

export const DONATION_POLICY_NOTE = {
  headline:
    "Hassasiyetimiz gereği POS cihazı ve kredi kartı ile bağış yapılamamaktadır.",
  body: "Bağışlarınızdan hiçbir kesinti yapılmadan doğrudan ihtiyaç sahiplerine ulaştırmak için resmi katılım bankası hesaplarımıza EFT/havale (açıklama koduyla) veya iletişim yoluyla (elden) destek alıyoruz.",
} as const;

export const DONATION_FAQS: { question: string; answer: string }[] = [
  {
    question: "Neden kredi kartı veya POS cihazı ile bağış almıyorsunuz?",
    answer:
      "Hassasiyetimiz gereği banka veya ödeme kuruluşlarının komisyon kestiği sanal POS, fiziksel POS ve kredi kartı sistemlerini kullanmıyoruz. Böylece yaptığınız bağışlardan hiçbir kesinti yapılmadan tamamını doğrudan ihtiyaç sahiplerine ulaştırıyoruz. Bağışlarınızı derneğimizin resmi katılım bankası hesaplarına EFT/havale yoluyla veya iletişim kurarak elden teslim edebilirsiniz.",
  },
  {
    question: "EFT / havale açıklama kısmına ne yazmalıyım, unutursam ne olur?",
    answer:
      "Bağışınızın ilgili yardım alanına (örneğin FILISTIN GAZZE, SU KUYUSU, YETIM HAMILIGI, ZEKAT veya SERBEST) doğru aktarılması için açıklama kodunu yazmanız yeterlidir. İsterseniz sonuna ad-soyad ve telefon numaranızı ekleyebilirsiniz. Açıklama yazmayı unutursanız dekont bilginizle 0 312 231 45 45, 0 553 553 59 99 numaralı telefonlarımızdan veya İletişim sayfamız üzerinden bize ulaşarak teyit ettirebilirsiniz.",
  },
  {
    question: "Yurt dışından SWIFT veya döviz hesabına nasıl bağış yapabilirim?",
    answer:
      "Vakıf Katılım ve Albaraka Türk hesaplarımızda TL'ye ek olarak Dolar (USD) ve Euro (EUR) IBAN'ları bulunmaktadır. Yurt dışından uluslararası transferlerde Kuveyt Türk SWIFT kodu (KTEFTRISXXX) veya ilgili döviz IBAN numaralarımızı kullanabilirsiniz.",
  },
  {
    question: "Elden bağış yapmak veya makbuz/dekont teyidi almak için nasıl ulaşabilirim?",
    answer:
      "GMK Bulvarı 55/3 Maltepe / Ankara adresindeki Genel Merkezimizi ziyaret edebilir ya da 0 312 231 45 45 ve 0 553 553 59 99 numaralı telefonlar ile İletişim sayfamız üzerinden bize ulaşarak elden bağış veya dekont teyidi alabilirsiniz.",
  },
];
