// Vakalarla Öğren sayfası (/vakalarla-ogren). Metinler, sıra ve görseller kullanıcının 18 Ekim 2026 tasarımından BİREBİR
// (kullanıcı: "yazılar veriler resimler aynen"). Görseller tasarım görselinden kesildi (public/img/vaka-*.webp, vakalar-hero.webp).
// `yol` olan kart kendi sayfasına gider (/vakalarla-ogren/<yol>, gövde data/vakaIcerik.ts; kullanıcı 25 Aralık 2026). Süzgeç etiketleri tasarımda yok, içerikten atandı.
import type { Ikon } from './icerik'

export type VakaEtiket = 'pompa' | 'alarm' | 'kacis' | 'tadilat' | 'denetim' | 'sprinkler' | 'depolama' | 'kapi'

// Tasarımdaki sırayla; `ek: true` olanlar "⋯" düğmesinin arkasında.
export const VAKA_SUZGECLER: { id: VakaEtiket; ad: string; ikon: Ikon; ek?: boolean }[] = [
  { id: 'pompa', ad: 'Yangın Pompaları', ikon: 'pompa' },
  { id: 'alarm', ad: 'Yangın Alarmı', ikon: 'alev' },
  { id: 'kacis', ad: 'Kaçış Güvenliği', ikon: 'kacis' },
  { id: 'tadilat', ad: 'Tadilat / Kullanım', ikon: 'tadilat' },
  { id: 'denetim', ad: 'Denetim / Uygunluk', ikon: 'ekip' },
  { id: 'sprinkler', ad: 'Sprinkler Sistemleri', ikon: 'uyari' },
  { id: 'depolama', ad: 'Depolama', ikon: 'depo' },
  { id: 'kapi', ad: 'Yangın Kapıları', ikon: 'kapi', ek: true }
]

export type VakaKart = { no: string; baslik: string; yer: string; ozet: string; gorsel: string; alt: string; etiketler: VakaEtiket[]; yol?: string; yayin?: string }

export const vakaYolu = (v: VakaKart) => (v.yol ? `/vakalarla-ogren/${v.yol}` : undefined)

