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
  coverImageUrl: string | null;
  coverImageAlt: string;
  videoUrl?: string;
  sourceUrl?: string;
  sourceLabel?: string;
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
    slug: "ismail-haniye-ile-filistin-ve-gazze-gorusmesi",
    title: "İsmail Haniye ile Filistin ve Gazze’nin Durumu Görüşüldü",
    category: "İnsani Diplomasi",
    publishedDate: "8 Aralık 2026",
    readingTime: "1 dk okuma",
    author: "İnsan Hak-Der",
    excerpt:
      "İnsan Hak-Der arşivinden. İsmail Haniye ile yapılan geçmiş görüşmede Filistin ve Gazze’deki insani durum ele alındı.",
    coverImageUrl: `/images/saha/insani-diplomasi/${encodeURIComponent("WhatsApp Image 2026-12-05 at 16.58.18.jpeg")}`,
    coverImageAlt: "İsmail Haniye ile yapılan görüşmeden İnsan Hak-Der arşiv fotoğrafı",
    sourceUrl: "https://ecfr.eu/special/mapping_palestinian_politics/ismail_haniyeh_plc/",
    sourceLabel: "İsmail Haniye hakkında biyografik kaynak (ECFR)",
    tags: ["Filistin", "Gazze", "İnsani Diplomasi"],
    paragraphs: [
      "İnsan Hak-Der’in insani diplomasi temasları kapsamında İsmail Haniye ile yapılan görüşmede Filistin ve Gazze’nin durumu ele alındı. Görüşmeden bir kareyi dernek arşivimizden paylaşıyoruz.",
      "İsmail Haniye, 2006 seçimlerinin ardından Filistin Yönetimi hükümetinin başbakanı oldu. 2017’den Temmuz 2024’te Tahran’da öldürülmesine kadar Hamas’ın Siyasi Büro Başkanlığı görevini yürüttü.",
    ],
    relatedServiceSlug: "insani-diplomasi",
    relatedServiceTitle: "İnsani Diplomasi",
  },
  {
    slug: "mustafa-sinan-moderatorde-ramazan-ve-bayram-calismalari",
    title: "Mustafa Sinan Moderatör’de Ramazan ve Bayram Çalışmalarını Anlattı",
    category: "Basında Biz",
    publishedDate: "8 Aralık 2026",
    readingTime: "1 dk okuma",
    author: "İnsan Hak-Der",
    excerpt:
      "Yönetim Kurulu Başkanımız Mustafa Sinan, Moderatör programında Yekpa Ahmed’in konuğu oldu. Programda derneğimizin Ramazan ve bayram çalışmaları ele alındı.",
    coverImageUrl: "https://i.ytimg.com/vi/ILTE0TkSsww/maxresdefault.jpg",
    coverImageAlt: "Mustafa Sinan’ın konuk olduğu Moderatör programının kapak görseli",
    videoUrl: "https://www.youtube.com/watch?v=ILTE0TkSsww",
    tags: ["Ramazan", "Bayram", "Basında Biz"],
    paragraphs: [
      "İnsan Hakları ve Hizmet Derneği Yönetim Kurulu Başkanı Mustafa Sinan, Yekpa Ahmed’in sunduğu Moderatör programına konuk oldu. Söyleşinin gündeminde derneğimizin Ramazan ayında ve bayram döneminde yürüttüğü yardım çalışmaları vardı.",
      "Söyleşinin tamamını yazının kapağındaki bağlantıdan YouTube’da izleyebilirsiniz.",
    ],
    relatedServiceSlug: "ramazan-calismalari",
    relatedServiceTitle: "Ramazan Çalışmaları",
  },
  {
    slug: "mustafa-sinan-trt-avaz-panorama",
    title: "Mustafa Sinan, TRT Avaz’ın Panorama Programında",
    category: "Basında Biz",
    publishedDate: "8 Aralık 2026",
    readingTime: "1 dk okuma",
    author: "İnsan Hak-Der",
    excerpt:
      "Mustafa Sinan, 25 Haziran 2016’da TRT Avaz’ın Panorama programına dönemin İHH Ankara Sorumlusu olarak konuk oldu.",
    coverImageUrl: "https://i.ytimg.com/vi/cHkt86Ue94Y/maxresdefault.jpg",
    coverImageAlt: "Mustafa Sinan’ın konuk olduğu TRT Avaz Panorama programının kapak görseli",
    videoUrl: "https://www.youtube.com/watch?v=cHkt86Ue94Y",
    tags: ["TRT Avaz", "Panorama", "Mustafa Sinan", "İnsani Yardım"],
    paragraphs: [
      "TRT Avaz’ın 25 Haziran 2016 tarihli Panorama yayınında Mustafa Sinan, dönemin İHH Ankara Sorumlusu olarak yer aldı. “Türkiye’den Dünyaya Hayır Köprüsü: İHH” başlıklı bölümün gündeminde İHH’nın insani yardım çalışmaları vardı.",
      "Program kaydını yazının kapağındaki bağlantıdan TRT Avaz’ın YouTube kanalında izleyebilirsiniz.",
    ],
    relatedServiceSlug: "acil-yardim-calismalari",
    relatedServiceTitle: "Acil Yardım Çalışmaları",
  },
  {
    slug: "mustafa-sinan-hayra-kosanlar-kosova-filistin",
    title: "Dün Kosova, Bugün Filistin, Ya Yarın? Mustafa Sinan Hayra Koşanlar’da",
    category: "Basında Biz",
    publishedDate: "8 Aralık 2026",
    readingTime: "1 dk okuma",
    author: "İnsan Hak-Der",
    excerpt:
      "Mustafa Sinan, Hayra Koşanlar podcast’inin üçüncü bölümüne konuk oldu. Bölüm, Kosova ve Filistin üzerinden insani dayanışmayı gündeme taşıyor.",
    coverImageUrl: "https://i.ytimg.com/vi/iWjZ7UyDDpI/maxresdefault.jpg",
    coverImageAlt: "Mustafa Sinan’ın konuk olduğu Hayra Koşanlar podcast’inin kapak görseli",
    videoUrl: "https://www.youtube.com/watch?v=iWjZ7UyDDpI",
    tags: ["Kosova", "Filistin", "Hayra Koşanlar", "Mustafa Sinan"],
    paragraphs: [
      "Mustafa Sinan, Hayra Koşanlar podcast’inin “Dün Kosova, Bugün Filistin, Ya Yarın?” başlıklı üçüncü bölümünde yer aldı. Bölümün başlığı, farklı dönem ve coğrafyalardaki insani krizler karşısında dayanışmanın nasıl sürdürülebileceği sorusunu gündeme getiriyor.",
      "Söyleşinin tamamını yazının kapağındaki bağlantıdan YouTube’da izleyebilirsiniz.",
    ],
    relatedServiceSlug: "insani-diplomasi",
    relatedServiceTitle: "İnsani Diplomasi",
  },
  {
    slug: "gazzede-gida-kolisi-dagitimi",
    title: "Gazze’de Gıda Kolisi Dağıtımı",
    category: "Saha Haberleri",
    publishedDate: "7 Aralık 2026",
    readingTime: "1 dk okuma",
    author: "İnsan Hak-Der",
    excerpt:
      "Filistin ve Gazze’ye yönelik yardımlarımız kapsamında, Gazze Şeridi’nin kuzeyinde yerinden edilen ailelere 70 gıda kolisi ulaştırdık.",
    coverImageUrl: "https://i.ytimg.com/vi/aDoy_QlOfcc/maxresdefault.jpg",
    coverImageAlt: "Gazze’de gıda kolisi dağıtımı videosunun kapak görseli",
    videoUrl: "https://www.youtube.com/watch?v=aDoy_QlOfcc",
    tags: ["Filistin", "Gazze", "Gıda Yardımı", "Gıda Kolisi"],
    paragraphs: [
      "Evlerinden ayrılmak zorunda kalan aileler için temel gıdaya düzenli erişim zorlaşıyor. İnsan Hak-Der olarak Gazze Şeridi’nin kuzeyinde yerinden edilen ailelerin günlük mutfak ihtiyaçlarına destek olmak için 70 gıda kolisi ulaştırdık.",
      "Dağıtımdan görüntüleri yazının kapağındaki bağlantıdan YouTube’da izleyebilirsiniz.",
    ],
    relatedServiceSlug: "filistin-ve-gazze-yardimlari",
    relatedServiceTitle: "Filistin ve Gazze Yardımları",
  },
  {
    slug: "gazze-cadir-okullarina-ogretmen-destegi",
    title: "Gazze’de Çadır Okullarına Öğretmen Desteği",
    category: "Saha Haberleri",
    publishedDate: "7 Aralık 2026",
    readingTime: "1 dk okuma",
    author: "İnsan Hak-Der",
    excerpt:
      "Gazze’de eğitimin devam edebilmesi için çadır okullarında görev yapan öğretmenlere destek sağlıyoruz. Bu çalışmayı saha videomuzda paylaşıyoruz.",
    coverImageUrl: "https://i.ytimg.com/vi/mql8ZgxKgdw/maxresdefault.jpg",
    coverImageAlt: "Gazze’de çadır okullarına öğretmen desteği videosunun kapağı",
    videoUrl: "https://www.youtube.com/watch?v=mql8ZgxKgdw",
    tags: ["Gazze", "Eğitim", "Öğretmen Desteği"],
    paragraphs: [
      "Gazze’de okula erişimin kesintiye uğradığı koşullarda çadır okulları, çocukların yeniden derslere katılabildiği bir alan sağlıyor. Burada görev yapan öğretmenler, zor şartlara rağmen derslerin sürmesi için emek veriyor.",
      "İnsan Hak-Der olarak Gazze’deki eğitim çalışmalarımız kapsamında çadır okullarında görev yapan öğretmenlere destek sağlıyoruz. Çocukların öğrenmeye devam edebilmesi için bu desteğin önemli bir yeri var.",
      "Çadır okullarına yönelik öğretmen desteği çalışmamızı kapaktaki bağlantıdan YouTube’da izleyebilirsiniz.",
    ],
    relatedServiceSlug: "filistin-ve-gazze-yardimlari",
    relatedServiceTitle: "Filistin ve Gazze Yardımları",
  },
  {
    slug: "gazze-acil-cadir-yardimi",
    title: "Gazze’de Acil Çadır Yardımı",
    category: "Saha Haberleri",
    publishedDate: "7 Aralık 2026",
    readingTime: "1 dk okuma",
    author: "İnsan Hak-Der",
    excerpt:
      "Filistin ve Gazze’ye yönelik acil barınma desteğimiz kapsamında, Gazze’de evlerini kaybedenlere çadır ulaştırdık. Videoda 30 numaralı çadırın teslimini paylaşıyoruz.",
    coverImageUrl: "https://i.ytimg.com/vi/2S-bFgCL7J0/maxresdefault.jpg",
    coverImageAlt: "Gazze’de acil çadır yardımı videosunun kapak görseli",
    videoUrl: "https://www.youtube.com/watch?v=2S-bFgCL7J0",
    tags: ["Filistin", "Gazze", "Acil Yardım", "Barınma"],
    paragraphs: [
      "Gazze’de evlerinden ayrılmak zorunda kalan aileler için barınma, en acil ihtiyaçlardan biri. Bir çadır, ailelerin bir arada kalabilecekleri ve günlük ihtiyaçlarını karşılayabilecekleri geçici bir alan sağlıyor.",
      "İnsan Hak-Der olarak Filistin ve Gazze’ye yönelik acil yardımlarımız kapsamında, Gazze’de evlerini kaybedenlere barınma desteği ulaştırıyoruz. 30 numaralı çadırın teslimini yazının kapağındaki bağlantıdan YouTube’da izleyebilirsiniz.",
    ],
    relatedServiceSlug: "filistin-ve-gazze-yardimlari",
    relatedServiceTitle: "Filistin ve Gazze Yardımları",
  },
  {
    slug: "gazze-icin-el-ele",
    title: "Gazze İçin El Ele",
    category: "Saha Haberleri",
    publishedDate: "26 Mayıs 2025",
    readingTime: "1 dk okuma",
    author: "İnsan Hak-Der",
    excerpt:
      "Saldırılardan etkilenen Gazze halkına acil yardım ulaştırmak amacıyla İçişleri Bakanlığı, AFAD ve sivil toplum kuruluşlarının iş birliğiyle başlatılan kampanya kapsamında Ankara'da bir araya geldik.",
    coverImageUrl: "/images/blog/gazze-icin-el-ele.png",
    sourceUrl: "https://www.instagram.com/p/DGkkM__MOx2/?hl=tr&img_index=1",
    coverImageAlt: "Gazze İçin El Ele acil yardım çalışması – İnsan Hak-Der",
    tags: ["Gazze", "Acil Yardım", "STK"],
    paragraphs: [
      "Saldırılardan etkilenen Gazze halkına acil insani yardım ulaştırmak amacıyla İçişleri Bakanlığı, AFAD ve sivil toplum kuruluşlarının iş birliğiyle başlatılan 'Gazze İçin El Ele' kampanyasını gerçekleştirmek üzere Ankara'da bir araya geldik.",
    ],
    relatedServiceSlug: "filistin-ve-gazze-yardimlari",
    relatedServiceTitle: "Filistin ve Gazze Yardımları",
  },
  {
    slug: "afrikada-su-kuyusu-ziyareti",
    title: "Mustafa Sinan’ın Afrika’da Su Kuyusu Ziyareti",
    category: "Saha Haberleri",
    publishedDate: "8 Aralık 2026",
    readingTime: "1 dk okuma",
    author: "İnsan Hak-Der",
    excerpt:
      "Yönetim Kurulu Başkanımız Mustafa Sinan, bağışçılarımızın desteğiyle Afrika’da açılan su kuyularını ziyaret etti.",
    coverImageUrl: "https://i.ytimg.com/vi/7f70pkjdyUw/maxresdefault.jpg",
    coverImageAlt: "Afrika’da su kuyusu ziyareti videosunun kapak görseli",
    videoUrl: "https://www.youtube.com/watch?v=7f70pkjdyUw",
    tags: ["Afrika", "Su Kuyusu", "Temiz Su"],
    paragraphs: [
      "Temiz suya düzenli erişim, içme suyu ve günlük ihtiyaçlar için büyük önem taşıyor. İnsan Hak-Der olarak bağışçılarımızın katkısıyla Afrika’da su kuyuları açarak temiz suya erişimi destekliyoruz.",
      "Yönetim Kurulu Başkanımız Mustafa Sinan’ın su kuyusu ziyaretinden görüntüleri ve sahadaki sohbeti, yazının kapağındaki bağlantıdan YouTube’da izleyebilirsiniz.",
    ],
    relatedServiceSlug: "su-kuyusu-calismalari",
    relatedServiceTitle: "Su Kuyusu Çalışmaları",
  },
  {
    slug: "gazzede-un-dagitimi",
    title: "Gazze’de Un Dağıtımı",
    category: "Saha Haberleri",
    publishedDate: "7 Aralık 2026",
    readingTime: "1 dk okuma",
    author: "İnsan Hak-Der",
    excerpt:
      "Filistin ve Gazze’ye yönelik gıda yardımlarımız kapsamında, temel gıdaya erişmekte zorlanan ailelere un ulaştırdık.",
    coverImageUrl: "https://i.ytimg.com/vi/fbx-Mr3qTbU/maxresdefault.jpg",
    coverImageAlt: "Gazze’de un dağıtımı videosunun kapak görseli",
    videoUrl: "https://www.youtube.com/watch?v=fbx-Mr3qTbU",
    tags: ["Filistin", "Gazze", "Gıda Yardımı", "Un Dağıtımı"],
    paragraphs: [
      "Un, ailelerin ekmek ve günlük yemeklerini hazırlamak için kullandığı temel gıdalardan biri. İnsan Hak-Der olarak Gazze’de gıdaya erişmekte zorlanan ailelere un ulaştırarak günlük ihtiyaçlarının karşılanmasına destek olduk.",
      "Dağıtımdan görüntüleri saha videomuzda paylaşıyoruz. Videoyu yazının kapağındaki bağlantıdan YouTube’da izleyebilirsiniz.",
    ],
    relatedServiceSlug: "filistin-ve-gazze-yardimlari",
    relatedServiceTitle: "Filistin ve Gazze Yardımları",
  },
  {
    slug: "gazzede-hasta-odemesi-destegi",
    title: "Gazze’de Hasta Ödemesi Desteği",
    category: "Saha Haberleri",
    publishedDate: "7 Aralık 2026",
    readingTime: "1 dk okuma",
    author: "İnsan Hak-Der",
    excerpt:
      "Filistin ve Gazze’ye yönelik sağlık yardımlarımız kapsamında, sağlık giderlerini karşılamakta zorlanan hastalara ödeme desteği sağlıyoruz.",
    coverImageUrl: "https://i.ytimg.com/vi/QTe5C2N06jI/maxresdefault.jpg",
    coverImageAlt: "Gazze’de hasta ödemesi desteği videosunun kapak görseli",
    videoUrl: "https://www.youtube.com/watch?v=QTe5C2N06jI",
    tags: ["Filistin", "Gazze", "Sağlık Yardımı", "Hasta Desteği"],
    paragraphs: [
      "Sağlık giderlerini karşılamakta zorlanan hastalar için maddi destek, tedaviye erişimin önündeki engellerden birini azaltıyor. İnsan Hak-Der olarak Gazze’de yürüttüğümüz sağlık yardımları kapsamında bu giderlere katkı sağlıyoruz.",
      "Hasta ödemesi desteğimizden bir örneği saha videomuzda paylaşıyoruz. Videoyu yazının kapağındaki bağlantıdan YouTube’da izleyebilirsiniz.",
    ],
    relatedServiceSlug: "filistin-ve-gazze-yardimlari",
    relatedServiceTitle: "Filistin ve Gazze Yardımları",
  },
  {
    slug: "gazze-cocuklara-gozluk-yardimi",
    title: "Gazze’de Çocuklara Gözlük Yardımı",
    category: "Saha Haberleri",
    publishedDate: "7 Aralık 2026",
    readingTime: "1 dk okuma",
    author: "İnsan Hak-Der",
    excerpt:
      "Filistin ve Gazze yardımlarımız kapsamında Cibaliye’de gözlüğe ihtiyaç duyan çocuklara destek olduk. Saha videosunda ilk iki çocuğa gözlüklerinin teslimini paylaşıyoruz.",
    coverImageUrl: "https://i.ytimg.com/vi/2Bbx1_fgoA8/hqdefault.jpg",
    coverImageAlt: "Gazze’de çocuklara gözlük yardımı videosunun kapak görseli",
    videoUrl: "https://www.youtube.com/watch?v=2Bbx1_fgoA8",
    tags: ["Filistin", "Gazze", "Cibaliye", "Gözlük Yardımı"],
    paragraphs: [
      "Bir çocuğun tahtayı görebilmesi, kitap okuyabilmesi ve dersleri rahat takip edebilmesi için gözlük günlük bir ihtiyaç. Filistin ve Gazze’ye yönelik yardımlarımız kapsamında Cibaliye’de numaralı gözlüğe ihtiyaç duyan çocuklara destek olduk.",
      "Saha videosunda çalışmanın ilk iki gözlük teslimi yer alıyor. Yazının kapağındaki bağlantıyı kullanarak teslim anlarını YouTube’da izleyebilirsiniz.",
    ],
    relatedServiceSlug: "filistin-ve-gazze-yardimlari",
    relatedServiceTitle: "Filistin ve Gazze Yardımları",
  },
  {
    slug: "endonezya-buyukelcisinden-ziyaret",
    title: "Endonezya Büyükelçisinden Ziyaret",
    category: "İnsani Diplomasi",
    publishedDate: "26 Mayıs 2025",
    readingTime: "1 dk okuma",
    author: "İnsan Hak-Der",
    excerpt:
      "Endonezya Büyükelçi Müşaviri Fitriyani Riduan Hanımefendi'yi dernek merkezimizde kabul ederek yurt içi ve yurt dışı insani yardım faaliyetlerimiz hakkında bilgi paylaştık.",
    coverImageUrl: "/images/blog/endonezya-buyukelcisinden-ziyaret.png",
    sourceUrl: "https://www.instagram.com/p/CtL_6CdLzfi/",
    coverImageAlt: "Endonezya Büyükelçiliği ziyareti – İnsan Hak-Der",
    tags: ["İnsani Diplomasi", "Ziyaret"],
    paragraphs: [
      "Endonezya Büyükelçi Müşaviri Fitriyani Riduan Hanımefendi’yi merkezimizde kabul ettik. Faaliyetlerimiz hakkında bilgi alan Fitriyani Riduan’a teşriflerinden dolayı teşekkür ederiz.",
    ],
    relatedServiceSlug: "insani-diplomasi",
    relatedServiceTitle: "İnsani Diplomasi",
  },
  {
    slug: "tivi-6-yeni-bir-dunya-mustafa-sinan-abdurrahman-dilipak",
    title: "Tivi 6 / Yeni Bir Dünya / Mustafa SİNAN / Abdurrahman DİLİPAK",
    category: "Basında Biz",
    publishedDate: "26 Mayıs 2025",
    readingTime: "2 dk okuma",
    author: "İnsan Hak-Der",
    excerpt:
      "Yönetim Kurulu Başkanımız Mustafa SİNAN, Tivi 6 ekranlarında yayınlanan Yeni Bir Dünya programında insani yardım çalışmaları ve küresel krizler üzerine değerlendirmelerde bulundu.",
    coverImageUrl: "/images/blog/tivi-6-yeni-bir-dunya.png",
    videoUrl: "https://www.youtube.com/watch?v=wJ8uwCiPkVI",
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
    title: "STK’lardan “Katliamı Durdurun” Çağrısı",
    category: "Basında Biz",
    publishedDate: "26 Mayıs 2025",
    readingTime: "3 dk okuma",
    author: "İnsan Hak-Der",
    excerpt:
      "Gazze'deki sivil kayıplara ve insani kuşatmaya karşı Türkiye'deki duyarlı sivil toplum kuruluşları ortak basın açıklamasıyla uluslararası kamuoyuna acil müdahale çağrısı yaptı.",
    coverImageUrl: "/images/blog/stklardan-katliami-durdurun-cagrisi.png",
    sourceUrl: "https://www.yeniakit.com.tr/haber/stklardan-katliami-durdurun-cagrisi-1795635.html",
    coverImageAlt: "STK ortak basın açıklaması – İnsan Hak-Der",
    tags: ["Gazze", "STK", "İnsani Diplomasi"],
    paragraphs: [
      "Gazze’deki bombardıman ve sivil kayıplar üzerine Türkiye’deki sivil toplum kuruluşları, Yeni Akit’e yaptıkları açıklamalarda saldırıların durdurulması çağrısında bulundu.",
      "Açıklamaya katılan İnsan Hak-Der Yönetim Kurulu Başkanı Mustafa Sinan, Gazze’de sivillerin açlık ve yoksullukla karşı karşıya olduğunu belirterek saldırıların sona ermesini istedi.",
    ],
    relatedServiceSlug: "acil-yardim-calismalari",
    relatedServiceTitle: "Acil Yardım Çalışmaları",
  },
];
