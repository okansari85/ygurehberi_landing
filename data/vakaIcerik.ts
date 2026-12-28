// Vaka sayfalarının gövdesi (/vakalarla-ogren/<yol>): Oğuzhan YAVUZ'un "YGU Vaka NNN" PDF'lerinden birebir (25 Aralık 2026).
// Vaka başına bir dosya: data/vaka-icerik/NNN.json. Yeni vaka: dosyayı buraya ekle, data/vakalar.ts'de karta `yol` ver.
// Yalnız sayfada dinamik import edilir; tarayıcıya tüm vakalar gitmez.
import type { KonuBlok } from './konular'
import v001 from './vaka-icerik/001.json'
import v002 from './vaka-icerik/002.json'
import v003 from './vaka-icerik/003.json'
import v004 from './vaka-icerik/004.json'
import v005 from './vaka-icerik/005.json'
import v007 from './vaka-icerik/007.json'
import v008 from './vaka-icerik/008.json'
import v009 from './vaka-icerik/009.json'
import v010 from './vaka-icerik/010.json'
import v011 from './vaka-icerik/011.json'
import v012 from './vaka-icerik/012.json'
import v013 from './vaka-icerik/013.json'
import v014 from './vaka-icerik/014.json'
import v015 from './vaka-icerik/015.json'

export type VakaIcerik = { bloklar: KonuBlok[]; kaynaklar: { metin: string; url?: string }[]; not: string }

export const VAKA_ICERIK = { '01': v001, '02': v002, '03': v003, '04': v004, '05': v005, '07': v007, '08': v008, '09': v009, '10': v010, '11': v011, '12': v012, '13': v013, '14': v014, '15': v015 } as unknown as Record<string, VakaIcerik>