export const VAKA_SAYFA = {
  baslik: 'Gerçek Vakalarla',
  vurgu: 'Daha Güçlü Öğrenin',
  metin:
    "Türkiye'den ve dünyadan seçilmiş gerçek yangın vakalarını, mevzuat, teknik analiz, bilirkişi raporları ve yargı süreçleri ışığında inceleyin. Her vaka, YGU çalışmalarınızda karşılaşabileceğiniz riskleri daha iyi anlamanız için hazırlanmıştır.",
  seoBaslik: 'Vakalarla Öğren: Gerçek Yangın Vakaları ve Analizleri',
  seoAciklama:
    "Türkiye'den ve dünyadan gerçek yangın vakaları: Grand Kartal, Gayrettepe, Aladağ, Davutpaşa ve yangın pompası, alarm, sprinkler, yangın kapısı ve depolama vakaları; mevzuat, teknik analiz ve bilirkişi raporları ışığında.",
  cta: {
    baslik: 'Tüm Yangın Vakalarını Keşfedin',
    metin: 'Farklı yapı türlerine ait gerçek yangın vakaları, teknik analizler, mevzuat değerlendirmeleri ve çıkarılan derslere ulaşın.',
    dugme: 'Tüm Vakaları Görüntüle'
  },
  liste: [
    {
      no: '01', baslik: 'Projede Dizel Yedek Pompa, Sahada İkinci Elektrikli Pompa: Hangi Sistem Geçerli?', yer: 'Türkiye',
      ozet: 'Onaylı projede dizel yedek pompa öngörülmesine rağmen sahada ikinci bir elektrikli pompa bulunması durumunda hangi sistemin geçerli olduğu ve nasıl değerlendirileceği ele alınmaktadır.',
      gorsel: 'vaka-dizel-pompa', alt: 'Yangın pompası dairesinde kırmızı pompalar ve borular', etiketler: ['pompa', 'denetim'],
      yol: 'yangin-pompasi-proje-saha-farki', yayin: '2026-12-25'
    },
    {
      no: '02', baslik: 'Grand Kartal Otel Yangını: Mevcut Yapıda Yangın Güvenliği Tedbirleri Nerede Koptu?', yer: 'Kartalkaya / Bolu, 2025',
      ozet: "Grand Kartal Otel'de meydana gelen yangın, mevcut yapıda yangın güvenliği tedbirlerinin hangi aşamalarda yetersiz kaldığını, bilirkişi raporları ve yargı süreci üzerinden incelemektedir.",
      gorsel: 'vaka-grand-kartal-yangin', alt: 'Karlı dağlar önünde yanmış otel binası', etiketler: ['kacis', 'denetim'],
      yol: 'grand-kartal-otel-yangini', yayin: '2026-12-25'
    },
    {
      no: '03', baslik: 'Gayrettepe Gece Kulübü Yangını: Tadilat, Kullanım ve Kaçış Güvenliği Aynı Anda Değişirse Ne Olur?', yer: 'İstanbul, 2024',
      ozet: 'Tadilat sırasında meydana gelen ve 29 kişinin yaşamını yitirdiği yangın, ruhsat, tadilat ve yangın güvenliği ilişkisinin aynı anda değişmesi durumunda ortaya çıkan riskleri göstermektedir.',
      gorsel: 'vaka-gayrettepe-yangin', alt: 'Gece kulübü binasında yangın ve itfaiye araçları', etiketler: ['tadilat', 'kacis'],
      yol: 'gayrettepe-gece-kulubu-yangini', yayin: '2026-12-25'
    },
    {
      no: '04', baslik: 'Aladağ Öğrenci Yurdu Yangını: Kaçış Kapısı Var Görünüyor; Gerçekten Kullanılabilir mi?', yer: 'Adana, 2016',
      ozet: "Aladağ'da meydana gelen yangın, kaçış kapıları, yangın merdivenleri ve kapı düzeninin sadece projede değil, sahada da gerçekten kullanılabilir olmasının önemini ortaya koymaktadır.",
      gorsel: 'vaka-aladag-yurt', alt: 'Yangın sonrası cephesi kararmış yurt binası', etiketler: ['kacis', 'kapi'],
      yol: 'aladag-ogrenci-yurdu-yangini', yayin: '2026-12-25'
    },
    {
      no: '05', baslik: 'Davutpaşa Patlaması: Yapının Gerçek Kullanımı Denetim Sisteminin Dışına Çıkarsa Ne Olur?', yer: 'İstanbul, 2008',
      ozet: "Davutpaşa'da meydana gelen patlama, ruhsat, kullanım ve denetim zincirinin dışına çıkılmasının yarattığı riskleri ve sorumluluk tartışmalarını TBMM kayıtlarıyla birlikte ele almaktadır.",
      gorsel: 'vaka-davutpasa', alt: 'Patlama sonrası yıkılmış iş yerleri, havadan görünüm', etiketler: ['tadilat', 'denetim'],
      yol: 'davutpasa-patlamasi', yayin: '2026-12-25'
    },
    {
      no: '06', baslik: 'Yangın Pompası Testi Sınırda: Nameplate Farkı Tek Başına “Uygun Değil” Demek İçin Yeterli mi?', yer: 'Bridge Point 4 – Vaka 163',
      ozet: 'Test sonuçları sınırda olan bir yangın pompasında, nameplate değerlerindeki farklılığın tek başına “uygun değil” değerlendirmesi için yeterli olup olmadığı incelenmektedir.',
      gorsel: 'vaka-pompa-test', alt: 'Yangın pompası etiket plakası', etiketler: ['pompa', 'denetim']
    },
    {
      no: '07', baslik: 'Onaylı Yangın Alarm Projesi Yoksa “Sistem Çalışıyor” Demek Yeterli mi?', yer: 'The Shul – Vaka 189',
      ozet: 'Onaylı yangın alarm projesi bulunmayan bir yapıda, sistemin fiilen çalışıyor olmasının mevzuat açısından yeterli sayılıp sayılmayacağı değerlendirilmektedir.',
      gorsel: 'vaka-yangin-alarm', alt: 'Yangın alarm paneli ve duman dedektörü', etiketler: ['alarm', 'denetim'],
      yol: 'onayli-yangin-alarm-projesi-yoksa', yayin: '2026-12-25'
    },
    {
      no: '08', baslik: 'Yangın Kapısı Raporu Var; Ama Raporun Kendisi 8 Kapıda Kusur Söylüyor', yer: 'Complete Care at Holiday City – Vaka 198',
      ozet: 'Yangın kapıları için hazırlanmış raporun, 8 kapıda kusur tespit etmesine rağmen yapının genel uygunluğunun nasıl değerlendirileceği ele alınmaktadır.',
      gorsel: 'vaka-yangin-kapisi', alt: 'Üzerinde Yangın Kapısı yazan çelik kapı', etiketler: ['kapi', 'denetim'],
      yol: 'yangin-kapisi-raporu-8-kapida-kusur', yayin: '2026-12-25'
    },
    {
      no: '09', baslik: 'Altı Sprinkler Sisteminden Yalnız İkisi Test Edilmiş: Bu Rapor Tüm Sistemi Kanıtlar mı?', yer: 'LATAM Building 709 – Vaka 211',
      ozet: 'Bir yapıda bulunan altı sprinkler sisteminden yalnız iki tanesinin test edilmesi durumunda, raporun tüm sistemi kanıtlayıp kanıtlamayacağı incelenmektedir.',
      gorsel: 'vaka-sprinkler', alt: 'Su püskürten sprinkler başlığı', etiketler: ['sprinkler', 'denetim'],
      yol: 'alti-sprinkler-sisteminden-ikisi-test-edilmis', yayin: '2026-12-25'
    },
    {
      no: '10', baslik: 'Projede Açık Depo, Sahada Duvarlar ve Raflar: Yangın Alarm Sistemi Hâlâ Aynı Sistem mi?', yer: 'US Aluminum – Vaka 206',
      ozet: 'Projede açık depo olarak planlanan alanda sahada duvarlar ve raflarla kapalı bir alan oluşturulması durumunda, yangın alarm sisteminin aynı sistem olarak değerlendirilip değerlendirilemeyeceği ele alınmaktadır.',
      gorsel: 'vaka-acik-depo', alt: 'Sundurma altında raflı açık depo', etiketler: ['depolama', 'alarm', 'tadilat'],
      yol: 'acik-depoda-duvar-raf-yangin-alarmi', yayin: '2026-12-25'
    },
    {
      no: '11', baslik: 'Çıkış Kapısının Önündeki Araç Yanarsa Ne Olur?', yer: 'Bronx ve Honolulu / ABD, 2026',
      ozet: 'Kapının yanında duran bir elektrikli bisiklet ile bir mopedin yandığı iki daire yangını üzerinden, projede yeri doğru olan bir kapının neden çıkış olarak kullanılamayabileceği ve kaçış yolunun kapının iki tarafında nasıl kontrol edileceği ele alınmaktadır.',
      gorsel: 'vaka-kapi-onundeki-arac', alt: 'Temsilî çizim: daire kapısının hemen içinde yanan elektrikli bisiklet ve kapanan kaçış yolu', etiketler: ['kacis', 'kapi', 'denetim'],
      yol: 'cikis-kapisinin-onundeki-arac-yanarsa-ne-olur', yayin: '2026-12-28'
    },
    {
      no: '12', baslik: 'Testten Geçen Jeneratör Kesintide Neden Durdu?', yer: 'Port Augusta Hastanesi – Güney Avustralya, 2016',
      ozet: 'Dört saatlik testte sorun çıkarmayan hastane jeneratörünün sekiz gün sonraki kesintide durması üzerinden, test raporunun neyi kanıtladığı ve jeneratörün yük, süre, bakım ve proje bilgilerinin nasıl kontrol edileceği ele alınmaktadır.',
      gorsel: 'vaka-kesintide-duran-jenerator', alt: 'Temsilî çizim: şebeke elektriği kesilmiş hastane ve duran jeneratör', etiketler: ['denetim'],
      yol: 'testten-gecen-jenerator-kesintide-neden-durdu', yayin: '2026-12-28'
    },
    {
      no: '13', baslik: 'Yağmurlama Başlığı Yangında Neden Açılmadı?', yer: 'Gabriel House – Fall River / ABD, 2025',
      ozet: 'On kişinin hayatını kaybettiği bakım evi yangını üzerinden, tavanda yerinde duran bir yağmurlama başlığının yangında neden açılmayabileceği ve durumu ile modelinin nasıl kontrol edileceği ele alınmaktadır.',
      gorsel: 'vaka-yagmurlama-basligi', alt: 'Temsilî çizim: yangının başladığı odada açılmayan, koridorda su veren yağmurlama başlığı', etiketler: ['sprinkler', 'denetim'],
      yol: 'yagmurlama-basligi-yanginda-neden-acilmadi', yayin: '2026-12-26'
    },
    {
      no: '14', baslik: 'Tavanın Arkasındaki Boşluk Kapatıldı mı?', yer: 'Edinburgh okulları – Edinburgh / İskoçya, 2016',
      ozet: 'Edinburgh’daki 17 okulda yapılan incelemede yangın duvarı ve bölmelerinde bulunan açıklıklar üzerinden (bir yangın değil, inceleme bulgusu), asma tavanın arkasındaki boşluğun doğru malzemeyle kapatıldığının nasıl kanıtlanacağı ele alınmaktadır.',
      gorsel: 'vaka-tavan-arkasi', alt: 'Temsilî çizim: asma tavanın üstünde yangın duvarını geçen kablo, boru ve hava kanalı ile bakılacak dört nokta', etiketler: ['tadilat', 'denetim'],
      yol: 'tavanin-arkasindaki-bosluk-kapatildi-mi', yayin: '2026-12-28'
    },
    {
      no: '15', baslik: 'Merdiven Vardı, Neden Kullanılamadı?', yer: 'Mut yangını – Mut / Mersin, 2026',
      ozet: '80 kişinin balkonlardan indirildiği Mut yangını üzerinden, alt kattaki iş yerinden çıkan dumanın üst katların merdivenini nasıl kullanılamaz hâle getirebileceği ve iş yeri ile merdiven arasında nelerin kontrol edileceği ele alınmaktadır.',
      gorsel: 'vaka-dumanli-merdiven', alt: 'Temsilî çizim: zemin kattaki depoda yangın, dumanla dolan merdiven, balkonlarda bekleyenler ve itfaiye merdiveni', etiketler: ['kacis', 'kapi', 'depolama'],
      yol: 'merdiven-vardi-neden-kullanilamadi', yayin: '2026-12-28'
    }
  ] as VakaKart[]
}
