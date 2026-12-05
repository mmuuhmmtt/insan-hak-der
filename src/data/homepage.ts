import type {
  BlogPreviewItem,
  HeroSlideItem,
  VideoShowcaseItem,
} from "@/types/site";

const closingHeroSlides = {
  kurban: {
    id: "slide-kurban",
    tabTitle: "Kurban",
    tabSubtitle: "Helal Emanet Dağıtımı",
    iconKey: "sparkles",
    badge: "Yardım Faaliyetleri",
    badgeTone: "green",
    categoryOverline: "KURBAN ÇALIŞMALARI",
    titleLead: "Kurbanınız Mazlumlara Bayram,",
    titleHighlight: "Sizlere Bereket Olsun",
    subtitle:
      "Vacip, adak, akika, şükür ve sadaka kurbanlarınızı helal haram hassasiyeti güderek kesip gerçek ihtiyaç sahiplerine veriyoruz.",
    primaryCtaLabel: "Kurban Bağışı (IBAN)",
    primaryCtaHref: "/bagis-yap?tur=kurban-calismalari",
    secondaryCtaLabel: "Detaylı Bilgi",
    secondaryCtaHref: "/hizmetlerimiz/kurban-calismalari",
    imageUrl: "/images/hero/kurban-hero.png",
    imageAlt: "Kurban emanetleri dağıtım çalışması – İnsan Hak-Der",
    objectPositionClass: "object-center",
  },
  keci: {
    id: "slide-keci",
    tabTitle: "Keçi & Koyun Projesi",
    tabSubtitle: "Geçim Desteği",
    iconKey: "sprout",
    badge: "Geçim Desteği",
    badgeTone: "green",
    categoryOverline: "KEÇİ & KOYUN PROJESİ",
    titleLead: "Keçi & Koyun",
    titleHighlight: "Projesi",
    subtitle:
      "İhtiyaç sahibi ailelere keçi ve koyun ulaştırıyoruz. Aileler hem süt ihtiyacını karşılıyor hem de düzenli bir gelir elde etmek için destek alıyor.",
    pricingTiers: [
      { label: "Keçi Projesi", value: "700 €" },
      { label: "Koyun Projesi", value: "1.000 €" },
    ],
    pricingNote: "9 m² ahır dahildir.",
    primaryCtaLabel: "Projeye Destek Ol",
    primaryCtaHref: "/bagis-yap?tur=keci-projesi",
    secondaryCtaLabel: "Projeyi İncele",
    secondaryCtaHref: "/hizmetlerimiz/keci-projesi",
    imageUrl: "/images/hero/hero-keci.jpeg",
    imageAlt: "Orta Afrika Cumhuriyeti Keçi Dağıtım Projesi – İnsan Hak-Der",
    imageOnRight: true,
    objectPositionClass: "object-[42%_56%] lg:object-center",
  },
} satisfies Record<string, HeroSlideItem>;

