export interface TimelineMilestone {
  year: string;
  title: string;
  description: string;
}

export interface BoardMember {
  id: string;
  fullName: string;
  roleTitle: string;
  isPresident?: boolean;
  bio: string;
  photoUrl: string | null;
}

export const CORPORATE_ABOUT = {
  title: "Hakkımızda",
  lead: "1993 yılında Ankara'da başlayan gönüllü yardım seferberliğinden 2006 yılındaki resmi dernek kuruluşuna ve bugünkü kapsamlı hizmet alanlarımıza uzanan hak temelli insani hizmet yolculuğumuz.",
  mission:
    "Savaş, afet, yoksulluk ve hak ihlallerinden etkilenen mazlum coğrafyalara ve ülkemizdeki ihtiyaç sahiplerine; insan onurunu koruyan, şeffaf, helal ve temiz kaynak ilkelerine bağlı acil yardım ve kalıcı eserler ulaştırmak.",
  vision:
    "Kriz anlarında ilk ulaşan, kalıcı eserlerle (su kuyusu, yetimhane, okul ve medrese, yol ve köprü) toplumların kendi ayakları üzerinde durmasını sağlayan, insani diplomaside öncü ve güvenilir bir sivil toplum kuruluşu olmak.",
  principles: [
    "Amblemimizdeki Hanzala figürüyle Mescid-i Aksa ve Filistin davasına sarsılmaz hassasiyet",
    "Yardım ve tedarik süreçlerinde helal ve temizi önemseyerek şeffaf bir şekilde hareket etmek",
    "Kredi kartı/POS kullanmaksızın katılım bankası IBAN hesaplarıyla emanet bilinci",
    "Yurt içi ve yurt dışında ayrım gözetmeksizin hızlı, yerinde ve sürdürülebilir hizmet",
  ],
  storyParagraphs: [
    "Bosna Hersek işgaline karşı Almanya’da kurulan yardım faaliyetlerine başlayan İHH (Internationale Humanitären Hilfsorganisation e.v.), Ankara’da 1993 yılında gönüllü çalışmalar ile yardım faaliyetlerine başladı. Zaman içinde dünyanın birçok yerine ulaşan Derneğimiz 2006 senesinde (İnsan Hakları ve Hizmet Derneği) adını alarak resmi hüviyetine kavuştu.",
    "Derneğimiz İnsani Diplomasiden Gıdaya, Camilerden Giyime, Yetim hamiliğinden Sağlık çalışmalarına kadar birçok ayrı alanda faaliyet yürütmektedir.",
    "Türkiye’de İHH (İnsan Hak ve Hürriyetleri İnsani Yardım Vakfı) teşkilatlanması esnasında “İHH Ankara” adını almış, önce ahlak ve maneviyat çizgisinde, temiz toplum inşasını amaçlayarak Helal üretimlere başlayıp sonrasında Gimdes’ten Helal sertifikası alan Türkiye’nin ilk sivil toplum kuruluşu olmuştur. Ürünlerin satın alınmaları da bu minvalde yapılmaktadır.",
    "Derneğimiz, faaliyetlerine başladığı günden bu yana faizli bankalarda hesap açmamış, kredi kartı ile bağış kabul etmemiştir. Kardeşlerimizin hassasiyetlerine binaen yapılan bağışlar (zekât, yetim ödemesi vb.) üzerinden kesinti yapılmadan doğrudan ihtiyaç sahiplerine ulaştırılmaktadır.",
    "Amblemimiz içerisinde bulunan HANZALA figürü Mescid-i Aksa ve Filistin davamızı temsil etmekte olup kurulduğumuzdan bu yana da renklerimizi Filistin bayrağı renklerinden almaktayız. Kurban, yetim hamiliği, katarakt ve İnsani diplomasi alanında birçok ilke imza atan ve Ankara’da bu çalışmaların önderliğini yapan Derneğimiz, 2021 Temmuz ayı itibarıyla Ulusal ve Uluslararası çalışmaların tamamını kendi misyonu çerçevesinde yapmayı ve toplumumuza bu çalışmaları anlatmayı amaçlamıştır. Yukarıda açıkladığımız üzere İnsan Hakları ve Hizmet Derneği kısaltımı ile (İNSAN HAK DER) olarak yolumuza devam etmekteyiz.",
  ],
  timeline: [
    {
      year: "1993",
      title: "Ankara'da Gönüllü Başlangıç",
      description:
        "Bosna Hersek işgali sürecinde Ankara'da gönüllü yardım faaliyetleriyle ilk insani yardım adımları atıldı.",
    },
    {
      year: "2006",
      title: "Kurumsallaşma",
      description:
        "Büyüyen saha çalışmaları, insani diplomasi ve uluslararası hizmetlerin akabinde İnsan Hak Der Derneği adıyla resmî hüviyetine kavuşmuştur.",
    },
    {
      year: "2021",
      title: "İnsan Hak-Der Özgün Misyonu",
      description:
        "Temmuz 2021 itibarıyla yurt içi ve yurt dışı tüm çalışmalar doğrudan İnsan Hak-Der misyonu ve kurumsal kimliği altında toplandı.",
    },
    {
      year: "Günümüz",
      title: "Çok Yönlü Kesintisiz Hizmet",
      description:
        "Geçmişten gelen tecrübeleri günümüzdeki hizmetlere yansıtarak acil yardımdan yetimhane ve medrese imarına, su kuyularından katarakt ameliyatlarına ve insani diplomasiye kadar tüm hizmet başlıklarında faaliyetler sürmektedir.",
    },
  ] satisfies TimelineMilestone[],
};

