<script setup lang="ts">
// Vaka sayfası (kullanıcı 25 Aralık 2026: "makaleler gibi sayfa olacak"): görünüm teknik makale sayfasıyla aynı.
// Başlık, yer ve özet data/vakalar.ts kartından, gövde data/vakaIcerik.ts'den. Bilinmeyen yol 404.
import { SITE, ON_KAYIT } from '~/data/icerik'
import { VAKA_SAYFA, VAKA_SUZGECLER, vakaYolu } from '~/data/vakalar'

const yolAdi = String(useRoute().params.yol)
const { data } = await useAsyncData(`vaka:${yolAdi}`, async () => {
  const { VAKA_ICERIK } = await import('~/data/vakaIcerik')
  const vaka = VAKA_SAYFA.liste.find((v) => v.yol === yolAdi)
  const icerik = vaka && VAKA_ICERIK[vaka.no]
  if (!vaka || !icerik) return null
  // KonuBloklar kalın etiketten sonraki boşluğu basmıyor; boşluk etiketin içinde verilir.
  const bloklar = icerik.bloklar.map((b) => (b.tip === 'p' && b.vurgu ? { ...b, vurgu: `${b.vurgu} ` } : b))
  return { vaka, ...icerik, bloklar, okuma: makaleOkumaSuresi({ ozet: vaka.ozet, ...icerik }) }
})
if (!data.value) throw createError({ statusCode: 404, statusMessage: 'Vaka bulunamadı', fatal: true })
const { vaka, bloklar, kaynaklar, not, okuma } = data.value

const YOL = vakaYolu(vaka)!
const kod = `Vaka ${vaka.no}`
const etiketler = VAKA_SUZGECLER.filter((s) => vaka.etiketler.includes(s.id)).map((s) => s.ad)
const digerleri = VAKA_SAYFA.liste.filter((v) => v.yol && v.no !== vaka.no).slice(0, 3)
const basliklar = [
  ...(bloklar.filter((b) => b.tip === 'h2') as { id: string; metin: string }[]),
  ...(kaynaklar.length ? [{ id: 'kaynaklar', metin: 'Kaynaklar' }] : [])
]

useSayfaSeo({
  baslik: vaka.baslik,
  aciklama: vaka.ozet,
  yol: YOL,
  gorsel: `/img/${vaka.gorsel}.webp`,
  gorselBoyut: [311, 131],
  makaleTarihi: vaka.yayin,
  jsonLd: [
    {
      '@type': 'Article',
      '@id': `${SITE.url}${YOL}#makale`,
      headline: vaka.baslik,
      description: vaka.ozet,
      inLanguage: 'tr-TR',
      image: `${SITE.url}/img/${vaka.gorsel}.webp`,
      articleSection: 'Vakalarla Öğren',
      datePublished: vaka.yayin,
      dateModified: vaka.yayin,
      keywords: etiketler.join(', '),
      author: { '@type': 'Person', name: 'Oğuzhan YAVUZ', jobTitle: 'İş Güvenliği Uzmanı' },
      publisher: { '@id': `${SITE.url}/#kurulus` },
      mainEntityOfPage: `${SITE.url}${YOL}`,
      isPartOf: { '@id': `${SITE.url}/#site` },
      citation: kaynaklar.map((k) => ({ '@type': 'CreativeWork', name: k.metin, ...(k.url ? { url: k.url } : {}) }))
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${SITE.url}${YOL}#yol`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: `${SITE.url}/` },
        { '@type': 'ListItem', position: 2, name: 'Vakalarla Öğren', item: `${SITE.url}/vakalarla-ogren` },
        { '@type': 'ListItem', position: 3, name: vaka.baslik, item: `${SITE.url}${YOL}` }
      ]
    }
  ]
})
</script>

