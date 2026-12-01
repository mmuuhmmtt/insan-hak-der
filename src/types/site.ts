export type ServiceGroupId =
  | "acil-insani"
  | "kalici-imar"
  | "egitim-saglik-kultur"
  | "diplomasi-bolgesel";

export type ServiceAccentTone = "green" | "red";

export type ServiceIconKey =
  | "siren"
  | "heart-handshake"
  | "globe"
  | "moon"
  | "sparkles"
  | "droplet"
  | "home"
  | "graduation-cap"
  | "route"
  | "sprout"
  | "shield-heart"
  | "book-open"
  | "stethoscope"
  | "eye"
  | "book-marked"
  | "palette"
  | "scale"
  | "map-pin"
  | "plane";

export interface ServiceCategory {
  slug: string;
  title: string;
  groupId: ServiceGroupId;
  groupLabel: string;
  shortSummary: string;
  donationCode: string;
  statusLabel: string;
  accentTone: ServiceAccentTone;
  iconKey: ServiceIconKey;
  temporaryImageUrl: string | null;
  imageAlt: string;
  isFeatured?: boolean;
}

export type CurrencyCode = "TRY" | "USD" | "EUR";

export interface BankAccount {
  id: string;
  bankCode: "VAKIF_KATILIM" | "ALBARAKA_TURK" | "KUVEYT_TURK";
  bankName: string;
  shortName: string;
  accountHolder: string;
  swiftCode?: string;
  accounts: Partial<Record<CurrencyCode, string>>;
}

export interface PermanentWorkItem {
  slug: string;
  title: string;
  region: string;
  statusText: string;
  statusTone: "green" | "amber" | "done";
  summary: string;
  detailNote: string;
  temporaryImageUrl: string | null;
  imageAlt: string;
}

export interface BlogPreviewItem {
  slug: string;
  title: string;
  category: string;
  publishedDate: string;
  excerpt: string;
  temporaryImageUrl: string | null;
  imageAlt: string;
}

export interface GalleryPhotoItem {
  id: string;
  title: string;
  category: string;
  temporaryImageUrl: string;
  imageAlt: string;
}

export interface VideoShowcaseItem {
  id: string;
  title: string;
  subtitle: string;
  youtubeId: string;
  channelUrl: string;
  thumbnailUrl: string;
}

export interface HeroSlidePricingTier {
  label: string;
  value: string;
}

export interface HeroSlideItem {
  id: string;
  tabTitle: string;
  tabSubtitle: string;
  iconKey: ServiceIconKey;
  badge: string;
  badgeTone: ServiceAccentTone;
  categoryOverline: string;
  titleLead: string;
  titleHighlight: string;
  subtitle: string;
  pricingTiers?: HeroSlidePricingTier[];
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  imageUrl: string | null;
  imageAlt: string;
  objectPositionClass?: string;
}
