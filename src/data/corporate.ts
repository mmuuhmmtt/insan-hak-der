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
  title: "İnsan Hakları ve Hizmet Derneği Hakkında",
  lead: "1993 yılında Ankara'da başlayan gönüllü yardım seferberliğinden 2006 yılındaki resmi dernek kuruluşuna ve bugünkü kapsamlı hizmet alanlarımıza uzanan hak temelli insani hizmet yolculuğumuz.",
  mission:
    "Savaş, afet, yoksulluk ve hak ihlallerinden etkilenen mazlum coğrafyalara ve ülkemizdeki ihtiyaç sahiplerine; insan onurunu koruyan, şeffaf, helal ve temiz kaynak ilkelerine bağlı acil yardım ve kalıcı eserler ulaştırmak.",
  vision:
    "Kriz anlarında ilk ulaşan, kalıcı eserlerle (su kuyusu, yetimhane, okul ve medrese, yol ve köprü) toplumların kendi ayakları üzerinde durmasını sağlayan, insani diplomaside öncü ve güvenilir bir sivil toplum kuruluşu olmak.",
  principles: [
    "Amblemimizdeki Hanzala figürüyle Mescid-i Aksa ve Filistin davasına sarsılmaz duyarlılık",
    "Yardım ve tedarik süreçlerinde helal, temiz ve şeffaf kaynak hassasiyeti",
    "Kredi kartı/POS kullanmaksızın resmi katılım bankası IBAN hesaplarıyla emanet bilinci",
    "Yurt içi ve yurt dışında ayrım gözetmeksizin hızlı, yerinde ve sürdürülebilir hizmet",
  ],
  storyParagraphs: [
    "Bosna Hersek'teki işgale karşı Almanya'da başlatılan İHH yardım seferberliğinin Ankara'daki gönüllü uzantısı olarak 1993 yılında ilk saha çalışmalarımız başladı. Yıllar içinde farklı coğrafyalara ulaşan bu gönüllü hareket, 2006 yılında 'İnsan Hakları ve Hizmet Derneği' unvanıyla resmi dernek statüsü kazandı.",
    "Derneğimiz; insani diplomasiden acil gıda desteğine, ibadet ve eğitim yapılarının imarından giyime, yetim hamiliğinden sağlık projelerine kadar geniş bir yelpazede hizmet üretmektedir.",
    "Türkiye'deki İHH teşkilatlanması sürecinde 'İHH Ankara' adıyla görev üstlenen yapımız; ahlak ve maneviyat eksenli temiz toplum idealini merkeze alarak helal üretimlere yöneldi ve GİMDES'ten helal sertifikası alan Türkiye'deki ilk sivil toplum kuruluşu oldu. Kurumsal satın alma ve tedarik süreçlerimiz de aynı helal hassasiyetiyle sürdürülmektedir.",
    "Kuruluşumuzdan itibaren faizli bankacılık sisteminde hesap açmayan ve kredi kartıyla bağış kabul etmeyen derneğimiz, bağışçılarımızın emanetlerini hiçbir kesinti uygulamadan doğrudan gerçek ihtiyaç sahiplerine ulaştırmaktadır.",
    "Amblemimizde yer alan Hanzala figürü Mescid-i Aksa ve Filistin davasına olan sarsılmaz bağlılığımızı simgelerken, kurumsal renklerimiz de Filistin bayrağının onurlu çizgisinden ilham almaktadır.",
    "Kurban, yetim hamiliği, katarakt ameliyatları ve insani diplomasi alanlarında Ankara merkezli birçok öncü projeye imza atan derneğimiz, Temmuz 2021 itibarıyla ulusal ve uluslararası tüm faaliyetlerini kendi misyonu doğrultusunda 'İnsan Hak-Der' adıyla sürdürmektedir.",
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
      title: "Resmi Dernek Kuruluşu",
      description:
        "Büyüyen saha çalışmaları 'İnsan Hakları ve Hizmet Derneği' adıyla resmi dernek statüsüne kavuştu.",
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
        "Acil yardımdan yetimhane ve medrese imarına, su kuyularından katarakt ameliyatlarına ve insani diplomasiye kadar tüm hizmet başlıklarında faaliyetler sürmektedir.",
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
