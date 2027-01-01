// Vaka sayfalarının gövdesi (/vakalarla-ogren/<yol>): Oğuzhan YAVUZ'un "YGU Vaka NNN" PDF'lerinden birebir (25 Aralık 2026).
// Vaka başına bir dosya: data/vaka-icerik/NNN.json. Yeni vaka: dosyayı buraya ekle, data/vakalar.ts'de karta `yol` ver.
// Yalnız sayfada dinamik import edilir; tarayıcıya tüm vakalar gitmez.
import type { KonuBlok } from './konular'
import v001 from './vaka-icerik/001.json'
import v002 from './vaka-icerik/002.json'
import v003 from './vaka-icerik/003.json'
import v004 from './vaka-icerik/004.json'
import v005 from './vaka-icerik/005.json'
import v006 from './vaka-icerik/006.json'
import v007 from './vaka-icerik/007.json'
import v008 from './vaka-icerik/008.json'
import v009 from './vaka-icerik/009.json'
import v010 from './vaka-icerik/010.json'
import v011 from './vaka-icerik/011.json'
import v012 from './vaka-icerik/012.json'
import v013 from './vaka-icerik/013.json'
import v014 from './vaka-icerik/014.json'
import v015 from './vaka-icerik/015.json'
import v016 from './vaka-icerik/016.json'
import v017 from './vaka-icerik/017.json'
import v018 from './vaka-icerik/018.json'
import v019 from './vaka-icerik/019.json'
import v020 from './vaka-icerik/020.json'
import v021 from './vaka-icerik/021.json'
import v022 from './vaka-icerik/022.json'
import v023 from './vaka-icerik/023.json'
import v024 from './vaka-icerik/024.json'
import v025 from './vaka-icerik/025.json'

export type VakaIcerik = { bloklar: KonuBlok[]; kaynaklar: { metin: string; url?: string }[]; not: string }

export const VAKA_ICERIK = { '01': v001, '02': v002, '03': v003, '04': v004, '05': v005, '06': v006, '07': v007, '08': v008, '09': v009, '10': v010, '11': v011, '12': v012, '13': v013, '14': v014, '15': v015, '16': v016, '17': v017, '18': v018, '19': v019, '20': v020, '21': v021, '22': v022, '23': v023, '24': v024, '25': v025 } as unknown as Record<string, VakaIcerik>
