export type BlogCategoryLabel =
  | "Saha Haberleri"
  | "İnsani Diplomasi"
  | "Basında Biz";

export interface BlogPost {
  slug: string;
  title: string;
  category: BlogCategoryLabel;
  publishedDate: string;
  readingTime: string;
  author: string;
  excerpt: string;
  coverImageUrl: string;
  coverImageAlt: string;
  tags: string[];
  paragraphs: string[];
  relatedServiceSlug: string;
  relatedServiceTitle: string;
}

export const BLOG_CATEGORIES: BlogCategoryLabel[] = [
  "Saha Haberleri",
  "İnsani Diplomasi",
  "Basında Biz",
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "gazze-icin-el-ele",
    title: "Gazze İçin El Ele: Acil Yardım Seferberliğimiz Sürüyor",
    category: "Saha Haberleri",
    publishedDate: "26 Mayıs 2025",
    readingTime: "3 dk okuma",
    author: "İnsan Hak-Der",
    excerpt:
      "Saldırılardan etkilenen Gazze halkına acil yardım ulaştırmak amacıyla İçişleri Bakanlığı, AFAD ve sivil toplum kuruluşlarının iş birliğiyle başlatılan kampanya kapsamında Ankara'da bir araya geldik.",
    coverImageUrl:
      "https://insanhakder.org/wp-content/uploads/2025/05/filistin1.jpg",
    coverImageAlt: "Gazze İçin El Ele acil yardım çalışması – İnsan Hak-Der",
    tags: ["Gazze", "Acil Yardım", "STK"],
    paragraphs: [
      "Saldırılardan etkilenen Gazze halkına acil insani yardım ulaştırmak amacıyla İçişleri Bakanlığı, AFAD ve sivil toplum kuruluşlarının iş birliğiyle başlatılan 'Gazze İçin El Ele' kampanyasını gerçekleştirmek üzere Ankara'da bir araya geldik.",
      "İnsan Hakları ve Hizmet Derneği (İnsan Hak-Der) olarak 7 Ekim'den bu yana mazlum Filistin ve Gazze halkının temel gıda, temiz su, tıbbi malzeme ve barınma ihtiyaçlarının karşılanması için tüm imkânlarımızla sahadayız.",
      "Bağışçılarımız resmi katılım bankası IBAN hesaplarımıza açıklama alanına FILISTIN GAZZE yazarak doğrudan desteklerini ulaştırabilmektedir.",
    ],
    relatedServiceSlug: "filistin-ve-gazze-yardimlari",
    relatedServiceTitle: "Filistin ve Gazze Yardımları",
  },
  {
    slug: "endonezya-buyukelcisinden-ziyaret",
    title: "Endonezya Büyükelçisinden Derneğimize Ziyaret",
    category: "İnsani Diplomasi",
    publishedDate: "26 Mayıs 2025",
    readingTime: "2 dk okuma",
    author: "İnsan Hak-Der",
    excerpt:
      "Endonezya Büyükelçi Müşaviri Fitriyani Riduan Hanımefendi'yi dernek merkezimizde kabul ederek yurt içi ve yurt dışı insani yardım faaliyetlerimiz hakkında bilgi paylaştık.",
    coverImageUrl:
      "https://insanhakder.org/wp-content/uploads/2025/05/endonozya1-1000x500.png",
    coverImageAlt: "Endonezya Büyükelçiliği ziyareti – İnsan Hak-Der",
    tags: ["İnsani Diplomasi", "Ziyaret"],
    paragraphs: [
      "Endonezya Büyükelçi Müşaviri Fitriyani Riduan Hanımefendi'yi Ankara'daki dernek merkezimizde kabul ettik. Yurt içi ve yurt dışında yürüttüğümüz insani yardım, kalıcı eser ve eğitim faaliyetlerimiz hakkında kapsamlı bilgi paylaşımında bulunduk.",
      "Görüşmede özellikle kriz bölgelerindeki sivil halkın korunması, Güneydoğu Asya ve Orta Doğu eksenindeki insani dayanışma imkânları ve ortak sivil toplum iş birlikleri değerlendirildi.",
      "Nazik ziyaretleri ve faaliyetlerimize gösterdikleri yakın ilgi dolayısıyla Fitriyani Riduan Hanımefendi'ye teşekkür ederiz.",
    ],
    relatedServiceSlug: "insani-diplomasi",
    relatedServiceTitle: "İnsani Diplomasi",
  },
  {
    slug: "tivi-6-yeni-bir-dunya-mustafa-sinan-abdurrahman-dilipak",
    title: "Tivi 6 / Yeni Bir Dünya / Mustafa SİNAN ve Abdurrahman DİLİPAK",
    category: "Basında Biz",
    publishedDate: "26 Mayıs 2025",
    readingTime: "2 dk okuma",
    author: "İnsan Hak-Der",
    excerpt:
      "Yönetim Kurulu Başkanımız Mustafa SİNAN, Tivi 6 ekranlarında yayınlanan Yeni Bir Dünya programında insani yardım çalışmaları ve küresel krizler üzerine değerlendirmelerde bulundu.",
    coverImageUrl:
      "https://insanhakder.org/wp-content/uploads/2025/05/basin2-1000x500.png",
    coverImageAlt:
      "Tivi 6 Yeni Bir Dünya programı Mustafa Sinan – İnsan Hak-Der",
    tags: ["Basında Biz", "Medya"],
    paragraphs: [
      "Yönetim Kurulu Başkanımız Mustafa SİNAN, Tivi 6 ekranlarında yayınlanan 'Yeni Bir Dünya' programında Abdurrahman Dilipak ile bir araya gelerek güncel insani yardım gündemini, Filistin'deki durumu ve sivil toplumun sorumluluklarını değerlendirdi.",
      "Programda derneğimizin 1993 yılında Ankara'da başlayan gönüllü yardım yolculuğundan bugüne uzanan su kuyusu, yetim hamiliği, kurban ve kalıcı eser projeleri kamuoyuyla paylaşıldı.",
      "Görsel medya arşivimizi Galeri ve resmi YouTube kanalımız üzerinden takip edebilirsiniz.",
    ],
    relatedServiceSlug: "kulturel-faaliyetler",
    relatedServiceTitle: "Kültürel Faaliyetler",
  },
  {
    slug: "stklardan-katliami-durdurun-cagrisi",
    title: "STK'lardan \"Katliamı Durdurun\" Çağrısı",
    category: "Basında Biz",
    publishedDate: "26 Mayıs 2025",
    readingTime: "3 dk okuma",
    author: "İnsan Hak-Der",
    excerpt:
      "Gazze'deki sivil kayıplara ve insani kuşatmaya karşı Türkiye'deki duyarlı sivil toplum kuruluşları ortak basın açıklamasıyla uluslararası kamuoyuna acil müdahale çağrısı yaptı.",
    coverImageUrl:
      "https://insanhakder.org/wp-content/uploads/2025/05/basin1-1000x500.png",
    coverImageAlt: "STK ortak basın açıklaması – İnsan Hak-Der",
    tags: ["Gazze", "STK", "İnsani Diplomasi"],
    paragraphs: [
      "Gazze'de 2 milyonu aşkın sivilin yaşam hakkını hedef alan bombardıman ve abluka karşısında Türkiye'deki sivil toplum kuruluşları ortak bir basın açıklamasıyla dünyaya 'Durdurun bu katliamı!' çağrısında bulundu.",
      "İnsan Hakları ve Hizmet Derneği (İnsan Hak-Der) olarak katıldığımız ortak açıklamada; insani yardım koridorlarının kesintisiz biçimde açılması, sivillerin, hastanelerin ve çocukların korunması için uluslararası mekanizmaların derhal harekete geçmesi gerektiği vurgulandı.",
      "Derneğimiz hem insani diplomasi zemininde hak savunuculuğunu sürdürmekte hem de sahaya acil gıda ve yaşam desteği ulaştırmaya devam etmektedir.",
    ],
    relatedServiceSlug: "acil-yardim-calismalari",
    relatedServiceTitle: "Acil Yardım Çalışmaları",
  },
];
