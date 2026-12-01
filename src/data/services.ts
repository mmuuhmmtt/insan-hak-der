import type { ServiceCategory, ServiceGroupId } from "@/types/site";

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

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  // Grup 1: Acil & İnsani Yardım
  {
    slug: "acil-yardim-calismalari",
    title: "Acil Yardım Çalışmaları",
    groupId: "acil-insani",
    groupLabel: "Acil & İnsani Yardım",
    shortSummary:
      "Afet, savaş ve insani kriz bölgelerine hızlı gıda, barınma ve temel ihtiyaç desteği ulaştırıyoruz.",
    statusLabel: "Acil Destek Gerekiyor",
    accentTone: "red",
    iconKey: "siren",
    temporaryImageUrl: "https://insanhakder.org/wp-content/uploads/2025/05/acil1.png",
    imageAlt: "Acil yardım çalışmaları kapsamında saha dağıtımı – İnsan Hak-Der",
    isFeatured: true,
  },
  {
    slug: "filistin-ve-gazze-yardimlari",
    title: "Filistin ve Gazze Yardımları",
    groupId: "acil-insani",
    groupLabel: "Acil & İnsani Yardım",
    shortSummary:
      "Gazze ve Filistin'deki mazlum ailelere sıcak yemek, gıda kolisi, temiz su ve tıbbi yardım ulaştırıyoruz.",
    statusLabel: "Acil Destek Gerekiyor",
    accentTone: "red",
    iconKey: "heart-handshake",
    temporaryImageUrl: "https://insanhakder.org/wp-content/uploads/2025/05/filistin1.png",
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
    statusLabel: "Dönemsel Kampanya",
    accentTone: "green",
    iconKey: "moon",
    temporaryImageUrl: "https://insanhakder.org/wp-content/uploads/2025/05/ramazan1.png",
    imageAlt: "Ramazan çalışmaları iftar ve kumanya dağıtımı – İnsan Hak-Der",
  },
  {
    slug: "kurban-calismalari",
    title: "Kurban Çalışmaları",
    groupId: "acil-insani",
    groupLabel: "Acil & İnsani Yardım",
    shortSummary:
      "Vacip, adak, akika ve şükür kurbanı emanetlerinizi ihtiyaç sahibi ailelerin sofralarına ulaştırıyoruz.",
    statusLabel: "Bağışa Açık / Aktif",
    accentTone: "green",
    iconKey: "sparkles",
    temporaryImageUrl: "https://insanhakder.org/wp-content/uploads/2025/05/kurban1.png",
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
    statusLabel: "Bağışa Açık / Aktif",
    accentTone: "green",
    iconKey: "droplet",
    temporaryImageUrl: "https://insanhakder.org/wp-content/uploads/2025/05/sukuyusu1.png",
    imageAlt: "Su kuyusu çalışmaları temiz su açılışı – İnsan Hak-Der",
    isFeatured: true,
  },
  {
    slug: "yetimhane-imari",
    title: "Yetimhane İmarı",
    groupId: "kalici-imar",
    groupLabel: "Kalıcı Eser & İmar",
    shortSummary:
      "Yetim çocuklarımızın güvenli bir yuva, barınma ve eğitim ortamına kavuşması için yetimhaneler inşa ediyoruz.",
    statusLabel: "Bağışa Açık / Aktif",
    accentTone: "green",
    iconKey: "home",
    temporaryImageUrl: null,
    imageAlt: "Yetimhane imarı kalıcı eser projesi – İnsan Hak-Der",
  },
  {
    slug: "okul-ve-medrese-imari",
    title: "Okul ve Medrese İmarı",
    groupId: "kalici-imar",
    groupLabel: "Kalıcı Eser & İmar",
    shortSummary:
      "Eğitim imkânlarından mahrum bölgelerde kalıcı okul ve medrese yapıları inşa ederek nesilleri destekliyoruz.",
    statusLabel: "Bağışa Açık / Aktif",
    accentTone: "green",
    iconKey: "graduation-cap",
    temporaryImageUrl: "https://insanhakder.org/wp-content/uploads/2025/05/cami.png",
    imageAlt: "Okul, medrese ve külliye imarı kalıcı eseri – İnsan Hak-Der",
    isFeatured: true,
  },
  {
    slug: "yol-ve-kopru-imari",
    title: "Yol ve Köprü İmarı",
    groupId: "kalici-imar",
    groupLabel: "Kalıcı Eser & İmar",
    shortSummary:
      "Ulaşım engeli nedeniyle okul, sağlık ve gıdaya erişemeyen bölgelerde yol ve köprü imarı gerçekleştiriyoruz.",
    statusLabel: "Bağışa Açık / Aktif",
    accentTone: "green",
    iconKey: "route",
    temporaryImageUrl: null,
    imageAlt: "Yol ve köprü imarı altyapı projesi – İnsan Hak-Der",
  },
  {
    slug: "keci-projesi",
    title: "Keçi Projesi",
    groupId: "kalici-imar",
    groupLabel: "Kalıcı Eser & İmar",
    shortSummary:
      "İhtiyaç sahibi ailelere süt keçisi dağıtarak sürdürülebilir gıda ve kendi ayakları üzerinde durabilecek geçim kaynağı sunuyoruz.",
    statusLabel: "Bağışa Açık / Aktif",
    accentTone: "green",
    iconKey: "sprout",
    temporaryImageUrl: null,
    imageAlt: "Keçi projesi sürdürülebilir geçim desteği – İnsan Hak-Der",
  },

  // Grup 3: Eğitim, Sağlık & Kültür
  {
    slug: "yetim-hamiligi",
    title: "Yetim Hamiliği",
    groupId: "egitim-saglik-kultur",
    groupLabel: "Eğitim, Sağlık & Kültür",
    shortSummary:
      "Yetim evlatlarımızın eğitim, beslenme, giyim ve sağlık ihtiyaçlarını düzenli hami desteğiyle karşılıyoruz.",
    statusLabel: "Bağışa Açık / Aktif",
    accentTone: "green",
    iconKey: "shield-heart",
    temporaryImageUrl: "https://insanhakder.org/wp-content/uploads/2025/05/yetim1.png",
    imageAlt: "Yetim hamiliği çalışması – İnsan Hak-Der",
    isFeatured: true,
  },
  {
    slug: "egitim-yardimlari",
    title: "Eğitim Yardımları",
    groupId: "egitim-saglik-kultur",
    groupLabel: "Eğitim, Sağlık & Kültür",
    shortSummary:
      "Öğrencilere burs, kırtasiye seti, okul malzemesi ve eğitim materyali desteği sağlıyoruz.",
    statusLabel: "Bağışa Açık / Aktif",
    accentTone: "green",
    iconKey: "book-open",
    temporaryImageUrl: null,
    imageAlt: "Eğitim yardımları öğrenci desteği – İnsan Hak-Der",
  },
  {
    slug: "saglik-calismalari",
    title: "Sağlık Çalışmaları",
    groupId: "egitim-saglik-kultur",
    groupLabel: "Eğitim, Sağlık & Kültür",
    shortSummary:
      "Temel sağlık hizmetlerine erişemeyen bölgelerde tıbbi destek, ilaç ve sağlık taraması faaliyetleri yürütüyoruz.",
    statusLabel: "Bağışa Açık / Aktif",
    accentTone: "green",
    iconKey: "stethoscope",
    temporaryImageUrl: null,
    imageAlt: "Sağlık çalışmaları tıbbi yardım – İnsan Hak-Der",
  },
  {
    slug: "katarakt-ameliyatlari",
    title: "Katarakt Ameliyatları",
    groupId: "egitim-saglik-kultur",
    groupLabel: "Eğitim, Sağlık & Kültür",
    shortSummary:
      "İmkânsızlıklar nedeniyle görme yetisini kaybetme riski taşıyan hastaların katarakt ameliyatlarını üstleniyoruz.",
    statusLabel: "Bağışa Açık / Aktif",
    accentTone: "green",
    iconKey: "eye",
    temporaryImageUrl: null,
    imageAlt: "Katarakt ameliyatları göz sağlığı projesi – İnsan Hak-Der",
  },
  {
    slug: "kuran-i-kerim-dagitimi",
    title: "Kur'an-ı Kerim Dağıtımı",
    groupId: "egitim-saglik-kultur",
    groupLabel: "Eğitim, Sağlık & Kültür",
    shortSummary:
      "Medrese, cami ve eğitim merkezlerindeki talebelere ve ailelere Kur'an-ı Kerim hediye ediyoruz.",
    statusLabel: "Bağışa Açık / Aktif",
    accentTone: "green",
    iconKey: "book-marked",
    temporaryImageUrl: null,
    imageAlt: "Kur'an-ı Kerim dağıtımı çalışması – İnsan Hak-Der",
  },
  {
    slug: "kulturel-faaliyetler",
    title: "Kültürel Faaliyetler",
    groupId: "egitim-saglik-kultur",
    groupLabel: "Eğitim, Sağlık & Kültür",
    shortSummary:
      "İnsan hakları bilinci, dayanışma, seminerler ve toplumsal farkındalık etkinlikleri düzenliyoruz.",
    statusLabel: "Bağışa Açık / Aktif",
    accentTone: "green",
    iconKey: "palette",
    temporaryImageUrl: null,
    imageAlt: "Kültürel faaliyetler ve seminerler – İnsan Hak-Der",
  },

  // Grup 4: Diplomasi & Bölgesel
  {
    slug: "insani-diplomasi",
    title: "İnsani Diplomasi",
    groupId: "diplomasi-bolgesel",
    groupLabel: "Diplomasi & Bölgesel",
    shortSummary:
      "Kriz bölgelerinde sivillerin korunması ve insani yardım koridorlarının açılması için sivil diplomasi çalışmaları yürütüyoruz.",
    statusLabel: "Bağışa Açık / Aktif",
    accentTone: "green",
    iconKey: "scale",
    temporaryImageUrl: "https://insanhakder.org/wp-content/uploads/2025/05/endonozya1-1000x500.png",
    imageAlt: "İnsani diplomasi ve uluslararası ziyaretler – İnsan Hak-Der",
    isFeatured: true,
  },
  {
    slug: "yurtici-calismalar",
    title: "Yurtiçi Çalışmalar",
    groupId: "diplomasi-bolgesel",
    groupLabel: "Diplomasi & Bölgesel",
    shortSummary:
      "Ülkemiz genelindeki ihtiyaç sahibi ailelere gıda, eğitim, sosyal destek ve acil durum yardımları ulaştırıyoruz.",
    statusLabel: "Bağışa Açık / Aktif",
    accentTone: "green",
    iconKey: "map-pin",
    temporaryImageUrl: null,
    imageAlt: "Yurtiçi sosyal yardım çalışmaları – İnsan Hak-Der",
  },
  {
    slug: "yurtdisi-calismalar",
    title: "Yurtdışı Çalışmalar",
    groupId: "diplomasi-bolgesel",
    groupLabel: "Diplomasi & Bölgesel",
    shortSummary:
      "Kriz, yoksulluk ve afetlerden etkilenen coğrafyalarda uluslararası yardım ve kalıcı eser projeleri yürütüyoruz.",
    statusLabel: "Bağışa Açık / Aktif",
    accentTone: "green",
    iconKey: "plane",
    temporaryImageUrl: null,
    imageAlt: "Yurtdışı insani yardım çalışmaları – İnsan Hak-Der",
  },
];
