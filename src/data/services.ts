import type { ServiceCategory, ServiceGroupId } from "@/types/site";

const KECI_PROJESI_KAPAK_DOSYASI = "WhatsApp Image 2026-12-01 at 10.52.22 (1).jpeg";

export const SERVICE_GROUPS: {
  id: ServiceGroupId;
  label: string;
  shortLabel: string;
  description: string;
}[] = [
  {
    id: "acil-insani",
    label: "Acil & İnsani Yardım",
    shortLabel: "Acil & İnsani",
    description: "Kriz, afet, kuşatma ve dönemsel temel yaşam destekleri",
  },
  {
    id: "kalici-imar",
    label: "Kalıcı Eser & İmar",
    shortLabel: "Kalıcı Eser & İmar",
    description: "Toplumların geleceğini güçlendiren kalıcı altyapı ve geçim projeleri",
  },
  {
    id: "egitim-saglik-kultur",
    label: "Eğitim, Sağlık & Kültür",
    shortLabel: "Eğitim, Sağlık & Kültür",
    description: "Yetim, öğrenci, sağlık ve manevi-kültürel destek çalışmaları",
  },
  {
    id: "diplomasi-bolgesel",
    label: "Diplomasi & Bölgesel",
    shortLabel: "Diplomasi & Bölgesel",
    description: "İnsani diplomasi ile yurt içi ve yurt dışı saha koordinasyonu",
  },
];

