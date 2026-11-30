export const SITE_CONFIG = {
  shortName: "İnsan Hak-Der",
  fullName: "İnsan Hakları ve Hizmet Derneği",
  slogan: "İnsani onuru koruyan yardım, umutla büyüyen yarınlar",
  logoUrl: "/images/logo/insan-hak-der-amblem.png",
  bannerLogoUrl: "/images/logo/insan-hak-der-yatay-logo.jpg",
  contact: {
    phoneDisplay: "0 312 231 45 45",
    phoneHref: "tel:+903122314545",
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