export const BOARD_MEMBERS: BoardMember[] = [
  {
    id: "mustafa-sinan",
    fullName: "Mustafa SİNAN",
    roleTitle: "Yönetim Kurulu Başkanı",
    isPresident: true,
    bio: "İnsan Hakları ve Hizmet Derneği'nin yurt içi ve yurt dışı insani yardım, kalıcı eser ve insani diplomasi faaliyetlerine başkanlık etmektedir.",
    photoUrl: "/images/kurumsal/mustafa-sinan.jpeg",
  },
  {
    id: "zeynel-abidin-ozkan",
    fullName: "Zeynel Abidin ÖZKAN",
    roleTitle: "Yönetim Kurulu Başkan Yrd.",
    bio: "Derneğin saha organizasyonları ve kurumsal koordinasyon süreçlerinde başkan yardımcılığı görevini yürütmektedir.",
    photoUrl: null,
  },
  {
    id: "yunus-savran",
    fullName: "Yunus SAVRAN",
    roleTitle: "Yönetim Kurulu Saymanı",
    bio: "Bağış emanetlerinin resmi katılım bankası hesapları üzerinden şeffaf biçimde takibi ve mali disiplin süreçlerinden sorumludur.",
    photoUrl: null,
  },
  {
    id: "mustafa-sefa-turkoglu",
    fullName: "Mustafa Sefa TÜRKOĞLU",
    roleTitle: "Yönetim Kurulu Sekreteri",
    bio: "Dernek genel sekreterliği, resmi yazışmalar ve kurumsal arşiv süreçlerini koordine etmektedir.",
    photoUrl: null,
  },
  {
    id: "tamer-akar",
    fullName: "Tamer AKAR",
    roleTitle: "Yönetim Kurulu Asil Üye",
    bio: "Yurt içi ve yurt dışı saha yardım faaliyetlerinin planlama ve denetim süreçlerine katkı sunmaktadır.",
    photoUrl: null,
  },
  {
    id: "zubeyir-serttas",
    fullName: "Zübeyir SERTTAŞ",
    roleTitle: "Yönetim Kurulu Asil Üye",
    bio: "Kalıcı eserler ve sosyal destek projelerinin yürütülmesinde yönetim kurulu üyesi olarak görev almaktadır.",
    photoUrl: null,
  },
  {
    id: "harun-ozcelik",
    fullName: "Harun ÖZÇELİK",
    roleTitle: "Yönetim Kurulu Asil Üye",
    bio: "Eğitim, kültürel faaliyetler ve gönüllü koordinasyon çalışmalarında aktif görev yürütmektedir.",
    photoUrl: null,
  },
  {
    id: "mustafa-baspehlivan",
    fullName: "Mustafa BAŞPEHLİVAN",
    roleTitle: "Yönetim Kurulu Asil Üye",
    bio: "Derneğin stratejik yardım programları ve kurumsal dayanışma faaliyetlerinde görev almaktadır.",
    photoUrl: null,
  },
];
