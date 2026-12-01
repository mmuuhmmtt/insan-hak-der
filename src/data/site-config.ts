export const SITE_CONFIG = {
  shortName: "İnsan Hak-Der",
  fullName: "İnsan Hakları ve Hizmet Derneği",
  slogan: "İnsani onuru koruyan yardım, umutla büyüyen yarınlar",
  logoUrl: "/images/logo/insan-hak-der-amblem.png",
  bannerLogoUrl: "/images/logo/insan-hak-der-yatay-logo.jpg",
  contact: {
    phoneDisplay: "0 312 231 45 45",
    phoneHref: "tel:+903122314545",
    secondaryPhoneDisplay: "0 553 553 59 99",
    secondaryPhoneHref: "tel:+905535535999",
    whatsappHref:
      "https://wa.me/905535535999?text=Merhaba%2C%20%C4%B0nsan%20Hak-Der%20%C3%A7al%C4%B1%C5%9Fmalar%C4%B1%20ve%20ba%C4%9F%C4%B1%C5%9F%20bilgileri%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum.",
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
