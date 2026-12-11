export interface SpiritualQuoteEntry {
  kind: "ayet" | "hadis";
  badgeLabel: string;
  text: string;
  source: string;
}

export interface ServiceSpiritualSection {
  heading: string;
  quotes: [SpiritualQuoteEntry, SpiritualQuoteEntry];
}

export const SERVICE_QUOTES_BY_SLUG: Record<string, ServiceSpiritualSection> = {
  "acil-yardim-calismalari": {
    heading: "Zor Zamanlarda Yardımlaşmanın Fazileti",
    quotes: [
      {
        kind: "ayet",
        badgeLabel: "Kur'ân-ı Kerîm",
        text: "Kim bir kimseye hayat verirse, sanki bütün insanlara hayat vermiş gibi olur.",
        source: "Mâide Suresi, 32. Ayet",
      },
      {
        kind: "hadis",
        badgeLabel: "Hadîs-i Şerîf",
        text: "Müslüman, Müslümanın kardeşidir; ona zulmetmez, onu yalnız bırakmaz. Kim kardeşinin bir ihtiyacını giderirse Allah da onun bir ihtiyacını giderir. Kim bir Müslümanın sıkıntısını giderirse Allah da kıyamet günü onun sıkıntılarından birini giderir.",
        source: "Buhârî, Mezâlim 3; Müslim, Birr 58",
      },
    ],
  },

  "filistin-ve-gazze-yardimlari": {
    heading: "Mescid-i Aksâ ve Kardeşlik Bilinci",
    quotes: [
      {
        kind: "ayet",
        badgeLabel: "Kur'ân-ı Kerîm",
        text: "Kendisine âyetlerimizden bir kısmını gösterelim diye kulunu bir gece Mescid-i Harâm'dan, çevresini bereketlendirdiğimiz Mescid-i Aksâ'ya götüren Allah'ın şânı ne yücedir.",
        source: "İsrâ Suresi, 1. Ayet",
      },
      {
        kind: "hadis",
        badgeLabel: "Hadîs-i Şerîf",
        text: "Mü'minler birbirlerini sevmede, birbirlerine merhamet etmede ve şefkat göstermede tek bir beden gibidir. Bedenin bir organı rahatsızlandığında diğer organları da uykusuzluk ve ateşle ona ortak olur.",
        source: "Buhârî, Edeb 27; Müslim, Birr 66",
      },
    ],
  },

  "multeci-yardimlari": {
    heading: "Muhacire Kucak Açmanın Bereketi",
    quotes: [
      {
        kind: "ayet",
        badgeLabel: "Kur'ân-ı Kerîm",
        text: "Kendilerinden önce o yurda yerleşmiş ve imanı gönüllerine sindirmiş olanlar, kendilerine hicret edip gelenleri severler; ihtiyaçları olsa bile onları kendi nefislerine tercih ederler.",
        source: "Haşr Suresi, 9. Ayet",
      },
      {
        kind: "hadis",
        badgeLabel: "Hadîs-i Şerîf",
        text: "Merhamet edenlere Rahmân olan Allah merhamet eder. Siz yeryüzündekilere merhamet edin ki gökyüzündekiler de size merhamet etsin.",
        source: "Ebû Dâvûd, Edeb 58; Tirmizî, Birr 16",
      },
    ],
  },

  "ramazan-calismalari": {
    heading: "Ramazan, İftar ve Paylaşmanın Fazileti",
    quotes: [
      {
        kind: "ayet",
        badgeLabel: "Kur'ân-ı Kerîm",
        text: "Ramazan ayı, insanlara yol gösterici, doğrunun ve doğruyu eğriden ayırmanın açık delilleri olarak Kur'ân'ın indirildiği aydır.",
        source: "Bakara Suresi, 185. Ayet",
      },
      {
        kind: "hadis",
        badgeLabel: "Hadîs-i Şerîf",
        text: "Kim bir oruçluya iftar ettirirse, oruçlunun sevabından hiçbir şey eksilmeksizin onun sevabı kadar sevap alır.",
        source: "Tirmizî, Savm 82; İbn Mâce, Sıyâm 45",
      },
    ],
  },

  "kurban-calismalari": {
    heading: "Kurban İbadeti ve Takvâ Şuuru",
    quotes: [
      {
        kind: "ayet",
        badgeLabel: "Kur'ân-ı Kerîm",
        text: "Onların ne etleri Allah'a ulaşır ne de kanları; fakat O'na yalnızca sizin takvânız ulaşır.",
        source: "Hac Suresi, 37. Ayet",
      },
      {
        kind: "hadis",
        badgeLabel: "Hadîs-i Şerîf",
        text: "Âdemoğlu kurban kesme günü, Allah katında kurban kanı akıtmaktan daha sevimli bir amel işlemiş olmaz. Şüphesiz o kurban, kıyamet günü boynuzları, kılları ve tırnaklarıyla gelir.",
        source: "Tirmizî, Edâhî 1; İbn Mâce, Edâhî 3",
      },
    ],
  },

  "su-kuyusu-calismalari": {
    heading: "Su, Sadakanın En Faziletlisi",
    quotes: [
      {
        kind: "ayet",
        badgeLabel: "Kur'ân-ı Kerîm",
        text: "Her canlı şeyi sudan yarattık. Hâlâ inanmıyorlar mı?",
        source: "Enbiyâ Suresi, 30. Ayet",
      },
      {
        kind: "hadis",
        badgeLabel: "Hadîs-i Şerîf",
        text: "Sa'd bin Ubâde (r.a.): 'Ey Allah'ın Resûlü! Annem vefat etti, onun adına hangi sadaka daha faziletlidir?' diye sordu. Peygamber Efendimiz (s.a.v.): 'Su dağıtmaktır' buyurdu.",
        source: "Ebû Dâvûd, Zekât 41; Nesâî, Vesâyâ 9",
      },
    ],
  },

  "yetimhane-imari": {
    heading: "Yetimlere Yuva Olmanın Ecri",
    quotes: [
      {
        kind: "ayet",
        badgeLabel: "Kur'ân-ı Kerîm",
        text: "Öyleyse sakın yetimi ezme (ona hor davranma)!",
        source: "Duhâ Suresi, 9. Ayet",
      },
      {
        kind: "hadis",
        badgeLabel: "Hadîs-i Şerîf",
        text: "Kendisine ait olsun ya da başkasına ait bulunsun, yetimin bakımını üstlenen kimseyle ben cennette şöyle (iki parmak gibi) beraber oluruz.",
        source: "Buhârî, Talâk 25; Müslim, Zühd 42",
      },
    ],
  },

  "okul-ve-medrese-imari": {
    heading: "İlim Yuvaları ve Sadaka-i Câriye",
    quotes: [
      {
        kind: "ayet",
        badgeLabel: "Kur'ân-ı Kerîm",
        text: "De ki: Hiç bilenlerle bilmeyenler bir olur mu?",
        source: "Zümer Suresi, 9. Ayet",
      },
      {
        kind: "hadis",
        badgeLabel: "Hadîs-i Şerîf",
        text: "İnsan öldüğü zaman bütün amellerinin sevabı kesilir; ancak şu üç şeyin sevabı kesilmez: Sadaka-i câriye (kesintisiz hayır), kendisinden faydalanılan ilim ve kendisine dua eden hayırlı evlat.",
        source: "Müslim, Vasiyyet 14",
      },
    ],
  },

  "yol-ve-kopru-imari": {
    heading: "Yolları Açmak ve Hayra Vesile Olmak",
    quotes: [
      {
        kind: "ayet",
        badgeLabel: "Kur'ân-ı Kerîm",
        text: "Hayırdan ne harcarsanız, muhakkak Allah onu hakkıyla bilir.",
        source: "Bakara Suresi, 215. Ayet",
      },
      {
        kind: "hadis",
        badgeLabel: "Hadîs-i Şerîf",
        text: "İman yetmiş küsur şubedir; en yücesi 'Lâ ilâhe illallah' sözü, en alt basamağı ise yoldan eziyet veren engeli kaldırmaktır.",
        source: "Buhârî, İmân 3; Müslim, İmân 58",
      },
    ],
  },

  "keci-projesi": {
    heading: "Alın Teri ve Sürdürülebilir İnfak",
    quotes: [
      {
        kind: "ayet",
        badgeLabel: "Kur'ân-ı Kerîm",
        text: "Mallarını Allah yolunda harcayanların durumu, her başağında yüz tane bulunan yedi başak bitiren bir tohumun durumu gibidir. Allah dilediğine kat kat verir.",
        source: "Bakara Suresi, 261. Ayet",
      },
      {
        kind: "hadis",
        badgeLabel: "Hadîs-i Şerîf",
        text: "Hiç kimse kendi elinin emeğinden daha hayırlı bir yemek yememiştir.",
        source: "Buhârî, Büyû 15",
      },
    ],
  },

  "gelir-destek-calismalari": {
    heading: "El Emeği ve Helal Kazanç",
    quotes: [
      {
        kind: "ayet",
        badgeLabel: "Kur'ân-ı Kerîm",
        text: "İnsan için ancak çalıştığı vardır.",
        source: "Necm Suresi, 39. Ayet",
      },
      {
        kind: "hadis",
        badgeLabel: "Hadîs-i Şerîf",
        text: "Hiç kimse kendi elinin emeğinden daha hayırlı bir yemek yememiştir.",
        source: "Buhârî, Büyû 15 (2072)",
      },
    ],
  },

  "yetim-hamiligi": {
    heading: "Yetime Kol Kanat Germenin Mükâfatı",
    quotes: [
      {
        kind: "ayet",
        badgeLabel: "Kur'ân-ı Kerîm",
        text: "Onlar, kendi canları çekmesine rağmen yemeği yoksula, yetime ve esire yedirirler.",
        source: "İnsân Suresi, 8. Ayet",
      },
      {
        kind: "hadis",
        badgeLabel: "Hadîs-i Şerîf",
        text: "Ben ve yetime kol kanat geren kimse cennette şöyle (işaret ve orta parmağını birleştirerek) yan yana olacağız.",
        source: "Buhârî, Edeb 24; Müslim, Zühd 42",
      },
    ],
  },

  "egitim-yardimlari": {
    heading: "Okumak, Öğrenmek ve Talebeye Destek",
    quotes: [
      {
        kind: "ayet",
        badgeLabel: "Kur'ân-ı Kerîm",
        text: "Yaratan Rabbinin adıyla oku! ... Kalemle (yazmayı) öğreten, insana bilmediğini öğreten O'dur.",
        source: "Alak Suresi, 1–5. Ayetler",
      },
      {
        kind: "hadis",
        badgeLabel: "Hadîs-i Şerîf",
        text: "Kim ilim tahsil etmek için bir yola çıkarsa, Allah ona cennete giden yolu kolaylaştırır.",
        source: "Müslim, Zikir 38; Ebû Dâvûd, İlim 1",
      },
    ],
  },

  "saglik-calismalari": {
    heading: "Şifa Arayana Destek Olmanın Değeri",
    quotes: [
      {
        kind: "ayet",
        badgeLabel: "Kur'ân-ı Kerîm",
        text: "Hastalandığım zaman bana şifa veren O'dur.",
        source: "Şuarâ Suresi, 80. Ayet",
      },
      {
        kind: "hadis",
        badgeLabel: "Hadîs-i Şerîf",
        text: "Kim bir hastayı ziyaret ederse (veya onun ihtiyacını gözetirse), dönünceye kadar cennet bahçelerinin içindedir.",
        source: "Müslim, Birr 43",
      },
    ],
  },

  "katarakt-ameliyatlari": {
    heading: "Karanlıktan Aydınlığa Vesile Olmak",
    quotes: [
      {
        kind: "ayet",
        badgeLabel: "Kur'ân-ı Kerîm",
        text: "Allah, göklerin ve yerin nurudur.",
        source: "Nûr Suresi, 35. Ayet",
      },
      {
        kind: "hadis",
        badgeLabel: "Hadîs-i Şerîf",
        text: "Kim bir mü'minin dünyevî sıkıntılarından birini giderirse, Allah da onun kıyamet günü sıkıntılarından birini giderir. Kul kardeşinin yardımında olduğu sürece Allah da kulunun yardımındadır.",
        source: "Müslim, Zikir 38",
      },
    ],
  },

  "kuran-i-kerim-dagitimi": {
    heading: "Kur'ân-ı Kerîm'i Öğrenmek ve Ulaştırmak",
    quotes: [
      {
        kind: "ayet",
        badgeLabel: "Kur'ân-ı Kerîm",
        text: "Şüphesiz bu Kur'ân, en doğru yola iletir ve sâlih ameller işleyen mü'minlere kendileri için büyük bir mükâfat olduğunu müjdeler.",
        source: "İsrâ Suresi, 9. Ayet",
      },
      {
        kind: "hadis",
        badgeLabel: "Hadîs-i Şerîf",
        text: "Sizin en hayırlınız Kur'ân'ı öğrenen ve öğretendir.",
        source: "Buhârî, Fedâilü'l-Kur'ân 21",
      },
    ],
  },

  "kulturel-faaliyetler": {
    heading: "Hayra Çağırmak ve İyiliği Yaygınlaştırmak",
    quotes: [
      {
        kind: "ayet",
        badgeLabel: "Kur'ân-ı Kerîm",
        text: "Sizden hayra çağıran, iyiliği emreden ve kötülükten sakındıran bir topluluk bulunsun. İşte kurtuluşa erenler onlardır.",
        source: "Âl-i İmrân Suresi, 104. Ayet",
      },
      {
        kind: "hadis",
        badgeLabel: "Hadîs-i Şerîf",
        text: "Kim bir hayra vesile olursa, onu işleyenin sevabı kadar sevap alır.",
        source: "Müslim, İmâre 133",
      },
    ],
  },

  "insani-diplomasi": {
    heading: "Adalet, Islah ve Mazlumun Yanında Durmak",
    quotes: [
      {
        kind: "ayet",
        badgeLabel: "Kur'ân-ı Kerîm",
        text: "Mü'minler ancak kardeştirler; öyleyse kardeşlerinizin arasını düzeltin ve Allah'a karşı gelmekten sakının ki merhamete erişesiniz.",
        source: "Hucurât Suresi, 10. Ayet",
      },
      {
        kind: "hadis",
        badgeLabel: "Hadîs-i Şerîf",
        text: "Din kardeşin zalim de olsa mazlum da olsa ona yardım et. Mazluma yardım etmek yanında durmaktır; zalime yardım etmek ise elini tutup onu zulümden alıkoymaktır.",
        source: "Buhârî, Mezâlim 4",
      },
    ],
  },

  "yurtici-calismalar": {
    heading: "Yakın Çevreden Başlayan Dayanışma",
    quotes: [
      {
        kind: "ayet",
        badgeLabel: "Kur'ân-ı Kerîm",
        text: "Onların mallarında, isteyenin ve (iffetinden dolayı istemeyip) mahrum kalanın bir hakkı vardı.",
        source: "Zâriyât Suresi, 19. Ayet",
      },
      {
        kind: "hadis",
        badgeLabel: "Hadîs-i Şerîf",
        text: "Yarım hurma ile de olsa cehennem ateşinden korunun; onu da bulamayan güzel bir sözle korunsun.",
        source: "Buhârî, Zekât 10; Müslim, Zekât 55",
      },
    ],
  },

  "yurtdisi-calismalar": {
    heading: "Sınırları Aşan İnsanlık ve Kardeşlik",
    quotes: [
      {
        kind: "ayet",
        badgeLabel: "Kur'ân-ı Kerîm",
        text: "Ey insanlar! Şüphe yok ki biz sizi bir erkek ve bir dişiden yarattık ve birbirinizi tanımanız için sizi milletlere ve kabilelere ayırdık. Allah katında en değerli olanınız O'ndan en çok sakınanınızdır.",
        source: "Hucurât Suresi, 13. Ayet",
      },
      {
        kind: "hadis",
        badgeLabel: "Hadîs-i Şerîf",
        text: "Verilen sadaka maldan hiçbir şey eksiltmez.",
        source: "Müslim, Birr 69",
      },
    ],
  },
};