export const HERO_SLIDES: HeroSlideItem[] = [
  {
    id: "slide-yetim",
    tabTitle: "Yetim Hamiliği",
    tabSubtitle: "Eğitim & Koruma",
    iconKey: "shield-heart",
    badge: "Yetim Desteği",
    badgeTone: "green",
    categoryOverline: "YETİM HAMİLİĞİ",
    titleLead: "Yetimle",
    titleHighlight: "Rahmete Ortak Ol",
    subtitle:
      "Yetim evlatlarımızın eğitim, beslenme, giyim ve barınma ihtiyaçlarını düzenli hami desteğiyle karşılıyoruz.",
    pricingTiers: [
      { label: "Dünya Yetimleri", value: "2.000 TL" },
      { label: "Gazze Yetimleri", value: "3.000 TL" },
    ],
    primaryCtaLabel: "Yetim Desteği Ver",
    primaryCtaHref: "/bagis-yap?tur=yetim-hamiligi",
    secondaryCtaLabel: "Detaylı Bilgi",
    secondaryCtaHref: "/hizmetlerimiz/yetim-hamiligi",
    imageUrl: "/images/hero/hero-yetim.jpg",
    imageAlt: "Yetim hamiliği çalışması – İnsan Hak-Der",
    objectPositionClass: "max-lg:object-cover max-lg:object-right lg:object-[center_26%]",
  },
  {
    id: "slide-su-kuyusu",
    tabTitle: "Su Kuyusu",
    tabSubtitle: "Kalıcı Temiz Su",
    iconKey: "droplet",
    badge: "Kalıcı Eser",
    badgeTone: "green",
    categoryOverline: "SU KUYUSU ÇALIŞMALARI",
    titleLead: "Hayrınız Bir Kuyuda,",
    titleHighlight: "Duası Binlerce Gönülde",
    subtitle:
      "Temiz suya erişemeyen köylerde kalıcı su kuyuları açarak hayatları kolaylaştırıyor, hastalıkların önüne geçiyoruz.",
    pricingTiers: [
      { label: "Tulumbalı Su Kuyusu", value: "2.500 €" },
      { label: "Çeşmeli Su Kuyusu", value: "5.100 €" },
    ],
    primaryCtaLabel: "Su Kuyusu Bağışı",
    primaryCtaHref: "/bagis-yap?tur=su-kuyusu-calismalari",
    secondaryCtaLabel: "Detaylı Bilgi",
    secondaryCtaHref: "/hizmetlerimiz/su-kuyusu-calismalari",
    imageUrl: "/images/hero/hero-su-kuyusu.png",
    imageAlt: "Su kuyusu kalıcı eser çalışması – İnsan Hak-Der",
    objectPositionClass: "object-[center_24%]",
  },
  {
    id: "slide-gazze",
    tabTitle: "Filistin ve Gazze",
    tabSubtitle: "Acil İnsani Yardım",
    iconKey: "heart-handshake",
    badge: "Acil Çağrı",
    badgeTone: "red",
    categoryOverline: "FİLİSTİN VE GAZZE",
    titleLead: "Mazlumun Yanında,",
    titleHighlight: "Allah'ın Rızası Yolunda",
    subtitle:
      "Filistin ve Gazze’de sıcak yemek, gıda kolisi, un, temiz su, çadır, battaniye ve acil tıbbi destek ulaştırıyor, öğretmenlere ve öğrencilere eğitim desteği sağlıyoruz.",
    primaryCtaLabel: "Bağış Yap (IBAN)",
    primaryCtaHref: "/bagis-yap?tur=filistin-ve-gazze-yardimlari",
    secondaryCtaLabel: "Çalışmayı İncele",
    secondaryCtaHref: "/hizmetlerimiz/filistin-ve-gazze-yardimlari",
    imageUrl: "/images/hero/hero-gazze.png",
    imageAlt:
      "Filistin ve Gazze acil insani yardım çalışmaları kapsamında saha dağıtımı – İnsan Hak-Der",
    objectPositionClass: "object-[center_30%]",
  },
  closingHeroSlides.keci,
  closingHeroSlides.kurban,
];

export const HERO_DATA = {
  badge: "ACİL ÇAĞRI • FİLİSTİN VE GAZZE",
  title: "İnsani Onuru Koruyan Yardım, Umutla Büyüyen Yarınlar",
  subtitle:
    "İnsan Hakları ve Hizmet Derneği olarak yurt içi ve yurt dışında acil yardım, kalıcı eser, eğitim ve insani diplomasi çalışmalarını şeffaf biçimde sürdürüyoruz.",
  primaryCtaLabel: "Bağış Yap (IBAN)",
  primaryCtaHref: "/bagis-yap",
  secondaryCtaLabel: "Çalışmalarımızı İncele",
  secondaryCtaHref: "#hizmetlerimiz",
  heroImageUrl: null,
  heroImageAlt:
    "İnsan Hak-Der saha çalışmaları vitrin görseli",
  trustCaption: "Resmi katılım bankası hesaplarımızla doğrudan ve güvenli destek",
  urgentStripText:
    "Gazze Acil İnsani Yardım Seferberliği devam ediyor. Gıda, temiz su ve sağlık desteğinizi IBAN ile ulaştırabilirsiniz.",
  urgentStripHref: "/bagis-yap?tur=filistin-ve-gazze-yardimlari",
};

