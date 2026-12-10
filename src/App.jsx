import { useMemo, useState } from 'react'
import { useLocalStorage } from './hooks/useLocalStorage'
import { KATEGORILER, ornekHarcamalar } from './data/kategoriler'
import HarcamaFormu from './components/HarcamaFormu'
import OzetKartlari from './components/OzetKartlari'
import KategoriDagilimi from './components/KategoriDagilimi'
import HarcamaTablosu from './components/HarcamaTablosu'

// "2026-12" -> "Aralık 2026"
const ayAdi = (ay) =>
  new Date(ay + '-01T00:00:00').toLocaleDateString('tr-TR', { month: 'long', year: 'numeric' })

export default function App() {
  const [harcamalar, setHarcamalar] = useLocalStorage('harcamalar', [])
  const [kategoriFiltresi, setKategoriFiltresi] = useState('Tümü')
  const [ayFiltresi, setAyFiltresi] = useState('')
  const [arama, setArama] = useState('')

  const ekle = (yeni) => setHarcamalar((onceki) => [yeni, ...onceki])
  const sil = (id) => setHarcamalar((onceki) => onceki.filter((h) => h.id !== id))
  const tumunuSil = () => {
    if (window.confirm('Tüm harcamalar silinsin mi? Bu işlem geri alınamaz.')) setHarcamalar([])
  }

  // Verideki ayların listesi (filtre menüsü için), en yeni ay önce
  const aylar = useMemo(
    () => [...new Set(harcamalar.map((h) => h.tarih.slice(0, 7)))].sort().reverse(),
    [harcamalar],
  )

  // Ay filtresi özet kartlarını ve kategori dağılımını da etkiler
  const aySecili = useMemo(
    () => harcamalar.filter((h) => !ayFiltresi || h.tarih.startsWith(ayFiltresi)),
    [harcamalar, ayFiltresi],
  )

  // Tablo için kategori ve arama filtresi de uygulanır, tarihe göre yeniden eskiye sıralanır
  const tablodakiler = useMemo(() => {
    const aranan = arama.trim().toLocaleLowerCase('tr-TR')
    return aySecili
      .filter((h) => kategoriFiltresi === 'Tümü' || h.kategori === kategoriFiltresi)
      .filter((h) => !aranan || h.aciklama.toLocaleLowerCase('tr-TR').includes(aranan))
      .sort((a, b) => b.tarih.localeCompare(a.tarih))
  }, [aySecili, kategoriFiltresi, arama])

  return (
    <div className="sayfa">
      <header className="ust">
        <div>
          <h1>Harcama Takipçisi</h1>
          <p className="alt-baslik">Harcamalarını kaydet, paranın nereye gittiğini gör.</p>
        </div>
        <label className="ay-sec">
          Dönem
          <select value={ayFiltresi} onChange={(e) => setAyFiltresi(e.target.value)}>
            <option value="">Tüm zamanlar</option>
            {aylar.map((ay) => (
              <option key={ay} value={ay}>{ayAdi(ay)}</option>
            ))}
          </select>
        </label>
      </header>

      <OzetKartlari harcamalar={aySecili} secilenAy={ayFiltresi} />

      <div className="izgara">
        <div className="sol-kolon">
          <HarcamaFormu onEkle={ekle} />
          <KategoriDagilimi harcamalar={aySecili} />
        </div>

        <section className="kart">
          <div className="liste-ust">
            <h2>Harcamalar</h2>
            <div className="filtreler">
              <input
                type="search"
                placeholder="Ara…"
                value={arama}
                onChange={(e) => setArama(e.target.value)}
                aria-label="Açıklamada ara"
              />
              <select value={kategoriFiltresi} onChange={(e) => setKategoriFiltresi(e.target.value)} aria-label="Kategori filtresi">
                <option>Tümü</option>
                {KATEGORILER.map((k) => (
                  <option key={k.ad}>{k.ad}</option>
                ))}
              </select>
            </div>
          </div>

          {harcamalar.length === 0 ? (
            <div className="karsilama">
              <p>Henüz harcama yok. Soldaki formdan ilk harcamanı ekle ya da uygulamayı örnek verilerle dene.</p>
              <button className="buton" onClick={() => setHarcamalar(ornekHarcamalar())}>Örnek veri yükle</button>
            </div>
          ) : (
            <>
              <HarcamaTablosu harcamalar={tablodakiler} onSil={sil} />
              <button className="buton tehlike" onClick={tumunuSil}>Tümünü sil</button>
            </>
          )}
        </section>
      </div>

      <footer className="alt">Veriler yalnızca bu tarayıcıda (LocalStorage) saklanır.</footer>
    </div>
  )
}
