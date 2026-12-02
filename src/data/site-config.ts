const WHATSAPP_NUMBER = "905535535999";

export function buildWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const SITE_CONFIG = {
  shortName: "İnsan Hak-Der",
  fullName: "İnsan Hakları ve Hizmet Derneği",
  slogan: "İnsani onuru koruyan yardım, umutla büyüyen yarınlar",
  logoUrl: "/images/logo/insan-hak-der-amblem.png",
  wordmarkUrl: "/images/logo/insan-hak-der-wordmark.svg",
  flagUrl: "/images/logo/turk-bayragi-yuvarlak.svg",
  bannerLogoUrl: "/images/logo/insan-hak-der-yatay-logo.jpg",
  contact: {
    phoneDisplay: "0 312 231 45 45",
    phoneHref: "tel:+903122314545",
    secondaryPhoneDisplay: "0 553 553 59 99",
    secondaryPhoneHref: "tel:+905535535999",
    whatsappNumber: WHATSAPP_NUMBER,
    whatsappHref: buildWhatsAppUrl(
      "Merhaba, İnsan Hak-Der çalışmaları ve bağış bilgileri hakkında bilgi almak istiyorum."
    ),
    phones: [
      {
        label: "Sabit Hat",
        display: "0 312 231 45 45",
        href: "tel:+903122314545",
      },
      {
        label: "Mobil Hat",
        display: "0 553 553 59 99",
        href: "tel:+905535535999",
      },
    ],
    email: "ihhankaraiyd@gmail.com",
    address: "GMK Bulvarı 55/3 Maltepe / Ankara",
  },
  social: [
    {
      label: "Facebook",
      href: "https://www.facebook.com/insanhakder/",
      key: "facebook" as const,
    },
    {
      label: "X (Twitter)",
      href: "https://x.com/insanhakder",
      key: "x" as const,
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/insanhakder/",
      key: "instagram" as const,
    },
    {
      label: "YouTube",
      href: "https://www.youtube.com/@insanhakder",
      key: "youtube" as const,
    },
  ],
  copyrightYear: 2026,
} as const;