export const CORPORATE_SUMMARY = {
  overline: "KURUMSAL YOLCULUĞUMUZ",
  title: "Sahada Güven, Hak Temelli Hizmet",
  description:
    "Kökleri 1993 yılında Ankara'da başlatılan gönüllü yardım çalışmalarına dayanan İnsan Hakları ve Hizmet Derneği, 2006 yılındaki resmi kuruluşundan bu yana mazlum coğrafyalara ayrım gözetmeksizin insani yardım ve hak savunuculuğu ulaştırmaktadır.",
  videoUrl: "/videos/kurumsaltanitim.mp4",
  videoPosterUrl: "/images/kurumsal-video-kapak.jpg",
  videoTitle: "İnsan Hak Der Kurumsal Tanıtım Videosu",
  videoDuration: "02:35",
  milestones: [
    { value: "1993", label: "Gönüllü Çalışma Başlangıcı (Ankara)" },
    { value: "2006", label: "Resmi Dernek Kuruluşu" },
    { value: "Çok Yönlü", label: "Acil, Kalıcı Eser, Eğitim & Diplomasi" },
  ],
};

export const FEATURED_VIDEO: VideoShowcaseItem = {
  id: "v-1",
  title: "İnsan Hak-Der Saha Çalışmaları ve Faaliyetler",
  subtitle: "Resmi YouTube kanalımızdaki saha kayıtlarını ve programları inceleyin.",
  youtubeId: "",
  channelUrl: "https://www.youtube.com/@insanhakder",
  thumbnailUrl: "/images/kurumsal-video-kapak.jpg",
};

export const BLOG_PREVIEWS: BlogPreviewItem[] = [
  {
    slug: "gazze-icin-el-ele",
    title: "Gazze İçin El Ele: Acil Yardım Seferberliğimiz Sürüyor",
    category: "Saha Haberleri",
    publishedDate: "26 Mayıs 2025",
    excerpt:
      "Kuşatma ve insani kriz altındaki Gazze halkına gıda, temiz su ve acil ihtiyaç desteği ulaştırmaya devam ediyoruz.",
    temporaryImageUrl: null,
    imageAlt: "Gazze İçin El Ele haber kapak görseli – İnsan Hak-Der",
  },
  {
    slug: "endonezya-buyukelcisinden-ziyaret",
    title: "Endonezya Büyükelçisinden Derneğimize İnsani Diplomasi Ziyareti",
    category: "İnsani Diplomasi",
    publishedDate: "26 Mayıs 2025",
    excerpt:
      "Uluslararası iş birliği, bölgesel yardım koordinasyonu ve mazlum coğrafyalara yönelik ortak projeler ele alındı.",
    temporaryImageUrl: null,
    imageAlt: "Endonezya Büyükelçisi ziyareti – İnsan Hak-Der",
  },
  {
    slug: "stklardan-katliami-durdurun-cagrisi",
    title: "STK'lardan Ortak İnsani Çağrı ve Medya Buluşmaları",
    category: "Basında Biz",
    publishedDate: "26 Mayıs 2025",
    excerpt:
      "Sivil toplum kuruluşlarıyla birlikte sivillerin korunması ve kesintisiz insani yardım koridorları için ortak basın açıklaması yapıldı.",
    temporaryImageUrl: null,
    imageAlt: "STK ortak basın açıklaması – İnsan Hak-Der",
  },
];
