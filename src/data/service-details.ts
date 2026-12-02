import type { ServiceIconKey } from "@/types/site";

export interface ServiceScopeCard {
  title: string;
  description: string;
  iconKey: ServiceIconKey;
}

export interface ServiceProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface ServiceGalleryAsset {
  url: string | null;
  alt: string;
  caption: string;
}

export interface ServiceDetailContent {
  slug: string;
  heroSubtitle: string;
  overviewParagraphs: string[];
  scopes: ServiceScopeCard[];
  steps: ServiceProcessStep[];
  gallery: ServiceGalleryAsset[];
  faqs: ServiceFaqItem[];
  relatedSlugs: string[];
}

export const SERVICE_DETAILS_BY_SLUG: Record<string, ServiceDetailContent> = {
  "acil-yardim-calismalari": {
    slug: "acil-yardim-calismalari",
    heroSubtitle:
      "Deprem, sel, yangın ve çatışma gibi ani krizlerde bölgeye ilk saatlerden itibaren gıda, barınma ve hijyen desteği ulaştırıyoruz.",
    overviewParagraphs: [
      "Doğal afetler ve ani insani krizler, milyonlarca sivilin dakikalar içinde temel yaşam imkânlarından mahrum kalmasına yol açmaktadır. İnsan Hak-Der acil müdahale ekipleri, saha partnerleriyle birlikte bölgedeki en acil ihtiyaçları tespit ederek hızlı tedarik başlatır.",
      "Gıda kolisi, sıcak yemek, battaniye, çadır, temiz içme suyu ve hijyen paketleri öncelik sırasına göre afetzede ailelere doğrudan teslim edilir.",
    ],
    scopes: [
      {
        title: "Acil Gıda & Sıcak Yemek",
        description: "İlk müdahale aşamasında hazır kumanya ve sıcak yemek dağıtımları.",
        iconKey: "siren",
      },
      {
        title: "Barınma & Kışlık Destek",
        description: "Çadır, battaniye, yatak ve soğuk iklim koşullarına uygun kıyafet.",
        iconKey: "home",
      },
      {
        title: "Temiz Su & Hijyen",
        description: "Salgın riskine karşı içme suyu ve temel hijyen kitleri.",
        iconKey: "droplet",
      },
      {
        title: "Yerinde Hasar & İhtiyaç Tespiti",
        description: "Emanetlerin gerçekten en muhtaç ailelere ulaşması için saha kontrolü.",
        iconKey: "shield-heart",
      },
    ],
    steps: [
      {
        step: "01",
        title: "Kriz İhbarı ve Ön Tespit",
        description: "Yerel koordinatörler aracılığıyla bölgedeki öncelikli ihtiyaç listesi çıkarılır.",
      },
      {
        step: "02",
        title: "Acil Fon ve Tedarik",
        description: "Ulaştırılan destekler hızla temel yaşam malzemelerine dönüştürülür.",
      },
      {
        step: "03",
        title: "Saha Dağıtımı ve Raporlama",
        description: "Yardımlar ailelere ulaştırılır ve görsel kayıtlar kurumsal kanallarımızda paylaşılır.",
      },
    ],
    gallery: [
      {
        url: "https://insanhakder.org/wp-content/uploads/2025/05/acil1.png",
        alt: "Acil yardım çalışmaları saha dağıtım karesi – İnsan Hak-Der",
        caption: "Kriz bölgesinde acil yardım dağıtımı",
      },
      {
        url: "https://insanhakder.org/wp-content/uploads/2025/05/filistin1.png",
        alt: "Acil gıda ve insani yardım teslimatı – İnsan Hak-Der",
        caption: "İhtiyaç sahibi ailelere temel gıda ulaştırılması",
      },
      {
        url: null,
        alt: "Acil yardım ek sahadan kare – İnsan Hak-Der",
        caption: "Yeni saha fotoğrafları eklenecektir",
      },
    ],
    faqs: [
      {
        question: "Acil yardım bağışını nasıl ulaştırabilirim?",
        answer:
          "Resmi katılım bankası IBAN hesaplarımıza EFT/havale yoluyla veya merkezimizle iletişime geçerek elden destek ulaştırabilirsiniz.",
      },
      {
        question: "Acil yardımlar hangi bölgelere ulaştırılıyor?",
        answer:
          "Türkiye içi afet bölgeleri başta olmak üzere Filistin, Suriye, Afrika ve kriz yaşanan mazlum coğrafyalara ulaştırılır.",
      },
    ],
    relatedSlugs: [
      "filistin-ve-gazze-yardimlari",
      "multeci-yardimlari",
      "saglik-calismalari",
    ],
  },

  "filistin-ve-gazze-yardimlari": {
    slug: "filistin-ve-gazze-yardimlari",
    heroSubtitle:
      "Amblemimizdeki Hanzala duruşumuzla, abluka ve kriz altındaki Filistin ve Gazze halkına kesintisiz insani destek ulaştırıyoruz.",
    overviewParagraphs: [
      "İnsan Hakları ve Hizmet Derneği olarak kuruluşumuzdan bu yana Mescid-i Aksa ve Filistin davasını merkezimize aldık. 7 Ekim'den bu yana yoğunlaşan insani kriz ortamında Gazze halkının temel ihtiyaçlarını karşılamak için tüm saha imkânlarımızla seferber oluyoruz.",
      "Bölgedeki yerel koordinasyon ağımız üzerinden sıcak yemek ikramları, un ve gıda paketleri, temiz su tankerleri, bebek maması, ilaç ve acil barınma destekleri aralıksız sürdürülmektedir.",
    ],
    scopes: [
      {
        title: "Sıcak Yemek & Ekmek Dağıtımı",
        description: "Yerinden edilmiş aileler için günlük sıcak yemek ve temel gıda desteği.",
        iconKey: "heart-handshake",
      },
      {
        title: "Temiz İçme Suyu",
        description: "Su tankerleri ve arıtma noktalarıyla sağlıklı su temini.",
        iconKey: "droplet",
      },
      {
        title: "Bebek & Tıbbi İhtiyaçlar",
        description: "Bebek maması, hijyen paketi ve hastanelere ilaç/sarf malzemesi.",
        iconKey: "stethoscope",
      },
      {
        title: "Acil Barınma Desteği",
        description: "Çadır, battaniye ve kış koşullarına karşı koruyucu yaşam malzemeleri.",
        iconKey: "home",
      },
    ],
    steps: [
      {
        step: "01",
        title: "Bölgesel Tedarik Koordinasyonu",
        description: "Gazze ve çevresindeki güvenilir saha ekipleriyle anlık ihtiyaç planlaması yapılır.",
      },
      {
        step: "02",
        title: "Emanetlerin Hızlı Aktarımı",
        description: "Ulaştırılan bağışlar öncelikli olarak acil insani yardım fonuna aktarılır.",
      },
      {
        step: "03",
        title: "Yerinde Dağıtım & Şeffaflık",
        description: "Sıcak yemek ve gıda teslimatları sahadan görüntü ve haberlerle kamuoyuna sunulur.",
      },
    ],
    gallery: [
      {
        url: "https://insanhakder.org/wp-content/uploads/2025/05/filistin1.png",
        alt: "Filistin ve Gazze insani yardım çalışmaları – İnsan Hak-Der",
        caption: "Gazze acil yardım seferberliği",
      },
      {
        url: "https://insanhakder.org/wp-content/uploads/2025/05/basin1-1000x500.png",
        alt: "Gazze İçin El Ele yardım çalışması – İnsan Hak-Der",
        caption: "Gazze İçin El Ele saha dayanışması",
      },
      {
        url: "https://insanhakder.org/wp-content/uploads/2025/05/cami.png",
        alt: "Mescid-i Aksa ve Filistin kalıcı eser duyarlılığı – İnsan Hak-Der",
        caption: "Kudüs ve kalıcı eser duyarlılığımız",
      },
    ],
    faqs: [
      {
        question: "Gazze bağışım için hangi IBAN hesaplarını kullanabilirim?",
        answer:
          "Vakıf Katılım, Albaraka Türk veya Kuveyt Türk hesaplarımızdan herhangi birine EFT/havale ile gönderim yapabilir, teyit veya özel niyet için 0 312 231 45 45'ten bize ulaşabilirsiniz.",
      },
      {
        question: "Zekât ve fitrelerimi Filistin yardımlarına yönlendirebilir miyim?",
        answer:
          "Evet. Şartlı bağış niyetinizi belirtmek ve bilgi paylaşmak için EFT/havale sonrası telefon veya iletişim sayfamızdan bize ulaşabilirsiniz.",
      },
    ],
    relatedSlugs: [
      "acil-yardim-calismalari",
      "insani-diplomasi",
      "yetim-hamiligi",
    ],
  },

  "kurban-calismalari": {
    slug: "kurban-calismalari",
    heroSubtitle:
      "Vacip, adak, akika ve şükür kurbanı vekaletlerinizi İslami usullere uygun şekilde keserek ihtiyaç sahiplerine ulaştırıyoruz.",
    overviewParagraphs: [
      "Kurban ibadeti, kardeşlik bağlarını güçlendiren ve yıl boyunca et tüketemeyen milyonlarca mazlum haneye umut taşıyan bir dayanışma köprüsüdür. Kurbanlık seçimleri veteriner hekim ve dinî hassasiyetlere uygunluk kontrolleriyle yapılır.",
      "Yalnızca Kurban Bayramı döneminde değil, yılın 12 ayı boyunca adak, akika ve şükür kurbanlarınız ihtiyaç sahibi ailelere, medreselere ve yetimhanelere ulaştırılmaktadır.",
    ],
    scopes: [
      {
        title: "Vacip Kurban Organizasyonu",
        description: "Kurban Bayramı'nda yurt içi ve yurt dışı vekaletle kesim ve dağıtım.",
        iconKey: "sparkles",
      },
      {
        title: "Adak, Akika & Şükür",
        description: "Yıl boyu kesintisiz kesim ve ihtiyaç sahiplerine taze et teslimi.",
        iconKey: "heart-handshake",
      },
      {
        title: "İslami Usul & Hijyen",
        description: "Gözetimli kesim alanlarında vekalet okunarak gerçekleştirilen kesimler.",
        iconKey: "shield-heart",
      },
      {
        title: "Bilgilendirme Süreci",
        description: "Kesim sonrası telefon/iletişim üzerinden bağışçı bilgilendirmesi.",
        iconKey: "globe",
      },
    ],
    steps: [
      {
        step: "01",
        title: "Vekalet ve Bağış",
        description: "Resmi IBAN hesaplarımıza gönderim yapılır ve iletişim hattımızdan vekalet kaydı alınır.",
      },
      {
        step: "02",
        title: "Vekaletle Kesim",
        description: "Saha ekiplerimiz bağışçının adını okuyarak İslami usullerle kesimi gerçekleştirir.",
      },
      {
        step: "03",
        title: "Paylara Ayırma ve Dağıtım",
        description: "Kurban payları yetim ailelere, mültecilere ve muhtaç hanelere dağıtılır.",
      },
    ],
    gallery: [
      {
        url: "https://insanhakder.org/wp-content/uploads/2025/05/kurban1.png",
        alt: "Kurban çalışmaları sahadan kare – İnsan Hak-Der",
        caption: "Kurban eti dağıtım çalışması",
      },
      {
        url: "https://insanhakder.org/wp-content/uploads/2025/05/BIR-KURBAN-BIN-UMUT-scaled-1.png",
        alt: "Bir Kurban Bin Umut kampanya görseli – İnsan Hak-Der",
        caption: "Bir Kurban Bin Umut organizasyonu",
      },
      {
        url: null,
        alt: "Kurban kesim ve dağıtım ek görseli – İnsan Hak-Der",
        caption: "Güncel dönem fotoğrafları eklenecektir",
      },
    ],
    faqs: [
      {
        question: "Güncel kurban hisse bedelini nasıl öğrenebilirim?",
        answer:
          "Dönem ve bölgeye göre değişen hisse bedelleri için 0 312 231 45 45 numaralı telefonumuzdan bilgi alabilirsiniz.",
      },
      {
        question: "Adak veya akika kurbanı için yıl içinde bağış yapabilir miyim?",
        answer:
          "Evet. Resmi IBAN hesaplarımıza bağışınızı iletip 0 312 231 45 45 numaralı telefonumuzdan vekalet ve iletişim bilgilerinizi paylaşmanız yeterlidir.",
      },
    ],
    relatedSlugs: [
      "ramazan-calismalari",
      "keci-projesi",
      "yurtdisi-calismalar",
    ],
  },

  "ramazan-calismalari": {
    slug: "ramazan-calismalari",
    heroSubtitle:
      "Ramazan ayının bereketini iftar sofraları, gıda kumanyaları, bayramlık hediyeleri ve zekât/fitre emanetleriyle paylaşıyoruz.",
    overviewParagraphs: [
      "Ramazan ayı boyunca yurt içinde ve mazlum coğrafyalarda binlerce ailenin sofrasına misafir oluyoruz. İhtiyaç sahibi ailelere bir aylık temel gıda ihtiyacını karşılayacak kumanya kolileri ulaştırılır.",
      "Yetim çocuklarımızın bayrama sevinçle girmesi için bayramlık kıyafet hediyeleri ve toplu iftar programları düzenlenmektedir.",
    ],
    scopes: [
      {
        title: "Gıda Kumanya Kolileri",
        description: "Temel mutfak ihtiyaçlarından oluşan dengeli ve helal sertifikalı paketler.",
        iconKey: "moon",
      },
      {
        title: "İftar ve Sahur Sofraları",
        description: "Kriz bölgeleri, yetimhaneler ve ihtiyaç sahibi mahallelerde sıcak iftarlar.",
        iconKey: "heart-handshake",
      },
      {
        title: "Zekât, Fitre & Fidye",
        description: "Şer'i esaslara göre yalnızca hak sahiplerine ayrılan emanet fonu.",
        iconKey: "shield-heart",
      },
      {
        title: "Yetim Bayramlıkları",
        description: "Bayram öncesi çocuklara yeni kıyafet ve harçlık sevinci.",
        iconKey: "sparkles",
      },
    ],
    steps: [
      {
        step: "01",
        title: "Niyet ve Emanet Teslimi",
        description: "Resmi katılım bankası hesaplarımıza EFT/havale veya iletişim yoluyla bağış ulaştırılır.",
      },
      {
        step: "02",
        title: "Kumanya & İftar Hazırlığı",
        description: "Temiz ve helal standartlara uygun yerel tedarik sağlanır.",
      },
      {
        step: "03",
        title: "Ailelere Teslim",
        description: "Ramazan boyunca tespit edilen muhtaç ailelere elden teslim edilir.",
      },
    ],
    gallery: [
      {
        url: "https://insanhakder.org/wp-content/uploads/2025/05/ramazan1.png",
        alt: "Ramazan çalışmaları iftar ve kumanya dağıtımı – İnsan Hak-Der",
        caption: "Ramazan yardım dağıtımları",
      },
      {
        url: "https://insanhakder.org/wp-content/uploads/2025/05/yetim1.png",
        alt: "Ramazan ayında yetim çocuklara destek – İnsan Hak-Der",
        caption: "Yetim sofraları ve bayramlık sevinci",
      },
      {
        url: null,
        alt: "Ramazan saha kareleri – İnsan Hak-Der",
        caption: "Yeni Ramazan kareleri eklenecektir",
      },
    ],
    faqs: [
      {
        question: "Zekât ve fitre bağışları diğer fonlarla karışıyor mu?",
        answer:
          "Hayır. Zekât ve fitre emanetleri ayrı takip edilerek yalnızca doğrudan ihtiyaç sahiplerine ulaştırılır; niyet bildirimi için bizimle iletişime geçebilirsiniz.",
      },
    ],
    relatedSlugs: [
      "kurban-calismalari",
      "yetim-hamiligi",
      "yurtici-calismalar",
    ],
  },

  "su-kuyusu-calismalari": {
    slug: "su-kuyusu-calismalari",
    heroSubtitle:
      "Kurak bölgelerde yaşayan yüz binlerce insanın temiz içme suyuna kavuşması için kalıcı su kuyuları açıyoruz.",
    overviewParagraphs: [
      "Temiz içme suyuna erişememek; başta çocuklar ve kadınlar olmak üzere milyonlarca insan için hem hayati hastalık riski hem de her gün kilometrelerce yürüme zorunluluğu anlamına gelmektedir. İnsan Hak-Der, suya en çok ihtiyaç duyulan Afrika ve Asya bölgelerinde kalıcı su kuyuları açmaktadır.",
      "Kuyular bölgenin jeolojik yapısına göre derin sondaj, tulumbalı sistem veya şadırvanlı olarak inşa edilmekte; açılış sonrasında bağışçı adına tabela asılarak fotoğraf ve video bilgilendirmesi yapılmaktadır.",
    ],
    scopes: [
      {
        title: "Jeolojik Yer Tespiti",
        description: "Gerçekten suya erişimi olmayan köylerin ve okul/cami çevrelerinin belirlenmesi.",
        iconKey: "map-pin",
      },
      {
        title: "Sondaj & Kalıcı İnşa",
        description: "Bölge şartlarına uygun derinlikte uzun ömürlü kuyu ve musluk yapısı.",
        iconKey: "droplet",
      },
      {
        title: "İsim Tabelası & Açılış",
        description: "Hayırseverin veya merhum yakınının isminin yer aldığı kalıcı tabela.",
        iconKey: "shield-heart",
      },
      {
        title: "Fotoğraf / Video Teslimi",
        description: "Kuyu açılışının ardından bağışçıya görsel bilgilendirme paylaşımı.",
        iconKey: "eye",
      },
    ],
    steps: [
      {
        step: "01",
        title: "Niyet ve İsim Bildirimi",
        description: "Kişi adına tam su kuyusu açtırmak için resmi IBAN hesaplarımıza bağış yapılır; WhatsApp (0 553 553 59 99) veya telefonla tabelaya yazılacak isim iletilir.",
      },
      {
        step: "02",
        title: "Saha Tespiti ve Sondaj",
        description: "Bölge ekibimiz uygun noktada sondaj ve betonarme inşa çalışmalarını başlatır.",
      },
      {
        step: "03",
        title: "Açılış ve Tabela",
        description: "Temiz suyun akışıyla birlikte tabela yerleştirilir ve köy halkının kullanımına sunulur.",
      },
      {
        step: "04",
        title: "Görsel Raporlama",
        description: "Açılış görüntüleri ve konum bilgisi bağışçımıza iletilir.",
      },
    ],
    gallery: [
      {
        url: "https://insanhakder.org/wp-content/uploads/2025/05/sukuyusu1.png",
        alt: "Su kuyusu açılış çalışması – İnsan Hak-Der",
        caption: "Temiz su kuyusu açılışı",
      },
      {
        url: "https://insanhakder.org/wp-content/uploads/2025/05/IMG_6400-scaled-1.png",
        alt: "Afrika su kuyusu saha çalışması – İnsan Hak-Der",
        caption: "Bölge halkıyla su kuyusu sevinci",
      },
      {
        url: "https://insanhakder.org/wp-content/uploads/2025/05/IMG_6425-scaled-1.png",
        alt: "Tamamlanan su kuyusu karesi – İnsan Hak-Der",
        caption: "Kalıcı su kuyusu eseri",
      },
    ],
    faqs: [
      {
        question: "Bir su kuyusu ne kadar sürede açılıyor?",
        answer:
          "Ülke, mevsim şartları ve sondaj derinliğine göre değişiklik göstermekle birlikte ortalama birkaç hafta ila birkaç ay içinde tamamlanmaktadır. Güncel bölge bilgisi için 0 312 231 45 45 veya 0 553 553 59 99 numaralarımızdan bize ulaşabilirsiniz.",
      },
      {
        question: "Kişi adına tam su kuyusu nasıl açtırılır?",
        answer:
          "Su kuyularımızı hisseye bölmeden doğrudan belirlediğiniz kişi veya merhum yakınınız adına tam kuyu olarak açıyoruz. Kuyu bedeli ve bölge seçimi için WhatsApp (0 553 553 59 99) ya da sabit hattımız üzerinden görüşebilirsiniz.",
      },
    ],
    relatedSlugs: [
      "yetimhane-imari",
      "okul-ve-medrese-imari",
      "yol-ve-kopru-imari",
    ],
  },

  "yetim-hamiligi": {
    slug: "yetim-hamiligi",
    heroSubtitle:
      "Yetim değil, emanet anlayışıyla 25 yılı aşkın süredir Türkiye dâhil 35 ülkede yetim çocuklarımıza maddi ve manevi gönül hamiliği ulaştırıyoruz.",
    overviewParagraphs: [
      "\"Yetim değil, emanet\" anlayışıyla yürüttüğümüz Yetim Hamiliği çalışmalarında himaye eden, sahip çıkan gönül hamileriyle yetim yavrularımızı buluşturuyoruz. Savaşlar, ambargolar, afetler, yoksulluk ve kıtlık gibi nedenlerle korumasız kalan yetim ve öksüz çocuklarımızın sömürü ve suç şebekelerinin hedefi olmaması için 25 yılı aşkın süredir Türkiye dâhil 35 ülkede yüz binlerce yetime umut oluyoruz.",
      "Biz biliyoruz ki bir çocuğun yalnız kalması sadece karnının aç olması değil; bir sesin, bir ilginin ve bir umudun eksikliğidir. Bu nedenle çocuklarımızı yalnızca uzaktan desteklemiyor; düzenli aile ziyaretleri, hafta sonu etütleri ve sosyal faaliyetlerle yanlarında duruyor, mevsim şartlarına göre gıda, kıyafet, oyuncak ve şekerleme ikramlarıyla hayatlarına dokunuyoruz.",
      "İlkokuldan üniversite eğitiminin sonuna kadar kitap ve kırtasiye desteğiyle çocuklarımızı eğitime teşvik ediyoruz. Desteklerinizle büyüyüp kendi ayakları üzerinde duran gençlerimiz bugün yetim programlarımızda doğrudan görev almakta; evlilik çağına gelen yetim ve öksüzlerimize de evlilik süreçlerinde maddi ve manevi destek sağlanmaktadır.",
      "Hedefimiz, her bir emanetimizin hayal kurabildiği, eğitim alabildiği ve sevildiğini bildiği bir gelecek inşa etmektir. Her yıl 1 Ocak tarihinde düzenlediğimiz Yetim Günleri etkinlikleriyle hamilerimizi bir araya getirerek tanışma ve yıl boyu yürütülen çalışmalar hakkında bilgilendirme gerçekleştiriyoruz.",
    ],
    scopes: [
      {
        title: "Eğitim & Kırtasiye Desteği",
        description: "İlkokuldan üniversite sonuna kadar kitap, kırtasiye ve hafta sonu etüt desteği.",
        iconKey: "graduation-cap",
      },
      {
        title: "Düzenli Gıda & Beslenme",
        description: "Mevsim şartlarına uygun düzenli gıda kolisi ve temel yaşam desteği.",
        iconKey: "heart-handshake",
      },
      {
        title: "Giyim, Oyuncak & Bayramlık",
        description: "Mevsimlik giysi, oyuncak ve şekerleme ikramlarıyla tebessüm vesilesi.",
        iconKey: "sparkles",
      },
      {
        title: "Ziyaret, Etkinlik & Evlilik Desteği",
        description: "Düzenli aile ziyaretleri, sosyal faaliyetler ve evlilik çağı desteği.",
        iconKey: "shield-heart",
      },
    ],
    steps: [
      {
        step: "01",
        title: "İstikrarlı Gönül Hamiliği (En Az 1 Yıl)",
        description: "Hamilikte süreklilik esastır; destek en az bir yıl üzerinden başlatılır ve çocuklarımız kendi ayakları üzerinde duruncaya kadar devam ettirilmesi hedeflenir.",
      },
      {
        step: "02",
        title: "Kesintisiz Elden Teslim ve Yetim Karnesi",
        description: "Hamilerimizin yatırdığı meblağlardan hiçbir kesinti yapılmadan doğrudan yetimlere elden ulaştırılır. İlk hamilik bedelinin ardından yetime ait bilgiler karne şeklinde telefon veya e-posta yoluyla tarafınıza iletilir.",
      },
      {
        step: "03",
        title: "Ziyaret, Eğitim Takibi ve 1 Ocak Yetim Günleri",
        description: "Planlanan aralıklarla aile ziyaretleri, hafta sonu etütleri ve mevsimlik destekler sürdürülür; her yıl 1 Ocak'ta düzenlenen Yetim Günleri programında yıl boyu yapılan çalışmalar paylaşılır.",
      },
    ],
    gallery: [
      {
        url: "https://insanhakder.org/wp-content/uploads/2025/05/yetim1.png",
        alt: "Yetim hamiliği çalışması – İnsan Hak-Der",
        caption: "Yetim çocuklarımızla dayanışma",
      },
      {
        url: null,
        alt: "Yetim eğitim desteği – İnsan Hak-Der",
        caption: "Yeni saha fotoğrafları eklenecektir",
      },
      {
        url: null,
        alt: "Yetim programları – İnsan Hak-Der",
        caption: "Yeni saha fotoğrafları eklenecektir",
      },
    ],
    faqs: [
      {
        question: "Hamilik süresi ne kadardır ve istikrar neden önemlidir?",
        answer:
          "Yetim hamiliği en az 1 yıl üzerinden başlatılır. Amacımız çocuklarımız kendi ayakları üzerinde duruncaya kadar düzenli destek sağlamak ve onları hiçbir aşamada yalnız bırakmamaktır.",
      },
      {
        question: "Bağışlardan kesinti yapılır mı, zekât bağışımı yetim hamiliği için verebilir miyim?",
        answer:
          "Hayır, hamilerimizin yatırdığı meblağlardan hiçbir kesinti yapılmadan doğrudan yetimlerimize elimizle ulaştırılır. Zekât bağışlarında hassas davranan bağışçılarımız bu ayrıntıyı gönül rahatlığıyla göz önünde bulundurabilir.",
      },
      {
        question: "Hamisi olduğum yetim hakkında nasıl bilgi alırım?",
        answer:
          "İlk hamilik bedelinin yatırılmasının ardından hamisi olduğunuz yetime ait bilgiler bir karne şeklinde telefon veya e-posta yoluyla sizlere ulaştırılır. Ayrıca her yıl 1 Ocak'ta düzenlenen Yetim Günleri etkinliklerimizde hamilerimiz bir araya gelerek yıl boyu yapılan çalışmalar hakkında bilgilendirilir.",
      },
      {
        question: "Yetim çocuklarımıza eğitimden evliliğe kadar ne tür destekler sağlanıyor?",
        answer:
          "Düzenli aile ziyaretleri, hafta sonu etütleri, sosyal etkinlikler, mevsim şartlarına göre gıda ve kıyafet desteği, oyuncak/şekerleme ikramları, ilkokuldan üniversite sonuna kadar kitap ve kırtasiye yardımları ile evlilik çağına gelen yetim ve öksüzlerimize maddi-manevi evlilik desteği sunulmaktadır.",
      },
      {
        question: "Yetim hamiliği için tek seferlik destek verebilir veya çevreme nasıl duyurabilirim?",
        answer:
          "Düzenli aylık hami olabileceğiniz gibi tek seferlik bağışla da yetim fonumuza katkı sunabilirsiniz. Güncel aylık hamilik bedeli ve kayıt için 0 312 231 45 45 veya 0 553 553 59 99 numaralı hatlarımızdan bize ulaşabilir; çalışmalarımızı çevrenize tanıtarak daha fazla yetime sahip çıkmamıza vesile olabilirsiniz.",
      },
    ],
    relatedSlugs: [
      "yetimhane-imari",
      "egitim-yardimlari",
      "okul-ve-medrese-imari",
    ],
  },

  "multeci-yardimlari": {
    slug: "multeci-yardimlari",
    heroSubtitle:
      "Zorunlu göç nedeniyle yurtlarından ayrılmak zorunda kalan ailelerin barınma, gıda ve eğitim ihtiyaçlarında yanlarındayız.",
    overviewParagraphs: [
      "Çatışmalar ve krizler nedeniyle evlerini terk etmek zorunda kalan mülteci aileler, hem sınır bölgelerinde hem de sığındıkları şehirlerde ağır yaşam şartlarıyla mücadele etmektedir. Derneğimiz yurt içi ve sınır ötesi kamplarda acil ve düzenli sosyal destek sağlamaktadır.",
      "Gıda, kira/barınma desteği, kışlık yakacak ve çocukların eğitime devamlılığı için temel okul malzemeleri dağıtılmaktadır.",
    ],
    scopes: [
      {
        title: "Gıda & Temel İhtiyaç",
        description: "Mülteci haneler için düzenli erzak ve hijyen desteği.",
        iconKey: "globe",
      },
      {
        title: "Barınma & Kış Yardımları",
        description: "Çadır, soba, battaniye ve kışlık giysi yardımları.",
        iconKey: "home",
      },
      {
        title: "Çocuk & Anne Desteği",
        description: "Bebek bezi, mama ve savunmasız ailelere öncelikli destek.",
        iconKey: "shield-heart",
      },
      {
        title: "Eğitim & Uyum",
        description: "Göçmen çocukların eğitimden kopmaması için kırtasiye ve burs desteği.",
        iconKey: "book-open",
      },
    ],
    steps: [
      {
        step: "01",
        title: "Sosyal İnceleme",
        description: "İhtiyaç sahibi ailelerin hane ve çocuk sayısı saha ekibimizce tespit edilir.",
      },
      {
        step: "02",
        title: "Öncelikli Yardım Paketi",
        description: "MULTECI YARDIMI fonundan gıda, barınma veya kışlık destek hazırlanır.",
      },
      {
        step: "03",
        title: "Elden Teslim",
        description: "Onurlu dağıtım ilkesiyle ailelere doğrudan ulaştırılır.",
      },
    ],
    gallery: [
      {
        url: "https://insanhakder.org/wp-content/uploads/2025/05/acil1.png",
        alt: "Mülteci ailelere acil yardım dağıtımı – İnsan Hak-Der",
        caption: "Yerinden edilmiş ailelere destek",
      },
      {
        url: null,
        alt: "Mülteci yardımları saha çalışması – İnsan Hak-Der",
        caption: "Yeni fotoğraflar eklenecektir",
      },
    ],
    faqs: [
      {
        question: "Mülteci yardımları sadece yurt dışında mı yapılıyor?",
        answer:
          "Hayır. Hem yurt içindeki ihtiyaç sahibi misafir ailelere hem de sınır ötesi kamplara destek ulaştırılmaktadır.",
      },
    ],
    relatedSlugs: [
      "acil-yardim-calismalari",
      "yurtici-calismalar",
      "egitim-yardimlari",
    ],
  },

  "egitim-yardimlari": {
    slug: "egitim-yardimlari",
    heroSubtitle:
      "Öğrencilerin eğitim hayatından kopmaması için burs, kırtasiye, kitap ve okul donanımı desteği sağlıyoruz.",
    overviewParagraphs: [
      "Eğitim, yoksulluk döngüsünü kırmanın ve toplumları kalıcı olarak ayağa kaldırmanın en güçlü yoludur. Derneğimiz ilk ve ortaöğretimden yükseköğretime kadar maddi imkânları kısıtlı öğrencilerin eğitim yolculuğuna destek olmaktadır.",
      "Her eğitim dönemi başında okul çantası ve kırtasiye setleri hazırlanmakta, ayrıca yurt içi ve yurt dışındaki eğitim kurumlarına materyal desteği sağlanmaktadır.",
    ],
    scopes: [
      {
        title: "Öğrenci Bursu",
        description: "İhtiyaç sahibi öğrencilere eğitim yılı boyunca düzenli burs desteği.",
        iconKey: "graduation-cap",
      },
      {
        title: "Çanta & Kırtasiye Seti",
        description: "Okul çağındaki çocuklar için eksiksiz kırtasiye ve ders malzemesi.",
        iconKey: "book-open",
      },
      {
        title: "Okul Donanım Desteği",
        description: "Sıra, tahta, kitaplık ve eğitim aracı temini.",
        iconKey: "home",
      },
      {
        title: "Dil & Manevi Eğitim",
        description: "Kültürel ve değerler eğitimi programlarına katkı.",
        iconKey: "book-marked",
      },
    ],
    steps: [
      {
        step: "01",
        title: "Öğrenci & Okul Tespiti",
        description: "Gerçek ihtiyaç sahibi öğrenciler ve materyal eksiği olan okullar belirlenir.",
      },
      {
        step: "02",
        title: "Destek Paketi Hazırlığı",
        description: "EGITIM YARDIMI fonuyla burs veya kırtasiye setleri oluşturulur.",
      },
      {
        step: "03",
        title: "Teslim ve Takip",
        description: "Öğrencilere ulaştırılır ve eğitim süreçleri desteklenir.",
      },
    ],
    gallery: [
      {
        url: null,
        alt: "Eğitim yardımları saha karesi – İnsan Hak-Der",
        caption: "Eğitim yardımları fotoğrafları eklenecektir",
      },
      {
        url: "https://insanhakder.org/wp-content/uploads/2025/05/yetim1.png",
        alt: "Öğrenci ve yetim eğitim desteği – İnsan Hak-Der",
        caption: "Çocuklarımızın eğitimine destek",
      },
    ],
    faqs: [
      {
        question: "Öğrenci bursu için zekât verilebilir mi?",
        answer:
          "İhtiyaç sahibi öğrencilere eğitim ve yaşam desteği olarak şartlarına uygun biçimde yönlendirme yapılabilmektedir; niyetinizi paylaşmak için bizimle iletişime geçebilirsiniz.",
      },
    ],
    relatedSlugs: [
      "okul-ve-medrese-imari",
      "yetim-hamiligi",
      "kuran-i-kerim-dagitimi",
    ],
  },

  "saglik-calismalari": {
    slug: "saglik-calismalari",
    heroSubtitle:
      "Sağlık hizmetlerine erişemeyen kriz ve yoksulluk bölgelerine ilaç, tıbbi ekipman, muayene ve tedavi desteği ulaştırıyoruz.",
    overviewParagraphs: [
      "Çatışma ve yoksulluk bölgelerinde hastaların en temel tedavi ve ilaçlara dahi ulaşamaması ciddi can kayıplarına yol açmaktadır. Derneğimiz hem acil tıbbi malzeme sevkiyatı hem de koruyucu sağlık taramaları yürütmektedir.",
      "Katarakt ameliyatları, anne-çocuk sağlığı, engelli destek araçları ve hastane ekipmanı temini bu alandaki başlıca çalışmalarımızdır.",
    ],
    scopes: [
      {
        title: "İlaç & Tıbbi Sarf Malzemesi",
        description: "Kriz bölgelerindeki klinik ve hastanelere acil tıbbi destek.",
        iconKey: "stethoscope",
      },
      {
        title: "Sağlık Taramaları",
        description: "Kırsal bölgelerde gönüllü sağlık ekipleriyle temel muayeneler.",
        iconKey: "shield-heart",
      },
      {
        title: "Engelli & Hasta Destekleri",
        description: "Tekerlekli sandalye, protez ve tedavi masraflarına katkı.",
        iconKey: "heart-handshake",
      },
      {
        title: "Göz Sağlığı (Katarakt)",
        description: "Katarakt ameliyatlarıyla görme yetisini geri kazandıran müdahaleler.",
        iconKey: "eye",
      },
    ],
    steps: [
      {
        step: "01",
        title: "Tıbbi İhtiyaç Analizi",
        description: "Bölge klinikleri ve yerel sağlık partnerlerinden güncel ihtiyaç listesi alınır.",
      },
      {
        step: "02",
        title: "Güvenilir Tedarik",
        description: "Ulaştırılan sağlık destekleriyle ilaç ve medikal ekipman temin edilir.",
      },
      {
        step: "03",
        title: "Klinik Teslimatı",
        description: "Doğrudan sahadaki sağlık merkezlerine veya hastalara ulaştırılır.",
      },
    ],
    gallery: [
      {
        url: null,
        alt: "Sağlık çalışmaları saha fotoğrafları – İnsan Hak-Der",
        caption: "Sağlık çalışmaları görselleri eklenecektir",
      },
    ],
    faqs: [
      {
        question: "Sağlık çalışmalarına nasıl bağış yapabilirim?",
        answer:
          "Resmi katılım bankası IBAN hesaplarımıza EFT/havale yoluyla veya merkezimizle iletişime geçerek destek olabilirsiniz.",
      },
    ],
    relatedSlugs: [
      "katarakt-ameliyatlari",
      "filistin-ve-gazze-yardimlari",
      "acil-yardim-calismalari",
    ],
  },

  "yurtici-calismalar": {
    slug: "yurtici-calismalar",
    heroSubtitle:
      "Ankara merkezimiz ve gönüllü ağımızla Türkiye genelindeki ihtiyaç sahibi ailelere gıda, eğitim ve sosyal destek ulaştırıyoruz.",
    overviewParagraphs: [
      "Derneğimiz yurt dışındaki mazlum coğrafyaların yanında ülkemizdeki dar gelirli aileleri, yetimleri, yaşlıları ve öğrencileri de ihmal etmemektedir. Ankara başta olmak üzere çeşitli illerimizde düzenli sosyal yardım faaliyetleri yürütülmektedir.",
      "Gıda kolisi, giyim, eğitim bursu, yakacak ve acil afet destekleri sosyal inceleme esas alınarak teslim edilir.",
    ],
    scopes: [
      {
        title: "Aile Gıda & Erzak Desteği",
        description: "Tespit edilen hanelere düzenli gıda kolisi ulaştırılması.",
        iconKey: "map-pin",
      },
      {
        title: "Yurt İçi Yetim & Öğrenci",
        description: "Ülkemizdeki yetim çocuklar ve öğrencilere eğitim/yaşam desteği.",
        iconKey: "graduation-cap",
      },
      {
        title: "Afet & Kış Dayanışması",
        description: "Deprem ve sel gibi durumlarda yerel hızlı destek organizasyonu.",
        iconKey: "siren",
      },
      {
        title: "Kültürel & Sosyal Buluşmalar",
        description: "Gönüllü ağımızı güçlendiren dayanışma programları.",
        iconKey: "palette",
      },
    ],
    steps: [
      {
        step: "01",
        title: "Başvuru ve Yerinde Tespit",
        description: "İhtiyaç sahibi hanelerin durumu gönüllü ekiplerce yerinde incelenir.",
      },
      {
        step: "02",
        title: "Helal & Kaliteli Tedarik",
        description: "YURTICI CALISMALAR fonundan ihtiyaçlar özenle hazırlanır.",
      },
      {
        step: "03",
        title: "Mahremiyetle Teslim",
        description: "İnsan onurunu koruyarak ailelere ulaştırılır.",
      },
    ],
    gallery: [
      {
        url: "https://insanhakder.org/wp-content/uploads/2025/05/bizkimiz.png",
        alt: "Yurtiçi yardım çalışmaları – İnsan Hak-Der",
        caption: "Ankara merkezli yurt içi çalışmalarımız",
      },
    ],
    faqs: [
      {
        question: "Yurt içi çalışmalara gönüllü olarak nasıl katılabilirim?",
        answer:
          "İletişim sayfamızdan veya 0 312 231 45 45 / 0 553 553 59 99 telefon numaralarımızdan Ankara merkezimizle irtibat kurabilirsiniz.",
      },
    ],
    relatedSlugs: [
      "yurtdisi-calismalar",
      "ramazan-calismalari",
      "egitim-yardimlari",
    ],
  },

  "yurtdisi-calismalar": {
    slug: "yurtdisi-calismalar",
    heroSubtitle:
      "Afrika, Orta Doğu, Asya ve Balkanlar başta olmak üzere ihtiyaç sahibi coğrafyalarda uluslararası yardım ve kalıcı eser projeleri yürütüyoruz.",
    overviewParagraphs: [
      "1993 yılında Bosna Hersek dayanışmasıyla başlayan uluslararası sorumluluğumuz; bugün Filistin, Afrika, Asya ve kriz bölgelerine uzanan kapsamlı projelerle devam etmektedir.",
      "Acil yardımların yanı sıra su kuyuları, yetimhaneler, okullar, katarakt ameliyatları, keçi projeleri ve yol-köprü imarı gibi bölgeyi kalkındıran kalıcı eserler hayata geçirilmektedir.",
    ],
    scopes: [
      {
        title: "Kalıcı Kalkınma Eserleri",
        description: "Su kuyusu, okul, medrese, yetimhane ve yol-köprü inşaları.",
        iconKey: "home",
      },
      {
        title: "Kriz Bölgesi Yardımları",
        description: "Savaş ve kuraklık bölgelerine düzenli gıda ve sağlık desteği.",
        iconKey: "plane",
      },
      {
        title: "Sürdürülebilir Geçim (Keçi)",
        description: "Ailelere kendi geçimlerini sağlayacak üretim destekleri.",
        iconKey: "sprout",
      },
      {
        title: "İnsani Diplomasi Temasları",
        description: "Uluslararası kurum ve elçiliklerle yardım koordinasyonu.",
        iconKey: "scale",
      },
    ],
    steps: [
      {
        step: "01",
        title: "Partner Kurum & Bölge Seçimi",
        description: "Güvenilir yerel STK ve temsilcilerle proje planı onaylanır.",
      },
      {
        step: "02",
        title: "Emanetlerin Aktarımı",
        description: "YURTDISI CALISMALAR koduyla biriken destekler proje takvimine göre aktarılır.",
      },
      {
        step: "03",
        title: "Denetim ve Raporlama",
        description: "Tamamlanan çalışmalar fotoğraflanarak şeffaf biçimde duyurulur.",
      },
    ],
    gallery: [
      {
        url: "https://insanhakder.org/wp-content/uploads/2025/05/endonozya1-1000x500.png",
        alt: "Yurtdışı çalışmalar ve uluslararası temaslar – İnsan Hak-Der",
        caption: "Uluslararası iş birliği ve koordinasyon",
      },
      {
        url: "https://insanhakder.org/wp-content/uploads/2025/05/IMG_6400-scaled-1.png",
        alt: "Afrika yurt dışı su kuyusu çalışması – İnsan Hak-Der",
        caption: "Afrika saha çalışmaları",
      },
    ],
    faqs: [
      {
        question: "Yurt dışından döviz (USD/EUR) ile nasıl bağış yapabilirim?",
        answer:
          "Vakıf Katılım ve Albaraka Türk USD/EUR IBAN hesaplarımızı ya da Kuveyt Türk SWIFT kodunu (KTEFTRISXXX) kullanabilirsiniz.",
      },
    ],
    relatedSlugs: [
      "filistin-ve-gazze-yardimlari",
      "su-kuyusu-calismalari",
      "insani-diplomasi",
    ],
  },

  "yetimhane-imari": {
    slug: "yetimhane-imari",
    heroSubtitle:
      "Kimsesiz ve yetim çocuklarımızın güvenli bir çatı altında barınma, beslenme ve eğitim görmesi için kalıcı yetimhaneler inşa ediyoruz.",
    overviewParagraphs: [
      "Savaş, göç ve yoksulluğun vurduğu bölgelerde yetim kalan çocuklar için güvenli bir yaşam alanı oluşturmak hayati önem taşır. Yetimhane İmarı çalışmalarımız, yalnızca yatakhane değil; yemekhane, derslik ve oyun alanlarıyla çocukların bütüncül gelişimini koruyan sıcak yuvalar kurmayı hedefler.",
      "İnşa edilen yetimhaneler, uzun vadeli yetim hamiliği programlarımızla desteklenerek çocukların geleceğe güvenle hazırlanmasını sağlar.",
    ],
    scopes: [
      {
        title: "Güvenli Barınma Alanları",
        description: "İklim şartlarına dayanıklı, sağlıklı yatakhane ve ortak yaşam alanları.",
        iconKey: "home",
      },
      {
        title: "Eğitim & Etüt Odaları",
        description: "Çocukların okul derslerine ve manevi eğitimlerine uygun derslikler.",
        iconKey: "graduation-cap",
      },
      {
        title: "Yemekhane & Temiz Su",
        description: "Düzenli beslenme ve hijyen altyapısına sahip mutfak ve su sistemi.",
        iconKey: "droplet",
      },
      {
        title: "Sürekli Bakım Entegrasyonu",
        description: "Yetim hamiliği fonuyla işletme ve bakım sürekliliği.",
        iconKey: "shield-heart",
      },
    ],
    steps: [
      {
        step: "01",
        title: "Arsa ve İhtiyaç Etüdü",
        description: "Yetim yoğunluğu yüksek bölgelerde yasal arsa ve proje planlaması yapılır.",
      },
      {
        step: "02",
        title: "Temel ve Yapı İnşası",
        description: "Toplanan desteklerle inşaat aşamalı olarak ilerler.",
      },
      {
        step: "03",
        title: "Donanım ve Açılış",
        description: "Mobilya, yatak ve eğitim donanımı tamamlanarak çocuklarımızın kullanımına açılır.",
      },
    ],
    gallery: [
      {
        url: null,
        alt: "Yetimhane imarı proje görseli – İnsan Hak-Der",
        caption: "Yetimhane inşaat ve açılış fotoğrafları eklenecektir",
      },
      {
        url: "https://insanhakder.org/wp-content/uploads/2025/05/yetim1.png",
        alt: "Yetim çocuklarımız için eğitim ve yuva desteği – İnsan Hak-Der",
        caption: "Yetim çocuklarımıza sıcak yuva hedefi",
      },
    ],
    faqs: [
      {
        question: "Yetimhane imarı için dilediğim miktarda katkı sunabilir miyim?",
        answer:
          "Evet. Tuğla veya hisse katkısı olarak dilediğiniz tutarda bağış yapabilirsiniz.",
      },
    ],
    relatedSlugs: [
      "yetim-hamiligi",
      "okul-ve-medrese-imari",
      "su-kuyusu-calismalari",
    ],
  },

  "keci-projesi": {
    slug: "keci-projesi",
    heroSubtitle:
      "İhtiyaç sahibi ailelere süt keçisi hediye ederek hem çocukların beslenmesine hem de hanelerin kalıcı geçimine destek oluyoruz.",
    overviewParagraphs: [
      "Sürdürülebilir insani yardımın en etkili yollarından biri, muhtaç ailelere tek seferlik tüketim yardımı yanında kendi geçimlerini sağlayabilecekleri üretim araçları sunmaktır. Keçi Projesi özellikle kırsal Afrika ve Asya köylerinde aile ekonomisine doğrudan nefes aldırmaktadır.",
      "Süt keçisi verilen aileler, çocuklarının günlük süt ve besin ihtiyacını karşılarken doğan yavrularla sürülerini büyüterek ekonomik bağımsızlığa adım atmaktadır.",
    ],
    scopes: [
      {
        title: "Sağlıklı Süt Keçisi Temini",
        description: "Yerel iklime dayanıklı ve veteriner kontrollü süt keçilerinin seçimi.",
        iconKey: "sprout",
      },
      {
        title: "Aile Beslenmesine Katkı",
        description: "Özellikle yetim ve çocuklu haneler için düzenli taze süt kaynağı.",
        iconKey: "heart-handshake",
      },
      {
        title: "Sürdürülebilir Gelir Modeli",
        description: "Süt ürünleri ve çoğalan sürü ile kalıcı hane geliri oluşumu.",
        iconKey: "sparkles",
      },
      {
        title: "Saha Takibi",
        description: "Teslim edilen ailelerin yıl içi durumu ve verimlilik takibi.",
        iconKey: "shield-heart",
      },
    ],
    steps: [
      {
        step: "01",
        title: "Öncelikli Aile Seçimi",
        description: "Kırsal bölgelerde dul, yetim ve geçim sıkıntısı yaşayan haneler belirlenir.",
      },
      {
        step: "02",
        title: "Temin ve Bakım Bilgilendirmesi",
        description: "Ulaştırılan desteklerle keçiler temin edilip bakım bilgisi verilir.",
      },
      {
        step: "03",
        title: "Teslim ve Kayıt",
        description: "Ailelere teslimat yapılır ve görsel kayıtlar bağışçılarla paylaşılır.",
      },
    ],
    gallery: [
      {
        url: null,
        alt: "Keçi projesi saha görseli – İnsan Hak-Der",
        caption: "Keçi projesi teslim fotoğrafları eklenecektir",
      },
    ],
    faqs: [
      {
        question: "Bir veya birden fazla keçi bağışı için nasıl bilgi alabilirim?",
        answer:
          "Resmi IBAN hesaplarımıza destek gönderebilir, güncel maliyet ve bilgilendirme için 0 312 231 45 45 numaralı telefonumuzdan bize ulaşabilirsiniz.",
      },
    ],
    relatedSlugs: [
      "kurban-calismalari",
      "yurtdisi-calismalar",
      "yetim-hamiligi",
    ],
  },

  "kulturel-faaliyetler": {
    slug: "kulturel-faaliyetler",
    heroSubtitle:
      "İnsan hakları bilincini, yardımlaşma ahlakını ve kardeşlik kültürünü yaşatan seminer, buluşma ve yayın faaliyetleri düzenliyoruz.",
    overviewParagraphs: [
      "İnsani yardım yalnızca maddi ihtiyaçları gidermek değil, aynı zamanda adalet, merhamet ve insan hakları bilincini toplumda diri tutmaktır. Kültürel Faaliyetler başlığı altında konferanslar, paneller, gençlik buluşmaları ve farkındalık programları düzenliyoruz.",
      "Özellikle Filistin bilinci, yetim dayanışması ve sivil toplum tecrübesinin yeni nesillere aktarılması hedeflenmektedir.",
    ],
    scopes: [
      {
        title: "Panel & Seminerler",
        description: "İnsan hakları, insani krizler ve toplumsal sorumluluk buluşmaları.",
        iconKey: "palette",
      },
      {
        title: "Gençlik & Gönüllü Atölyeleri",
        description: "Gençlerin saha bilinci ve gönüllülük kültürü kazanmasına yönelik programlar.",
        iconKey: "graduation-cap",
      },
      {
        title: "Dayanışma Programları",
        description: "Dünya Yetimler Günü, Kudüs farkındalık etkinlikleri ve sergiler.",
        iconKey: "heart-handshake",
      },
      {
        title: "Yayın & Bilgilendirme",
        description: "Rapor, bülten ve medya içerikleriyle kamuoyunu bilinçlendirme.",
        iconKey: "book-open",
      },
    ],
    steps: [
      {
        step: "01",
        title: "Program Planlama",
        description: "Güncel insani gündeme göre konu, konuk ve etkinlik takvimi belirlenir.",
      },
      {
        step: "02",
        title: "Duyuru ve Katılım",
        description: "Web sitemiz ve sosyal medya kanallarımızdan gönüllüler davet edilir.",
      },
      {
        step: "03",
        title: "Arşiv ve Paylaşım",
        description: "Program özetleri Blog ve Galeri bölümlerimizde yayınlanır.",
      },
    ],
    gallery: [
      {
        url: "https://insanhakder.org/wp-content/uploads/2025/05/basin2-1000x500.png",
        alt: "Kültürel faaliyetler ve medya buluşması – İnsan Hak-Der",
        caption: "Farkındalık ve basın buluşmaları",
      },
    ],
    faqs: [
      {
        question: "Kültürel etkinlik ve seminerlere nasıl katılabilirim?",
        answer:
          "Blog ve sosyal medya duyurularımızı takip edebilir, iletişim sayfamızdan gönüllü kaydı bırakabilirsiniz.",
      },
    ],
    relatedSlugs: [
      "insani-diplomasi",
      "kuran-i-kerim-dagitimi",
      "egitim-yardimlari",
    ],
  },

  "kuran-i-kerim-dagitimi": {
    slug: "kuran-i-kerim-dagitimi",
    heroSubtitle:
      "Medrese, okul ve ihtiyaç sahibi bölgelerdeki talebelere ve ailelere Kur'an-ı Kerim ulaştırıyoruz.",
    overviewParagraphs: [
      "Afrika ve Asya'daki pek çok bölgede öğrenciler ve cami cemaatleri basılı Mushaf bulmakta dahi zorluk yaşamakta, kimi zaman tahta levhalar üzerinde ezber yapmaktadır. Derneğimiz temiz baskılı, dayanıklı Kur'an-ı Kerim nüshalarını talebelere ve hanelere hediye etmektedir.",
      "Kur'an-ı Kerim dağıtımları özellikle okul, medrese ve cami külliyesi projelerimizle koordineli biçimde yürütülmektedir.",
    ],
    scopes: [
      {
        title: "Medrese & Hafızlık Desteği",
        description: "Mushaf eksiği bulunan talebe ve kurslara toplu teslimat.",
        iconKey: "book-marked",
      },
      {
        title: "Cami & Külliye Nüshaları",
        description: "İbadethanelere cemaat kullanımına uygun büyük boy Mushaflar.",
        iconKey: "home",
      },
      {
        title: "Kaliteli ve Okunaklı Baskı",
        description: "Uzun süre dayanıklı, hatası kontrol edilmiş onaylı baskılar.",
        iconKey: "shield-heart",
      },
      {
        title: "Eğitimle Bütünleşik Teslim",
        description: "Okul ve medrese imarı çalışmalarıyla eş zamanlı dağıtım.",
        iconKey: "graduation-cap",
      },
    ],
    steps: [
      {
        step: "01",
        title: "İhtiyaçlı Kurumların Tespiti",
        description: "Mushaf ihtiyacı olan medrese, köy camisi ve eğitim merkezleri belirlenir.",
      },
      {
        step: "02",
        title: "Baskı ve Sevkiyat",
        description: "Biriken bağışlarla onaylı baskılar temin edilir.",
      },
      {
        step: "03",
        title: "Talebelere Teslim",
        description: "Saha ekiplerimizce öğrencilere elden hediye edilir.",
      },
    ],
    gallery: [
      {
        url: null,
        alt: "Kur'an-ı Kerim dağıtımı saha karesi – İnsan Hak-Der",
        caption: "Kur'an-ı Kerim dağıtım fotoğrafları eklenecektir",
      },
    ],
    faqs: [
      {
        question: "Vefat eden yakınım adına Kur'an-ı Kerim bağışı yapabilir miyim?",
        answer:
          "Evet. Resmi IBAN hesaplarımıza destek iletip iletişim hattımızdan niyetinizi paylaşabilirsiniz.",
      },
    ],
    relatedSlugs: [
      "okul-ve-medrese-imari",
      "egitim-yardimlari",
      "kulturel-faaliyetler",
    ],
  },

  "okul-ve-medrese-imari": {
    slug: "okul-ve-medrese-imari",
    heroSubtitle:
      "Eğitim altyapısı olmayan bölgelerde çocukların güvenle okuyabileceği kalıcı okul, medrese ve külliyeler inşa ediyoruz.",
    overviewParagraphs: [
      "Açık havada veya derme çatma barakalarda eğitim görmeye çalışan çocuklar için kalıcı okul ve medrese binaları inşa etmek, bir neslin geleceğini değiştirmek demektir. Aksa Cami Külliyesi ve benzeri kalıcı eserlerimizle hem ibadet hem de eğitim ihtiyacını bir arada çözüyoruz.",
      "Projelerimiz yerel yapı şartlarına uygun, sağlam ve uzun yıllar hizmet verecek biçimde planlanmaktadır.",
    ],
    scopes: [
      {
        title: "Derslik & Okul İnşası",
        description: "Sağlam, aydınlık ve iklime uygun kalıcı eğitim sınıfları.",
        iconKey: "graduation-cap",
      },
      {
        title: "Medrese & Külliye Yapıları",
        description: "Cami, derslik ve abdesthane birimlerini içeren bütüncül eserler.",
        iconKey: "home",
      },
      {
        title: "Sıra ve Eğitim Donanımı",
        description: "Binaların sıra, masa, tahta ve kitaplıkla eğitime hazır hale getirilmesi.",
        iconKey: "book-open",
      },
      {
        title: "Temiz Su Entegrasyonu",
        description: "Okul ve medrese bahçelerinde su kuyusu veya şadırvan kurulumu.",
        iconKey: "droplet",
      },
    ],
    steps: [
      {
        step: "01",
        title: "Projelendirme ve İzin",
        description: "Bölgedeki öğrenci ihtiyacı incelenir, mimari proje ve yerel izinler hazırlanır.",
      },
      {
        step: "02",
        title: "İnşaat Süreci",
        description: "Toplanan desteklerle aşamalı inşaat ve saha kontrolü yürütülür.",
      },
      {
        step: "03",
        title: "Açılış ve Eğitim",
        description: "Yapı tamamlanarak bölge çocuklarının eğitimine açılır.",
      },
    ],
    gallery: [
      {
        url: "https://insanhakder.org/wp-content/uploads/2025/05/cami.png",
        alt: "Aksa Cami Külliyesi ve medrese imarı – İnsan Hak-Der",
        caption: "Aksa Cami Külliyesi kalıcı eseri",
      },
      {
        url: null,
        alt: "Okul ve medrese inşası – İnsan Hak-Der",
        caption: "Yeni okul ve medrese kareleri eklenecektir",
      },
    ],
    faqs: [
      {
        question: "Okul ve medrese imarı projelerine tuğla/hisse bağışı yapılabilir mi?",
        answer:
          "Evet. Resmi IBAN hesaplarımız veya merkezimiz aracılığıyla bütçeniz ölçüsünde katkı sağlayabilirsiniz.",
      },
    ],
    relatedSlugs: [
      "yetimhane-imari",
      "kuran-i-kerim-dagitimi",
      "egitim-yardimlari",
    ],
  },

  "katarakt-ameliyatlari": {
    slug: "katarakt-ameliyatlari",
    heroSubtitle:
      "Maddi imkânsızlıklar nedeniyle görme yetisini kaybeden hastaların katarakt ameliyatlarını üstlenerek yeniden ışığa kavuşmalarını sağlıyoruz.",
    overviewParagraphs: [
      "Katarakt, modern tıpta kısa sürede ve güvenle tedavi edilebilen bir rahatsızlık olmasına karşın, Afrika ve Asya'nın yoksul bölgelerinde milyonlarca insan ekonomik imkânsızlık yüzünden ömür boyu karanlıkta yaşamaktadır.",
      "İnsan Hak-Der olarak yürüttüğümüz katarakt ameliyatı organizasyonlarıyla bir kişinin yalnızca gözünü değil, çalışma gücünü ve ailesinin umudunu yeniden kazanmasına vesile oluyoruz.",
    ],
    scopes: [
      {
        title: "Göz Taraması & Ön Muayene",
        description: "Ameliyata uygun hastaların uzman hekimlerce belirlenmesi.",
        iconKey: "stethoscope",
      },
      {
        title: "Ameliyat & Mercek Temini",
        description: "Steril hastane şartlarında katarakt cerrahisi ve göz içi lens.",
        iconKey: "eye",
      },
      {
        title: "Ameliyat Sonrası İlaç",
        description: "Göz damlaları, koruyucu gözlük ve kontrol muayenesi.",
        iconKey: "shield-heart",
      },
      {
        title: "Bağışçı Bilgilendirmesi",
        description: "Ameliyatı üstlenilen çalışmalar hakkında bilgilendirme paylaşımı.",
        iconKey: "heart-handshake",
      },
    ],
    steps: [
      {
        step: "01",
        title: "Hasta Tespiti",
        description: "Sağlık partnerlerimiz kırsal bölgelerde görme engelli hastaları tarar.",
      },
      {
        step: "02",
        title: "Cerrahi Müdahale",
        description: "Resmi IBAN hesaplarımızla ulaştırılan desteklerle ameliyatlar gerçekleştirilir.",
      },
      {
        step: "03",
        title: "Bandaj Açılışı ve Kontrol",
        description: "Ertesi gün yapılan kontrolle hastalar yeniden görmeye başlar.",
      },
    ],
    gallery: [
      {
        url: null,
        alt: "Katarakt ameliyatları saha çalışması – İnsan Hak-Der",
        caption: "Katarakt ameliyatı görselleri eklenecektir",
      },
    ],
    faqs: [
      {
        question: "Bir kişinin katarakt ameliyatı bedeli nedir?",
        answer:
          "Bölge ve hastane koşullarına göre değişen güncel ameliyat bedeli için 0 312 231 45 45 veya 0 553 553 59 99 numaralı telefonlarımızdan bilgi alabilirsiniz.",
      },
    ],
    relatedSlugs: [
      "saglik-calismalari",
      "yurtdisi-calismalar",
      "acil-yardim-calismalari",
    ],
  },

  "insani-diplomasi": {
    slug: "insani-diplomasi",
    heroSubtitle:
      "Kriz bölgelerinde sivillerin korunması, insani yardım koridorlarının açılması ve hak ihlallerine karşı sivil diplomasi yürütüyoruz.",
    overviewParagraphs: [
      "İnsani krizler yalnızca sahadaki dağıtımla değil, karar alıcılar, büyükelçilikler ve uluslararası sivil toplum ağları nezdinde yürütülen hak temelli diplomasiyle çözülebilir. Derneğimiz kuruluş amacına uygun olarak insani diplomasi alanında aktif temaslar gerçekleştirmektedir.",
      "Yabancı misyon temsilcilikleriyle yapılan görüşmeler, ortak STK bildirileri ve kriz bölgelerine yönelik yardım koridoru girişimleri bu çalışmaların temelini oluşturur.",
    ],
    scopes: [
      {
        title: "Diplomatik & Kurumsal Temaslar",
        description: "Büyükelçilikler ve uluslararası kuruluşlarla insani koordinasyon görüşmeleri.",
        iconKey: "scale",
      },
      {
        title: "Yardım Koridoru Girişimleri",
        description: "Kuşatma altındaki bölgelere insani yardımların ulaşması için arabuluculuk.",
        iconKey: "globe",
      },
      {
        title: "Ortak STK Platformları",
        description: "Hak ihlallerine karşı ortak basın açıklamaları ve sivil toplum dayanışması.",
        iconKey: "heart-handshake",
      },
      {
        title: "Hukuki & Kamuoyu Savunuculuğu",
        description: "Mazlumların sesini medya ve uluslararası platformlara taşıma.",
        iconKey: "book-open",
      },
    ],
    steps: [
      {
        step: "01",
        title: "Belgeleme ve Raporlama",
        description: "Sahadan gelen hak ihlali ve insani ihtiyaç verileri derlenir.",
      },
      {
        step: "02",
        title: "Diplomatik Görüşmeler",
        description: "Elçilikler, bakanlıklar ve uluslararası STK'larla çözüm temasları kurulur.",
      },
      {
        step: "03",
        title: "Kamuoyu Çağrısı",
        description: "Basın açıklamaları ve toplantılarla somut adım çağrısı yapılır.",
      },
    ],
    gallery: [
      {
        url: "https://insanhakder.org/wp-content/uploads/2025/05/endonozya1-1000x500.png",
        alt: "Endonezya Büyükelçiliği ile insani diplomasi ziyareti – İnsan Hak-Der",
        caption: "Endonezya Büyükelçisi ile insani diplomasi buluşması",
      },
      {
        url: "https://insanhakder.org/wp-content/uploads/2025/05/basin2-1000x500.png",
        alt: "STK ortak basın açıklaması – İnsan Hak-Der",
        caption: "STK'lardan ortak insani çağrı",
      },
    ],
    faqs: [
      {
        question: "İnsani diplomasi çalışmalarınızı nereden takip edebilirim?",
        answer:
          "Blog ve Haberler sayfamızdan büyükelçilik ziyaretlerimizi ve ortak STK bildirilerimizi takip edebilirsiniz.",
      },
    ],
    relatedSlugs: [
      "filistin-ve-gazze-yardimlari",
      "kulturel-faaliyetler",
      "yurtdisi-calismalar",
    ],
  },

  "yol-ve-kopru-imari": {
    slug: "yol-ve-kopru-imari",
    heroSubtitle:
      "Yağış ve coğrafi engeller nedeniyle dünyayla bağlantısı kesilen köylere yol ve köprü imarıyla ulaşım ve yaşam imkânı kazandırıyoruz.",
    overviewParagraphs: [
      "Kırsal bölgelerde mevsimsel seller veya dere yatakları nedeniyle geçişin imkânsız hale gelmesi; çocukların okula, hastaların sağlık merkezlerine ve köylülerin pazara ulaşmasını engellemektedir. Yol ve Köprü İmarı çalışmalarımız bu hayati engelleri kalıcı şekilde ortadan kaldırır.",
      "Sağlam yaya ve araç geçiş köprüleri ile stabilize köy yolları inşa edilerek bölgenin sosyal ve ekonomik hayatı canlandırılır.",
    ],
    scopes: [
      {
        title: "Dere & Geçiş Köprüleri",
        description: "Sel dönemlerinde dahi güvenli geçiş sağlayan dayanıklı köprü inşaları.",
        iconKey: "route",
      },
      {
        title: "Köy Bağlantı Yolları",
        description: "Okul, sağlık ocağı ve yerleşimler arası ulaşımı açan yol düzenlemeleri.",
        iconKey: "map-pin",
      },
      {
        title: "Eğitime ve Sağlığa Erişim",
        description: "Çocukların okul yolundaki tehlikelerini ortadan kaldıran güvenli geçitler.",
        iconKey: "graduation-cap",
      },
      {
        title: "Yerel İstihdam Katkısı",
        description: "İnşaat süreçlerinde bölge halkının katılımıyla ekonomik hareketlilik.",
        iconKey: "sprout",
      },
    ],
    steps: [
      {
        step: "01",
        title: "Mühendislik ve Zemin Etüdü",
        description: "Geçiş ihtiyacı olan güzergâh ve su debisi sahada ölçülür.",
      },
      {
        step: "02",
        title: "Altyapı ve İnşa",
        description: "Kalıcı eser desteğiyle temel, ayak ve yol çalışmaları yürütülür.",
      },
      {
        step: "03",
        title: "Hizmete Açılış",
        description: "Güvenlik kontrolünün ardından köprü ve yol bölge halkının kullanımına açılır.",
      },
    ],
    gallery: [
      {
        url: null,
        alt: "Yol ve köprü imarı projesi – İnsan Hak-Der",
        caption: "Yol ve köprü imarı saha fotoğrafları eklenecektir",
      },
    ],
    faqs: [
      {
        question: "Yol ve köprü imarı projelerine nasıl destek olabilirim?",
        answer:
          "Resmi IBAN hesaplarımıza EFT/havale yaparak veya merkezimizle iletişime geçerek kalıcı altyapı projelerimize destek olabilirsiniz.",
      },
    ],
    relatedSlugs: [
      "su-kuyusu-calismalari",
      "okul-ve-medrese-imari",
      "yetimhane-imari",
    ],
  },
};
