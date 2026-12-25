// Vaka sayfalarının gövdesi (/vakalarla-ogren/<yol>): Oğuzhan YAVUZ'un "YGU Vaka NNN" PDF'lerinden birebir (25 Aralık 2026).
// Vaka başına bir dosya: data/vaka-icerik/NNN.json. Yeni vaka: dosyayı buraya ekle, data/vakalar.ts'de karta `yol` ver.
// Yalnız sayfada dinamik import edilir; tarayıcıya tüm vakalar gitmez.
import type { KonuBlok } from './konular'
import v001 from './vaka-icerik/001.json'
import v002 from './vaka-icerik/002.json'
import v008 from './vaka-icerik/008.json'

export type VakaIcerik = { bloklar: KonuBlok[]; kaynaklar: { metin: string; url?: string }[]; not: string }

export const VAKA_ICERIK = { '01': v001, '02': v002, '08': v008 } as unknown as Record<string, VakaIcerik>
