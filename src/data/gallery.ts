export type GalleryCategoryFilter =
  | "Filistin & Gazze"
  | "Acil Yardım"
  | "Su Kuyusu"
  | "Kurban"
  | "Ramazan"
  | "Yetim"
  | "Yurt İçi & Yurt Dışı";

export interface GalleryMediaItem {
  id: string;
  title: string;
  category: GalleryCategoryFilter;
  location: string;
  imageUrl: string;
  alt: string;
}

export interface GalleryVideoEntry {
  id: string;
  title: string;
  category: string;
  description: string;
  youtubeId: string;
  channelUrl: string;
  thumbnailUrl: string;
}

export const GALLERY_FILTER_CATEGORIES: GalleryCategoryFilter[] = [
  "Filistin & Gazze",
  "Acil Yardım",
  "Su Kuyusu",
  "Kurban",
  "Ramazan",
  "Yetim",
  "Yurt İçi & Yurt Dışı",
];

export const GALLERY_MEDIA_ITEMS: GalleryMediaItem[] = [
  {
    id: "gal-filistin-1",
    title: "Gazze İnsani Yardım Dağıtımı",
    category: "Filistin & Gazze",
    location: "Gazze / Filistin",
    imageUrl: "https://insanhakder.org/wp-content/uploads/2025/05/filistin1.jpg",
    alt: "Filistin ve Gazze insani yardım çalışması saha fotoğrafı 1 – İnsan Hak-Der",
  },
  {
    id: "gal-filistin-2",
    title: "Gıda ve Temel İhtiyaç Seferberliği",
    category: "Filistin & Gazze",
    location: "Gazze / Filistin",
    imageUrl: "https://insanhakder.org/wp-content/uploads/2025/05/filistin2.jpg",
    alt: "Filistin ve Gazze gıda ve temel ihtiyaç dağıtımı – İnsan Hak-Der",
  },
  {
    id: "gal-filistin-3",
    title: "Kriz Bölgesinde Dayanışma",
    category: "Filistin & Gazze",
    location: "Gazze / Filistin",
    imageUrl: "https://insanhakder.org/wp-content/uploads/2025/05/filistin3.jpg",
    alt: "Filistin insani yardım sahadan kare – İnsan Hak-Der",
  },
  {
    id: "gal-acil-1",
    title: "Acil Afet ve İnsani Destek",
    category: "Acil Yardım",
    location: "Saha Operasyonu",
    imageUrl: "https://insanhakder.org/wp-content/uploads/2025/05/acil2.png",
    alt: "Acil yardım çalışmaları dağıtım fotoğrafı – İnsan Hak-Der",
  },
  {
    id: "gal-acil-2",
    title: "Kış ve Barınma Yardımları",
    category: "Acil Yardım",
    location: "Kriz Bölgesi",
    imageUrl: "https://insanhakder.org/wp-content/uploads/2025/05/acil3.png",
    alt: "Acil yardım kışlık ve barınma desteği – İnsan Hak-Der",
  },
  {
    id: "gal-su-1",
    title: "Temiz İçme Suyu Açılışı",
    category: "Su Kuyusu",
    location: "Afrika",
    imageUrl: "https://insanhakder.org/wp-content/uploads/2025/05/su2.png",
    alt: "Su kuyusu çalışmaları temiz su açılışı – İnsan Hak-Der",
  },
  {
    id: "gal-su-2",
    title: "Köy Halkıyla Su Sevinci",
    category: "Su Kuyusu",
    location: "Afrika",
    imageUrl: "https://insanhakder.org/wp-content/uploads/2025/05/IMG_6400-scaled-1.png",
    alt: "Afrika su kuyusu açılışında köy halkı – İnsan Hak-Der",
  },
  {
    id: "gal-su-3",
    title: "Kalıcı Su Kuyusu Teslimi",
    category: "Su Kuyusu",
    location: "Afrika",
    imageUrl: "https://insanhakder.org/wp-content/uploads/2025/05/IMG_6425-scaled-1.png",
    alt: "Tamamlanan su kuyusu eseri – İnsan Hak-Der",
  },
  {
    id: "gal-kurban-1",
    title: "Kurban Emanetleri Kesim ve Dağıtım",
    category: "Kurban",
    location: "Yurt Dışı",
    imageUrl: "https://insanhakder.org/wp-content/uploads/2025/05/kurban2.png",
    alt: "Kurban çalışmaları saha dağıtım fotoğrafı – İnsan Hak-Der",
  },
  {
    id: "gal-kurban-2",
    title: "Ailelere Kurban Payı Teslimi",
    category: "Kurban",
    location: "Yurt Dışı",
    imageUrl: "https://insanhakder.org/wp-content/uploads/2025/05/kurban3.png",
    alt: "Kurban paylarının ailelere teslimi – İnsan Hak-Der",
  },
  {
    id: "gal-ramazan-1",
    title: "Ramazan Kumanya ve İftar Sofraları",
    category: "Ramazan",
    location: "Yurt İçi & Yurt Dışı",
    imageUrl: "https://insanhakder.org/wp-content/uploads/2025/05/ramazan2.png",
    alt: "Ramazan çalışmaları iftar ve erzak dağıtımı – İnsan Hak-Der",
  },
  {
    id: "gal-ramazan-2",
    title: "Ramazan Bereketini Paylaşıyoruz",
    category: "Ramazan",
    location: "Saha Dağıtımı",
    imageUrl: "https://insanhakder.org/wp-content/uploads/2025/05/ramazan3.png",
    alt: "Ramazan gıda kolisi teslimatı – İnsan Hak-Der",
  },
  {
    id: "gal-yetim-1",
    title: "Yetim Çocuklarımıza Eğitim ve Bakım",
    category: "Yetim",
    location: "Yetim Programları",
    imageUrl: "https://insanhakder.org/wp-content/uploads/2025/05/yetim2.png",
    alt: "Yetim hamiliği çalışması saha karesi – İnsan Hak-Der",
  },
  {
    id: "gal-yetim-2",
    title: "Yetim Dayanışma Buluşması",
    category: "Yetim",
    location: "Yetim Programları",
    imageUrl: "https://insanhakder.org/wp-content/uploads/2025/05/yetim3.png",
    alt: "Yetim çocuklarla sosyal destek programı – İnsan Hak-Der",
  },
  {
    id: "gal-bolge-1",
    title: "Bangladeş ve Asya Saha Çalışmaları",
    category: "Yurt İçi & Yurt Dışı",
    location: "Bangladeş",
    imageUrl:
      "https://insanhakder.org/wp-content/uploads/2025/05/yurtdisi-banglades-1.jpg",
    alt: "Yurtdışı çalışmalar Bangladeş saha fotoğrafı – İnsan Hak-Der",
  },
  {
    id: "gal-bolge-2",
    title: "Yurt İçi Sosyal Destek Dağıtımı",
    category: "Yurt İçi & Yurt Dışı",
    location: "Türkiye",
    imageUrl: "https://insanhakder.org/wp-content/uploads/2025/05/yurtici2.png",
    alt: "Yurtiçi çalışmalar saha dağıtımı – İnsan Hak-Der",
  },
];

export const GALLERY_VIDEO_ITEMS: GalleryVideoEntry[] = [
  {
    id: "vid-1",
    title: "İnsan Hak-Der Saha Çalışmaları ve Medya Programları",
    category: "Resmi Video Arşivi",
    description:
      "Resmi YouTube kanalımız üzerinden yayınlanan saha faaliyetleri, su kuyusu açılışları ve program kayıtları.",
    youtubeId: "",
    channelUrl: "https://www.youtube.com/@insanhakder",
    thumbnailUrl:
      "https://insanhakder.org/wp-content/uploads/2025/05/basin2-1000x500.png",
  },
  {
    id: "vid-2",
    title: "Filistin ve Gazze İnsani Yardım Çağrıları",
    category: "Acil Yardım & Savunuculuk",
    description:
      "Gazze halkı için yürütülen ortak STK çağrıları ve insani yardım bilgilendirme videoları.",
    youtubeId: "",
    channelUrl: "https://www.youtube.com/@insanhakder",
    thumbnailUrl:
      "https://insanhakder.org/wp-content/uploads/2025/05/basin1-1000x500.png",
  },
];
