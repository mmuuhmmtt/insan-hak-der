export interface GalleryMediaItem {
  id: string;
  title: string;
  category: string;
  location?: string;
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
  thumbnailUrl: string | null;
}

const cataractPhotoCaptions = [
  ["14.02.44", "Katarakt programında bir katılımcı"],
  ["14.02.45", "Saha ekibi ve katılımcılar"],
  ["14.02.47", "Açık alanda bir araya gelen katılımcılar"],
  ["14.02.48", "Hastanede bekleyen katılımcılar"],
  ["14.02.49", "Ameliyathanede sağlık ekibi"],
] as const;

export const CATARACT_FIELD_PHOTOS: GalleryMediaItem[] = cataractPhotoCaptions.map(([time, title]) => {
  const fileName = `WhatsApp Image 2026-12-04 at ${time}.jpeg`;

  return {
    id: `gal-katarakt-${time}`,
    title,
    category: "Katarakt",
    imageUrl: `/images/saha/katarakt-ameliyatlari/${encodeURIComponent(fileName)}`,
    alt: `${title} – İnsan Hak-Der`,
  };
});

export const CATARACT_FIELD_VIDEO = {
  src: "/images/saha/katarakt-ameliyatlari/katarakt-saha.mp4",
  title: "Katarakt Ameliyatları Saha Videosu",
  durationLabel: "00:41",
};

export const GALLERY_VIDEO_ITEMS: GalleryVideoEntry[] = [
  {
    id: "vid-1",
    title: "İnsan Hak-Der Saha Çalışmaları ve Medya Programları",
    category: "Resmi Video Arşivi",
    description:
      "Resmi YouTube kanalımız üzerinden yayınlanan saha faaliyetleri, su kuyusu açılışları ve program kayıtları.",
    youtubeId: "",
    channelUrl: "https://www.youtube.com/@insanhakder",
    thumbnailUrl: "/images/kurumsal-video-kapak.jpg",
  },
  {
    id: "vid-2",
    title: "Filistin ve Gazze İnsani Yardım Çağrıları",
    category: "Acil Yardım & Savunuculuk",
    description:
      "Gazze halkı için yürütülen ortak STK çağrıları ve insani yardım bilgilendirme videoları.",
    youtubeId: "",
    channelUrl: "https://www.youtube.com/@insanhakder",
    thumbnailUrl: null,
  },
];
