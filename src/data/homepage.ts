import type {
  BlogPreviewItem,
  GalleryPhotoItem,
  HeroSlideItem,
  PermanentWorkItem,
  VideoShowcaseItem,
} from "@/types/site";

export const HERO_SLIDES: HeroSlideItem[] = [
  {
    id: "slide-gazze",
    tabTitle: "Filistin & Gazze",
    tabSubtitle: "Acil İnsani Yardım",
    iconKey: "heart-handshake",
    badge: "Acil Çağrı",
    badgeTone: "red",
    categoryOverline: "FİLİSTİN VE GAZZE",
    titleLead: "İnsani Onuru Koruyan Yardım,",
    titleHighlight: "Umutla Büyüyen Yarınlar",
    subtitle:
      "Gazze ve Filistin'deki mazlum ailelere sıcak yemek, gıda kolisi, temiz su ve acil tıbbi destek ulaştırıyoruz.",
    primaryCtaLabel: "Bağış Yap (IBAN)",
    primaryCtaHref: "/bagis-yap?tur=filistin-ve-gazze-yardimlari",
    secondaryCtaLabel: "Çalışmayı İncele",
    secondaryCtaHref: "/hizmetlerimiz/filistin-ve-gazze-yardimlari",
    imageUrl: "/images/hero/hero-gazze.jpg",
    imageAlt:
      "Filistin ve Gazze acil insani yardım çalışmaları kapsamında saha dağıtımı – İnsan Hak-Der",
    objectPositionClass: "object-[center_30%]",
  },
  {
    id: "slide-su-kuyusu",
    tabTitle: "Su Kuyusu",
    tabSubtitle: "Kalıcı Temiz Su",
    iconKey: "droplet",
    badge: "Kalıcı Eser",
    badgeTone: "green",
    categoryOverline: "SU KUYUSU ÇALIŞMALARI",
    titleLead: "Bir Kuyu, Bin Hayat:",
    titleHighlight: "Kurak Bölgelere Temiz Su",
    subtitle:
      "Temiz suya erişemeyen köylerde kalıcı su kuyuları açarak hayatları kolaylaştırıyor, hastalıkların önüne geçiyoruz.",
    primaryCtaLabel: "Su Kuyusu Bağışı",
    primaryCtaHref: "/bagis-yap?tur=su-kuyusu-calismalari",
    secondaryCtaLabel: "Detaylı Bilgi",
    secondaryCtaHref: "/hizmetlerimiz/su-kuyusu-calismalari",
    imageUrl: "/images/hero/hero-su-kuyusu.jpg",
    imageAlt: "Su kuyusu kalıcı eser çalışması – İnsan Hak-Der",
    objectPositionClass: "object-[center_35%]",
  },
  {
    id: "slide-yetim",
    tabTitle: "Yetim Hamiliği",
    tabSubtitle: "Eğitim & Koruma",
    iconKey: "shield-heart",
    badge: "Yetim Desteği",
    badgeTone: "green",
    categoryOverline: "YETİM HAMİLİĞİ",
    titleLead: "Bir Yetimin Tebessümüne",
    titleHighlight: "Ve Geleceğine Ortak Olun",
    subtitle:
      "Yetim evlatlarımızın eğitim, beslenme, giyim ve barınma ihtiyaçlarını düzenli hami desteğiyle karşılıyoruz.",
    pricingTiers: [
      { label: "Gazze Yetimleri", value: "Bedel Eklenecek" },
      { label: "Dünya Yetimleri", value: "Bedel Eklenecek" },
    ],
    primaryCtaLabel: "Yetim Desteği Ver",
    primaryCtaHref: "/bagis-yap?tur=yetim-hamiligi",
    secondaryCtaLabel: "Detaylı Bilgi",
    secondaryCtaHref: "/hizmetlerimiz/yetim-hamiligi",
    imageUrl: "/images/hero/hero-yetim.jpg",
    imageAlt: "Yetim hamiliği çalışması – İnsan Hak-Der",
    objectPositionClass: "object-[center_30%]",
  },
  {
    id: "slide-kurban",
    tabTitle: "Kurban",
    tabSubtitle: "Helal Emanet Dağıtımı",
    iconKey: "sparkles",
    badge: "Yardım Faaliyetleri",
    badgeTone: "green",
    categoryOverline: "KURBAN ÇALIŞMALARI",
    titleLead: "Kurban Emanetlerinizi",
    titleHighlight: "Mazlum Sofralara Ulaştırın",
    subtitle:
      "Vacip, adak, akika ve şükür kurbanlarınızı helal hassasiyetiyle kesip gerçek ihtiyaç sahiplerine teslim ediyoruz.",
    primaryCtaLabel: "Kurban Bağışı (IBAN)",
    primaryCtaHref: "/bagis-yap?tur=kurban-calismalari",
    secondaryCtaLabel: "Detaylı Bilgi",
    secondaryCtaHref: "/hizmetlerimiz/kurban-calismalari",
    imageUrl: "/images/hero/hero-kurban.jpg",
    imageAlt: "Kurban emanetleri dağıtım çalışması – İnsan Hak-Der",
    objectPositionClass: "object-[center_35%]",
  },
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
  imageUrl: "https://insanhakder.org/wp-content/uploads/2025/05/bizkimiz.png",
  imageAlt: "İnsan Hak-Der kurumsal saha çalışmaları ve tanıtım görseli",
  milestones: [
    { value: "1993", label: "Gönüllü Çalışma Başlangıcı (Ankara)" },
    { value: "2006", label: "Resmi Dernek Kuruluşu" },
    { value: "Çok Yönlü", label: "Acil, Kalıcı Eser, Eğitim & Diplomasi" },
  ],
};