<template>
  <section class="mk-hero" aria-labelledby="sayfa-baslik">
    <div class="wrap">
      <nav class="kirinti" aria-label="Sayfa yolu">
        <NuxtLink to="/"><Ikon ad="evIcon" /> Ana Sayfa</NuxtLink>
        <Ikon ad="sag" />
        <NuxtLink to="/vakalarla-ogren">Vakalarla Öğren</NuxtLink>
        <Ikon ad="sag" />
        <span aria-current="page">{{ kod }}</span>
      </nav>
      <p class="mk-ust"><span class="mk-kod">{{ kod }}</span> Vakalarla Öğren</p>
      <h1 id="sayfa-baslik">{{ vaka.baslik }}</h1>
      <p class="mk-ozet">{{ vaka.ozet }}</p>
      <ul class="kunye">
        <li><Ikon ad="konum" /> {{ vaka.yer }}</li>
        <li><Ikon ad="takvim" /> <time :datetime="vaka.yayin">{{ tarihMetni(vaka.yayin!) }}</time></li>
        <li><Ikon ad="saat" /> {{ okuma }} dk okuma</li>
        <li>Hazırlayan: Oğuzhan YAVUZ</li>
        <li v-for="e in etiketler" :key="e" class="etiket">{{ e }}</li>
      </ul>
      <a :href="`/pdf/vaka/${vaka.yol}.pdf`" class="pdf-indir" download><Ikon ad="pdf" /> PDF indir</a>
    </div>
  </section>

  <div class="bolum">
    <div class="wrap mk-izgara">
      <article>
        <KonuBloklar :bloklar="bloklar" />
        <section v-if="kaynaklar.length" class="kaynaklar" aria-labelledby="kaynaklar">
          <h2 id="kaynaklar">Kaynaklar</h2>
          <ul>
            <li v-for="k in kaynaklar" :key="k.metin">
              <a v-if="k.url" :href="k.url" target="_blank" rel="noopener">{{ k.metin }} <Ikon ad="disLink" /></a>
              <span v-else>{{ k.metin }}</span>
            </li>
          </ul>
        </section>
        <KonuBloklar v-if="not" :bloklar="[{ tip: 'not', etiket: 'Eğitim notu', metin: not }]" />
      </article>

      <aside class="yan">
        <nav v-if="basliklar.length > 1" class="icindekiler" aria-label="Bu vakada">
          <span class="ust">Bu vakada</span>
          <a v-for="h in basliklar" :key="h.id" :href="`#${h.id}`">{{ h.metin }}</a>
        </nav>
        <NuxtLink to="/vakalarla-ogren" class="tum"><Ikon ad="kitap" /> Tüm vakalar</NuxtLink>
        <div class="yan-kayit">
          <strong>Yangın güvenlik uzmanı olmak mı istiyorsunuz?</strong>
          <NuxtLink :to="ON_KAYIT.to" class="btn btn-amber">Ön Kayıt <Ikon ad="ok" /></NuxtLink>
        </div>
      </aside>
    </div>
  </div>

  <section v-if="digerleri.length" class="bolum bolum-gri" aria-labelledby="diger-baslik">
    <div class="wrap">
      <div class="diger-ust">
        <h2 id="diger-baslik">Diğer Vakalar</h2>
        <NuxtLink to="/vakalarla-ogren" class="btn btn-amber">Tüm Vakalar <Ikon ad="ok" /></NuxtLink>
      </div>
      <ul class="diger">
        <li v-for="v in digerleri" :key="v.no">
          <NuxtLink :to="vakaYolu(v)" class="kart">
            <img :src="`/img/${v.gorsel}.webp`" :alt="v.alt" width="311" height="131" loading="lazy">
            <div><span>{{ v.no }}</span><h3>{{ v.baslik }}</h3></div>
          </NuxtLink>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.mk-hero{position:relative;overflow:hidden;background:var(--ink);color:#fff;padding:26px 0 clamp(44px,5vw,64px);
  background-image:radial-gradient(circle at 85% 20%,rgba(255,193,7,.14),transparent 45%),repeating-linear-gradient(135deg,rgba(255,193,7,.05) 0 2px,transparent 2px 18px)}