export const HIDDEN_SERVICE_LIST_SLUGS = new Set([
  "yurtdisi-calismalar",
  "multeci-yardimlari",
  "yol-ve-kopru-imari",
  "yetimhane-imari",
]);

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  // Grup 1: Acil & İnsani Yardım
  {
    slug: "acil-yardim-calismalari",
    title: "Acil Yardım Çalışmaları",
    groupId: "acil-insani",
    groupLabel: "Acil & İnsani Yardım",
    shortSummary:
      "Afet ve insani kriz bölgelerine gıda kolisi, un, temiz su, çadır, battaniye ve acil tıbbi destek ulaştırıyoruz. Öğretmenlere ve öğrencilere eğitim desteği sağlıyoruz.",
    donationCode: "ACIL YARDIM",
    statusLabel: "Acil Destek Gerekiyor",
    accentTone: "red",
    iconKey: "siren",
    temporaryImageUrl: "/images/kartlar/acil-yardim-dayanisma.png",
    imageAlt: "Birbirine sarılan iki acil yardım görevlisi",
    isFeatured: true,
  },
  {
    slug: "filistin-ve-gazze-yardimlari",
    title: "Filistin ve Gazze Yardımları",
    groupId: "acil-insani",
    groupLabel: "Acil & İnsani Yardım",
    shortSummary:
      "Gazze ve Filistin'deki mazlum ailelere sıcak yemek, gıda kolisi, temiz su ve tıbbi yardım ulaştırıyoruz.",
    donationCode: "FILISTIN GAZZE",
    statusLabel: "Acil Destek Gerekiyor",
    accentTone: "red",
    iconKey: "heart-handshake",
    temporaryImageUrl: "/images/kartlar/filistin-gazze.webp",
    imageAlt: "Filistin ve Gazze insani yardım çalışmaları – İnsan Hak-Der",
    isFeatured: true,
  },
  {
    slug: "multeci-yardimlari",
    title: "Mülteci Yardımları",
    groupId: "acil-insani",
    groupLabel: "Acil & İnsani Yardım",
    shortSummary:
      "Yerinden edilmiş mülteci ailelerin barınma, gıda, kışlık giysi ve temel yaşam ihtiyaçlarını destekliyoruz.",
    donationCode: "MULTECI YARDIMI",
    statusLabel: "Bağışa Açık / Aktif",
    accentTone: "green",
    iconKey: "globe",
    temporaryImageUrl: null,
    imageAlt: "Mülteci yardımları çalışma alanı – İnsan Hak-Der",
    isFeatured: true,
  },
  {
    slug: "ramazan-calismalari",
    title: "Ramazan Çalışmaları",
    groupId: "acil-insani",
    groupLabel: "Acil & İnsani Yardım",
    shortSummary:
      "İftar sofraları, kumanya dağıtımları, zekât ve fitre emanetleriyle Ramazan bereketini paylaşıyoruz.",
    donationCode: "RAMAZAN",
    statusLabel: "Dönemsel Kampanya",
    accentTone: "green",
    iconKey: "moon",
    temporaryImageUrl: "/images/kartlar/ramazan-ikram.png",
    imageAlt: "İnsan Hak-Der afişinin yanında su ve hurmayla hazırlanmış ikram masaları",
  },
  {
    slug: "kurban-calismalari",
    title: "Kurban Çalışmaları",
    groupId: "acil-insani",
    groupLabel: "Acil & İnsani Yardım",
    shortSummary:
      "Vacip, adak, akika ve şükür kurbanı emanetlerinizi ihtiyaç sahibi ailelerin sofralarına ulaştırıyoruz.",
    donationCode: "KURBAN",
    statusLabel: "Bağışa Açık / Aktif",
    accentTone: "green",
    iconKey: "sparkles",
    temporaryImageUrl: "/images/kartlar/kurban.jpg",
    imageAlt: "Kurban çalışmaları emanet dağıtımı – İnsan Hak-Der",
    isFeatured: true,
  },

  // Grup 2: Kalıcı Eser & İmar
  {
    slug: "su-kuyusu-calismalari",
    title: "Su Kuyusu Çalışmaları",
    groupId: "kalici-imar",
    groupLabel: "Kalıcı Eser & İmar",
    shortSummary:
      "Temiz içme suyuna erişemeyen kurak bölgelerde kalıcı su kuyuları açarak hayatlara umut oluyoruz.",
    donationCode: "SU KUYUSU",
    statusLabel: "Bağışa Açık / Aktif",
    accentTone: "green",
    iconKey: "droplet",
    temporaryImageUrl: "/images/kartlar/su-kuyusu-orta-afrika.png",
    imageAlt: "Orta Afrika Cumhuriyeti’nde su kuyusunun etrafında toplanan çocuklar",
    isFeatured: true,
  },
  {
    slug: "yetimhane-imari",
    title: "Yetimhane İmarı",
    groupId: "kalici-imar",
    groupLabel: "Kalıcı Eser & İmar",
    shortSummary:
      "Yetim çocuklarımızın güvenli bir yuva, barınma ve eğitim ortamına kavuşması için yetimhaneler inşa ediyoruz.",
    donationCode: "YETIMHANE IMARI",
    statusLabel: "Bağışa Açık / Aktif",
    accentTone: "green",
    iconKey: "home",
    temporaryImageUrl: null,
    imageAlt: "Yetimhane imarı kalıcı eser projesi – İnsan Hak-Der",
  },
  {
    slug: "okul-ve-medrese-imari",
    title: "Okul, Medrese ve Cami İmarı",
    groupId: "kalici-imar",
    groupLabel: "Kalıcı Eser & İmar",
    shortSummary:
      "İhtiyaç duyulan bölgelerde kalıcı okul, medrese ve camiler inşa ederek eğitim ve ibadet alanları oluşturuyoruz.",
    donationCode: "OKUL MEDRESE IMARI",
    statusLabel: "Bağışa Açık / Aktif",
    accentTone: "green",
    iconKey: "graduation-cap",
    temporaryImageUrl: "/images/kartlar/okul-medrese.png",
    imageAlt: "Okul, medrese ve cami imarı kalıcı eseri – İnsan Hak-Der",
    isFeatured: true,
  },
  {
    slug: "yol-ve-kopru-imari",
    title: "Yol ve Köprü İmarı",
    groupId: "kalici-imar",
    groupLabel: "Kalıcı Eser & İmar",
    shortSummary:
      "Ulaşım engeli nedeniyle okul, sağlık ve gıdaya erişemeyen bölgelerde yol ve köprü imarı gerçekleştiriyoruz.",
    donationCode: "YOL KOPRU IMARI",
    statusLabel: "Bağışa Açık / Aktif",
    accentTone: "green",
    iconKey: "route",
    temporaryImageUrl: null,
    imageAlt: "Yol ve köprü imarı altyapı projesi – İnsan Hak-Der",
  },
  {
    slug: "keci-projesi",
    title: "Keçi & Koyun Projesi",
    groupId: "kalici-imar",
    groupLabel: "Kalıcı Eser & İmar",
    shortSummary:
      "İhtiyaç sahibi ailelere süt keçisi dağıtarak sürdürülebilir gıda ve kendi ayakları üzerinde durabilecek geçim kaynağı sunuyoruz.",
    donationCode: "KECI PROJESI",
    statusLabel: "Bağışa Açık / Aktif",
    accentTone: "green",
    iconKey: "sprout",
    temporaryImageUrl: "/images/kartlar/keci.png",
    imageAlt: "Keçi projesi sürdürülebilir geçim desteği – İnsan Hak-Der",
    preferredFieldCoverFile: KECI_PROJESI_KAPAK_DOSYASI,
  },

  {
    slug: "gelir-destek-calismalari",
    title: "Gelir Desteği",
    groupId: "kalici-imar",
    groupLabel: "Kalıcı Eser & İmar",
    shortSummary:
      "Dikiş makineleri ve küçükbaş hayvan desteğiyle ihtiyaç sahibi ailelerin üretime katılmasına ve geçim kaynaklarını geliştirmesine destek oluyoruz.",
    donationCode: "GELIR DESTEGI",
    statusLabel: "Bağışa Açık / Aktif",
    accentTone: "green",
    iconKey: "sprout",
    temporaryImageUrl: "/images/kartlar/kulturel-faaliyetler-arakan.png",
    imageAlt: "Arakan kamplarında dikiş makinelerinin başındaki kadınlar",
  },

  // Grup 3: Eğitim, Sağlık & Kültür
  {
    slug: "yetim-hamiligi",
    title: "Yetim Hamiliği",
    groupId: "egitim-saglik-kultur",
    groupLabel: "Eğitim, Sağlık & Kültür",
    shortSummary:
      "Yetim evlatlarımızın eğitim, beslenme, giyim ve sağlık ihtiyaçlarını düzenli hami desteğiyle karşılıyoruz.",
    donationCode: "YETIM HAMILIGI",
    statusLabel: "Bağışa Açık / Aktif",
    accentTone: "green",
    iconKey: "shield-heart",
    temporaryImageUrl: "/images/kartlar/yetim-hamiligi-hediye.png",
    imageAlt: "Oyuncak mutfak seti tutan bir çocuk ve yanındaki yetişkin",
    isFeatured: true,
  },
  {
    slug: "egitim-yardimlari",
    title: "Eğitim Yardımları",
    groupId: "egitim-saglik-kultur",
    groupLabel: "Eğitim, Sağlık & Kültür",
    shortSummary:
      "Öğrencilere burs, kırtasiye seti, okul malzemesi ve eğitim materyali desteği sağlıyoruz.",
    donationCode: "EGITIM YARDIMI",
    statusLabel: "Bağışa Açık / Aktif",
    accentTone: "green",
    iconKey: "book-open",
    temporaryImageUrl: "/images/kartlar/egitim-yardimlari-sinif.png",
    imageAlt: "Sınıfta sıralarında oturan öğrenciler",
  },
  {
    slug: "saglik-calismalari",
    title: "Sağlık Çalışmaları",
    groupId: "egitim-saglik-kultur",
    groupLabel: "Eğitim, Sağlık & Kültür",
    shortSummary:
      "Temel sağlık hizmetlerine erişemeyen bölgelerde tıbbi destek, ilaç ve sağlık taraması faaliyetleri yürütüyoruz.",
    donationCode: "SAGLIK CALISMALARI",
    statusLabel: "Bağışa Açık / Aktif",
    accentTone: "green",
    iconKey: "stethoscope",
    temporaryImageUrl: "/images/kartlar/saglik-gozluk-yardimi.png",
    imageAlt: "Gazze’de gözlük yardımı kapsamında göz muayenesi",
  },
  {
    slug: "katarakt-ameliyatlari",
    title: "Katarakt Ameliyatları",
    groupId: "egitim-saglik-kultur",
    groupLabel: "Eğitim, Sağlık & Kültür",
    shortSummary:
      "İmkânsızlıklar nedeniyle görme yetisini kaybetme riski taşıyan hastaların katarakt ameliyatlarını üstleniyoruz.",
    donationCode: "KATARAKT",
    statusLabel: "Bağışa Açık / Aktif",
    accentTone: "green",
    iconKey: "eye",
    temporaryImageUrl: "/images/kartlar/katarakt.png",
    imageAlt: "Katarakt ameliyatları göz sağlığı projesi – İnsan Hak-Der",
  },
  {
    slug: "kuran-i-kerim-dagitimi",
    title: "Kur'an-ı Kerim Dağıtımı",
    groupId: "egitim-saglik-kultur",
    groupLabel: "Eğitim, Sağlık & Kültür",
    shortSummary:
      "Medrese, cami ve eğitim merkezlerindeki talebelere ve ailelere Kur'an-ı Kerim hediye ediyoruz.",
    donationCode: "KURAN DAGITIMI",
    statusLabel: "Bağışa Açık / Aktif",
    accentTone: "green",
    iconKey: "book-marked",
    temporaryImageUrl: "/images/kartlar/kuran-i-kerim-dagitimi-orta-afrika.png",
    imageAlt: "Orta Afrika’da Kur’an-ı Kerim dağıtımından bir kare",
  },
  {
    slug: "kulturel-faaliyetler",
    title: "Kültürel Faaliyetler",
    groupId: "egitim-saglik-kultur",
    groupLabel: "Eğitim, Sağlık & Kültür",
    shortSummary:
      "İnsan hakları bilinci, dayanışma, seminerler ve toplumsal farkındalık etkinlikleri düzenliyoruz.",
    donationCode: "KULTUREL FAALIYET",
    statusLabel: "Bağışa Açık / Aktif",
    accentTone: "green",
    iconKey: "palette",
    temporaryImageUrl: "/images/saha/kulturel-faaliyetler/WhatsApp%20Image%202026-12-05%20at%2016.44.00%20(6).jpeg",
    imageAlt: "Türk bayraklı balonlar tutan iki çocukla kültürel faaliyetten bir kare",
  },

  // Grup 4: Diplomasi & Bölgesel
  {
    slug: "insani-diplomasi",
    title: "İnsani Diplomasi",
    groupId: "diplomasi-bolgesel",
    groupLabel: "Diplomasi & Bölgesel",
    shortSummary:
      "Kriz bölgelerinde sivillerin korunması ve insani yardım koridorlarının açılması için sivil diplomasi çalışmaları yürütüyoruz.",
    donationCode: "INSANI DIPLOMASI",
    statusLabel: "Bağışa Açık / Aktif",
    accentTone: "green",
    iconKey: "scale",
    temporaryImageUrl: "/images/kartlar/insani-diplomasi-basin.png",
    imageAlt: "Basın mensuplarına mikrofon önünde açıklama yapan bir konuşmacı",
    isFeatured: true,
  },
  {
    slug: "yurtici-calismalar",
    title: "Yurtiçi Çalışmalar",
    groupId: "diplomasi-bolgesel",
    groupLabel: "Diplomasi & Bölgesel",
    shortSummary:
      "Ülkemiz genelindeki ihtiyaç sahibi ailelere gıda, eğitim, sosyal destek ve acil durum yardımları ulaştırıyoruz.",
    donationCode: "YURTICI CALISMALAR",
    statusLabel: "Bağışa Açık / Aktif",
    accentTone: "green",
    iconKey: "map-pin",
    temporaryImageUrl: "/images/kartlar/yurtici-calismalar-kurtarma.png",
    imageAlt: "Gece enkazda çalışan arama kurtarma ekipleri",
  },
  {
    slug: "yurtdisi-calismalar",
    title: "Yurtdışı Çalışmalar",
    groupId: "diplomasi-bolgesel",
    groupLabel: "Diplomasi & Bölgesel",
    shortSummary:
      "Kriz, yoksulluk ve afetlerden etkilenen coğrafyalarda uluslararası yardım ve kalıcı eser projeleri yürütüyoruz.",
    donationCode: "YURTDISI CALISMALAR",
    statusLabel: "Bağışa Açık / Aktif",
    accentTone: "green",
    iconKey: "plane",
    temporaryImageUrl: null,
    imageAlt: "Yurtdışı insani yardım çalışmaları – İnsan Hak-Der",
  },
];