export const PERMANENT_WORKS: PermanentWorkItem[] = [
  {
    slug: "su-kuyusu-calismalari",
    title: "Hayrı Sevenler Su Kuyuları",
    region: "Afrika & Asya Kurak Bölgeler",
    statusText: "Bağışa Açık / Aktif",
    statusTone: "green",
    summary:
      "Temiz içme suyuna erişmekte zorlanan köylere kalıcı su kuyuları açarak salgın hastalıkların önüne geçiyor, günlük yaşamı kolaylaştırıyoruz.",
    detailNote: "İhtiyaç tespiti, sondaj, inşa ve fotoğraf/video bilgilendirme süreciyle yürütülür.",
    temporaryImageUrl:
      "https://insanhakder.org/wp-content/uploads/2025/05/BIR-KUYU-BIN-HAYAT-scaled-1.png",
    imageAlt: "Su kuyusu kalıcı eser projesi saha fotoğrafı – İnsan Hak-Der",
  },
  {
    slug: "okul-ve-medrese-imari",
    title: "Aksa Külliyesi, Okul ve Medrese İmarı",
    region: "Yurt Dışı Eğitim & İbadet Yapıları",
    statusText: "Bağışa Açık / Aktif",
    statusTone: "amber",
    summary:
      "Çocukların ve gençlerin güvenli bir çatı altında eğitim alabilmesi için kalıcı cami, külliye, okul ve medrese projelerini hayata geçiriyoruz.",
    detailNote: "Yetimhane imarı ve yol-köprü altyapı çalışmalarıyla birlikte yürütülür.",
    temporaryImageUrl: "https://insanhakder.org/wp-content/uploads/2025/05/cami.png",
    imageAlt: "Aksa Cami Külliyesi ve medrese imarı çalışması – İnsan Hak-Der",
  },
];

export const GALLERY_PHOTOS: GalleryPhotoItem[] = [
  {
    id: "g-1",
    title: "Su Kuyusu Saha Çalışması",
    category: "Su Kuyusu",
    temporaryImageUrl: "https://insanhakder.org/wp-content/uploads/2025/05/IMG_6400-scaled-1.png",
    imageAlt: "Su kuyusu çalışmaları sahadan fotoğraf 1 – İnsan Hak-Der",
  },
  {
    id: "g-2",
    title: "Temiz Suya Erişim Sevinci",
    category: "Kalıcı Eser",
    temporaryImageUrl: "https://insanhakder.org/wp-content/uploads/2025/05/IMG_6425-scaled-1.png",
    imageAlt: "Su kuyusu çalışmaları sahadan fotoğraf 2 – İnsan Hak-Der",
  },
  {
    id: "g-3",
    title: "Gazze İnsani Yardım",
    category: "Filistin & Gazze",
    temporaryImageUrl: "https://insanhakder.org/wp-content/uploads/2025/05/filistin1.png",
    imageAlt: "Filistin ve Gazze yardımları saha karesi – İnsan Hak-Der",
  },
  {
    id: "g-4",
    title: "Kurban Emanetleri Dağıtımı",
    category: "Kurban",
    temporaryImageUrl: "https://insanhakder.org/wp-content/uploads/2025/05/kurban1.png",
    imageAlt: "Kurban çalışmaları sahadan kare – İnsan Hak-Der",
  },
];

export const FEATURED_VIDEO: VideoShowcaseItem = {
  id: "v-1",
  title: "İnsan Hak-Der Saha Çalışmaları ve Faaliyetler",
  subtitle: "Resmi YouTube kanalımızdaki saha kayıtlarını ve programları inceleyin.",
  youtubeId: "",
  channelUrl: "https://www.youtube.com/@insanhakder",
  thumbnailUrl: "https://insanhakder.org/wp-content/uploads/2025/05/basin2-1000x500.png",
};

export const BLOG_PREVIEWS: BlogPreviewItem[] = [
  {
    slug: "gazze-icin-el-ele",
    title: "Gazze İçin El Ele: Acil Yardım Seferberliğimiz Sürüyor",
    category: "Saha Haberleri",
    publishedDate: "26 Mayıs 2025",
    excerpt:
      "Kuşatma ve insani kriz altındaki Gazze halkına gıda, temiz su ve acil ihtiyaç desteği ulaştırmaya devam ediyoruz.",
    temporaryImageUrl: "https://insanhakder.org/wp-content/uploads/2025/05/filistin1.jpg",
    imageAlt: "Gazze İçin El Ele haber kapak görseli – İnsan Hak-Der",
  },
  {
    slug: "endonezya-buyukelcisinden-ziyaret",
    title: "Endonezya Büyükelçisinden Derneğimize İnsani Diplomasi Ziyareti",
    category: "İnsani Diplomasi",
    publishedDate: "26 Mayıs 2025",
    excerpt:
      "Uluslararası iş birliği, bölgesel yardım koordinasyonu ve mazlum coğrafyalara yönelik ortak projeler ele alındı.",
    temporaryImageUrl: "https://insanhakder.org/wp-content/uploads/2025/05/endonozya1-1000x500.png",
    imageAlt: "Endonezya Büyükelçisi ziyareti – İnsan Hak-Der",
  },
  {
    slug: "stklardan-katliami-durdurun-cagrisi",
    title: "STK'lardan Ortak İnsani Çağrı ve Medya Buluşmaları",
    category: "Basında Biz",
    publishedDate: "26 Mayıs 2025",
    excerpt:
      "Sivil toplum kuruluşlarıyla birlikte sivillerin korunması ve kesintisiz insani yardım koridorları için ortak basın açıklaması yapıldı.",
    temporaryImageUrl: "https://insanhakder.org/wp-content/uploads/2025/05/basin2-1000x500.png",
    imageAlt: "STK ortak basın açıklaması – İnsan Hak-Der",
  },
];