.kirinti{display:flex;align-items:center;flex-wrap:wrap;gap:10px;font-size:13px;margin-bottom:clamp(28px,4vw,44px)}
.kirinti a{display:inline-flex;align-items:center;gap:8px;text-decoration:none}
.kirinti .ikon{font-size:16px}
.mk-ust{display:flex;align-items:baseline;gap:12px;margin:0 0 14px;font-family:var(--display);font-weight:700;font-size:15px;letter-spacing:.08em;text-transform:uppercase;color:var(--muted-d)}
.mk-kod{font-size:26px;letter-spacing:0;color:var(--amber)}
.mk-hero h1{font-size:clamp(36px,4.6vw,64px);font-weight:800;max-width:980px;line-height:1.02}
.mk-ozet{margin:18px 0 0;max-width:780px;font-size:clamp(17px,1.6vw,21px);line-height:1.55;color:#ECE8E1}
.kunye{list-style:none;margin:26px 0 0;padding:0;display:flex;flex-wrap:wrap;gap:10px 22px;align-items:center;font-size:14px;color:var(--muted-d)}
.kunye li{display:inline-flex;align-items:center;gap:8px}
.kunye .ikon{font-size:18px;color:var(--amber)}
.kunye .etiket{font-size:12.5px;font-weight:600;color:#111;background:var(--amber);border-radius:99px;padding:3px 10px}

.mk-izgara{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:clamp(32px,5vw,72px);align-items:start}
@media (max-width:980px){.mk-izgara{grid-template-columns:minmax(0,1fr)}.yan{position:static}}

.kaynaklar{margin-top:48px;padding-top:28px;border-top:1px solid var(--line)}
.kaynaklar h2{font-size:clamp(24px,2.2vw,30px);scroll-margin-top:100px}
.kaynaklar ul{margin:14px 0 0;padding-left:20px;display:grid;gap:8px;font-size:15.5px;line-height:1.55;color:#3A3835}
.kaynaklar a{color:var(--text);text-decoration-color:var(--amber);text-underline-offset:3px}
.kaynaklar a .ikon{font-size:14px;vertical-align:-2px;color:var(--amber-ink)}
article :deep(.makale + .makale){margin-top:24px}

.yan{position:sticky;top:100px;display:grid;gap:16px}
.icindekiler{display:grid;gap:2px;max-height:calc(100vh - 380px);min-height:180px;overflow-y:auto;border-left:3px solid var(--line);padding-left:16px}
.icindekiler a{text-decoration:none;color:var(--muted);font-size:14.5px;line-height:1.4;padding:6px 0}
.icindekiler a:hover{color:var(--text)}
.pdf-indir{display:inline-flex;align-items:center;gap:8px;margin-top:22px;min-height:44px;padding:0 16px;border:1px solid var(--amber);border-radius:var(--r);color:#fff;text-decoration:none;font-weight:600;font-size:15px}
.pdf-indir .ikon{font-size:20px;color:var(--amber)}
.pdf-indir:hover{background:var(--amber);color:#111}
.pdf-indir:hover .ikon{color:#111}
.tum{display:flex;align-items:center;gap:10px;padding:14px 16px;border:1px solid var(--line);border-radius:var(--r);text-decoration:none;font-weight:600;font-size:15px}
.tum .ikon{font-size:20px;color:var(--amber-2)}
.tum:hover{border-color:var(--amber)}
.yan-kayit{background:var(--ink);color:#fff;border-radius:var(--r);padding:20px;display:grid;gap:14px}
.yan-kayit strong{font-family:var(--display);font-size:22px;line-height:1.1}

.diger-ust{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;margin-bottom:22px}
.diger-ust h2{font-size:clamp(28px,3vw,40px)}
.diger{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:20px}
.diger a{display:block;height:100%;overflow:hidden;text-decoration:none}
.diger a:hover{border-color:var(--amber)}
.diger img{width:100%;aspect-ratio:311/131;object-fit:cover}
.diger div{padding:14px 18px 18px}
.diger span{font:800 20px var(--display);color:var(--amber-ink)}
.diger h3{font-size:20px;line-height:1.12;margin:4px 0 0}
</style>
