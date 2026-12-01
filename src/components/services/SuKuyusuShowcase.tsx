import Link from "next/link";
import {
  BookOpen,
  CheckCircle2,
  Droplets,
  Landmark,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Video,
  Wrench,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";

const WELL_MODELS = [
  {
    id: "afrika-tulumbali",
    region: "Afrika Bölgeleri",
    title: "Kişi Adına Afrika Su Kuyusu",
    system: "Tulumbalı / Dayanıklı Mekanik Sistem",
    naming: "Belirlediğiniz İsimle Kalıcı Tabela",
    description:
      "Kurak kırsal köylerde yüzlerce kişinin günlük temiz içme suyuna erişmesi için tamamen sizin veya sevdiklerinizin adına açılan kalıcı kuyu.",
  },
  {
    id: "asya-tulumbali",
    region: "Asya Bölgeleri",
    title: "Kişi Adına Asya Su Kuyusu",
    system: "El Pompalı / Betonarme Kuyu",
    naming: "Belirlediğiniz İsimle Kalıcı Tabela",
    description:
      "Temiz su sıkıntısı yaşanan Asya köylerinde ailelerin ve medrese talebelerinin doğrudan faydalandığı kişiye özel tam su kuyusu.",
  },
  {
    id: "sondaj-depolu",
    region: "Kurak & Zorlu Zeminler",
    title: "Derin Sondaj & Depolu Kuyu",
    system: "Derin Sondaj / Çoklu Musluk",
    naming: "Belirlediğiniz İsimle Kalıcı Tabela",
    description:
      "Yeraltı suyunun derin olduğu bölgelerde sondajla çıkarılan suyun depo ve çoklu musluklarla köy merkezine sunulduğu kalıcı eser.",
  },
  {
    id: "sadirvanli-kuyu",
    region: "Cami, Okul & Merkezler",
    title: "Şadırvanlı Külliye Su Kuyusu",
    system: "Şadırvanlı / Çoklu Kullanım",
    naming: "Belirlediğiniz İsimle Kalıcı Tabela",
    description:
      "Cami, okul ve yetimhane çevrelerinde hem içme suyu hem abdest ve temizlik ihtiyacını karşılayan geniş kapasiteli kalıcı su kuyusu.",
  },
] as const;

const WELL_PROCESS_STEPS = [
  {
    step: "1",
    title: "Niyet ve İsim Bildirimi",
    desc: "Kuyu tabelasına yazılacak isim ve bölge tercihi için WhatsApp veya telefonla iletişime geçilir.",
    icon: UserCheck,
  },
  {
    step: "2",
    title: "Bölge ve İhtiyaç Tespiti",
    desc: "Sahadaki ekiplerimiz temiz suya en acil ihtiyaç duyan yerleşim alanını belirler.",
    icon: MapPin,
  },
  {
    step: "3",
    title: "Sondaj Çalışmaları",
    desc: "Bölgenin zemin yapısına uygun derinlikte sondaj yapılarak temiz su damarına ulaşılır.",
    icon: Wrench,
  },
  {
    step: "4",
    title: "Kuyu ve Musluk İnşası",
    desc: "Betonarme gövde, tulumba veya şadırvan sistemi uzun ömürlü şekilde kurulur.",
    icon: Droplets,
  },
  {
    step: "5",
    title: "Özel İsim Tabelası",
    desc: "Hayırseverimizin veya merhum yakınının ismi kalıcı tabelaya işlenerek kuyuya yerleştirilir.",
    icon: Sparkles,
  },
  {
    step: "6",
    title: "Açılış ve Video Teslimi",
    desc: "Temiz suyun akışıyla açılış yapılır; fotoğraf ve açılış videosu bağışçımıza iletilir.",
    icon: Video,
  },
] as const;

const WELL_INFO_CARDS = [
  {
    title: "Bir su kuyusu neyi değiştirir?",
    body: "Çocukların kilometrelerce su taşıma yükünü ortadan kaldırır, kirli sudan kaynaklanan salgın hastalıkların önüne geçer ve köy halkının yaşamını kalıcı biçimde kolaylaştırır.",
  },
  {
    title: "Kişi adına tam su kuyusu nasıl işler?",
    body: "Derneğimizde su kuyuları hisseye bölünmeden doğrudan bir kişi, aile veya kurum adına tam kuyu olarak açtırılır; böylece kalıcı eserin tamamı belirlediğiniz isme ithaf edilir.",
  },
  {
    title: "Su kuyusu kimler adına açtırılır?",
    body: "Kendi adınıza, anne-babanız adına, vefat etmiş sevdikleriniz için sadaka-i cariye niyetiyle ya da aileniz adına kalıcı su kuyusu açtırabilirsiniz.",
  },
  {
    title: "Açılış sonrası süreç nasıl takip edilir?",
    body: "Kuyunun inşa aşamaları ve açılış günü çekilen fotoğraf ile videolar, tabeladaki isim görünür şekilde WhatsApp veya iletişim kanallarımızdan sizinle paylaşılır.",
  },
] as const;

export function SuKuyusuShowcase() {
  return (
    <div className="space-y-12">
      {/* Direct Full-Well Model Notice + 4 Region/System Cards */}
      <div>
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-brand-green-accent/30 bg-brand-green-soft/65 p-5 sm:flex-row sm:items-center sm:p-6">
          <div className="flex items-start gap-3">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-brand-green-text shadow-2xs">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-brand-green-text">
                HİSSELİ DEĞİL, DOĞRUDAN KİŞİ ADINA TAM KUYU
              </p>
              <p className="mt-1 text-sm leading-relaxed text-text-secondary">
                Su kuyularımızı hisselere bölmeden doğrudan sizin veya merhum
                yakınlarınızın adına{" "}
                <strong className="text-text-primary">tam su kuyusu</strong>{" "}
                olarak açıyoruz. Kuyu tabelasına belirlediğiniz isim yazılır ve
                açılış videosu tarafınıza ulaştırılır.
              </p>
            </div>
          </div>
          <a
            href={SITE_CONFIG.contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-lg bg-[#25D366] px-4 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#1ebe5d] sm:text-sm"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>WhatsApp İsim Bildir</span>
          </a>
        </div>

        <div className="mt-7">
          <h2 className="font-display text-2xl font-semibold text-text-primary sm:text-[28px]">
            Kişi Adına Su Kuyusu Modelleri
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-text-secondary sm:text-base">
            Bölgenin zemin ve ihtiyaç yapısına göre uygulanan tam su kuyusu
            seçeneklerimizi inceleyebilir, güncel bölge ve bedel bilgisi için
            bizimle doğrudan iletişime geçebilirsiniz.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            {WELL_MODELS.map((well) => (
              <article
                key={well.id}
                className="flex flex-col rounded-2xl border border-border-warm bg-white p-5 shadow-xs transition-shadow hover:shadow-md sm:p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-green-soft px-3 py-1 text-xs font-bold text-brand-green-text">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {well.region}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-brand-red-soft px-2.5 py-1 text-[11px] font-semibold text-brand-red-text">
                    <Video className="h-3 w-3" aria-hidden="true" />
                    Açılış Videosu
                  </span>
                </div>

                <h3 className="font-display mt-3.5 text-xl font-bold text-text-primary">
                  {well.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-text-secondary">
                  {well.description}
                </p>

                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl bg-surface-neutral px-3 py-2.5">
                    <span className="block text-[11px] font-medium text-text-muted">
                      Sistem
                    </span>
                    <span className="mt-0.5 block text-xs font-semibold text-text-primary">
                      {well.system}
                    </span>
                  </div>
                  <div className="rounded-xl bg-surface-neutral px-3 py-2.5">
                    <span className="block text-[11px] font-medium text-text-muted">
                      Tabela & Sahiplik
                    </span>
                    <span className="mt-0.5 block text-xs font-semibold text-text-primary">
                      {well.naming}
                    </span>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2.5 border-t border-border-subtle pt-4">
                  <Link
                    href="/bagis-yap?tur=su-kuyusu-calismalari"
                    className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-brand-green px-3.5 text-xs font-semibold text-white transition-colors hover:bg-brand-green-hover sm:text-sm"
                  >
                    <Landmark className="h-4 w-4" aria-hidden="true" />
                    <span>IBAN Hesapları</span>
                  </Link>
                  <a
                    href={`https://wa.me/905535535999?text=${encodeURIComponent(
                      `Merhaba, "${well.title}" hakkında güncel bedel ve süreç bilgisi almak istiyorum.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-lg border border-brand-green-accent/40 bg-brand-green-soft px-3.5 text-xs font-semibold text-brand-green-text transition-colors hover:bg-brand-green hover:text-white sm:text-sm"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp Bilgi Al</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* 6-Step Well Opening Process */}
      <div className="rounded-2xl border border-border-warm bg-surface-warm p-6 sm:p-8">
        <p className="text-xs font-bold uppercase tracking-wider text-brand-green-text">
          BAŞTAN SONA ŞEFFAF İNŞA SÜRECİ
        </p>
        <h2 className="font-display mt-1 text-2xl font-semibold text-text-primary">
          Su Kuyusu Nasıl Açılıyor?
        </h2>

        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {WELL_PROCESS_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="relative rounded-xl border border-border-warm bg-white p-5 shadow-2xs"
              >
                <div className="flex items-center gap-3">
                  <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-green-soft text-brand-green-text">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                    <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-brand-green text-[11px] font-bold text-white tabular-nums">
                      {item.step}
                    </span>
                  </span>
                  <h3 className="text-base font-bold text-text-primary">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2x2 About Water Wells Info Cards */}
      <div>
        <h2 className="font-display text-2xl font-semibold text-text-primary sm:text-[28px]">
          Su Kuyusu Açtırma Hakkında
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {WELL_INFO_CARDS.map((card) => (
            <div
              key={card.title}
              className="rounded-2xl border border-border-subtle bg-white p-5 shadow-2xs"
            >
              <div className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-brand-green-accent"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-base font-bold text-text-primary">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                    {card.body}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quran & Hadith Cards */}
      <div>
        <h2 className="font-display text-2xl font-semibold text-text-primary sm:text-[28px]">
          Su, Sadakanın En Faziletlisi
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
          <article className="rounded-2xl border border-brand-green-accent/25 bg-brand-green-soft/55 p-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-green px-3 py-1 text-xs font-bold text-white">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              Kur&apos;ân-ı Kerîm
            </span>
            <p className="font-display mt-4 text-lg leading-relaxed font-semibold text-text-primary">
              &ldquo;Her canlı şeyi sudan yarattık. Hâlâ inanmıyorlar mı?&rdquo;
            </p>
            <p className="mt-2.5 text-xs font-semibold text-brand-green-text">
              Enbiyâ Suresi, 30. Ayet
            </p>
          </article>

          <article className="rounded-2xl border border-brand-green-accent/25 bg-brand-green-soft/55 p-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-green px-3 py-1 text-xs font-bold text-white">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Hadîs-i Şerîf
            </span>
            <p className="font-display mt-4 text-lg leading-relaxed font-semibold text-text-primary">
              Sa&apos;d bin Ubâde (r.a.): &ldquo;Ey Allah&apos;ın Resûlü! Annem
              vefat etti, onun adına hangi sadaka daha faziletlidir?&rdquo; diye
              sordu. Peygamber Efendimiz (s.a.v.): &ldquo;Su dağıtmaktır&rdquo;
              buyurdu.
            </p>
            <p className="mt-2.5 text-xs font-semibold text-brand-green-text">
              Ebû Dâvûd, Zekât 41; Nesâî, Vesâyâ 9
            </p>
          </article>
        </div>
      </div>
    </div>
  );
}
