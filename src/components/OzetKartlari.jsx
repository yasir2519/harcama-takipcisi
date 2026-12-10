import { paraBicimi } from '../data/kategoriler'

export default function OzetKartlari({ harcamalar, secilenAy }) {
  const toplam = harcamalar.reduce((t, h) => t + h.tutar, 0)
  const gunSayisi = new Set(harcamalar.map((h) => h.tarih)).size
  const gunlukOrtalama = gunSayisi ? toplam / gunSayisi : 0
  const enBuyuk = harcamalar.reduce((max, h) => (h.tutar > (max?.tutar ?? 0) ? h : max), null)

  const kartlar = [
    { baslik: secilenAy ? 'Seçilen ayın toplamı' : 'Toplam harcama', deger: paraBicimi(toplam), vurgu: true },
    { baslik: 'Harcama sayısı', deger: harcamalar.length },
    { baslik: 'Harcama yapılan gün başına', deger: paraBicimi(gunlukOrtalama) },
    { baslik: 'En büyük harcama', deger: enBuyuk ? paraBicimi(enBuyuk.tutar) : '—', alt: enBuyuk?.aciklama },
  ]

  return (
    <section className="ozet" aria-label="Özet">
      {kartlar.map((k) => (
        <div key={k.baslik} className={`kart ozet-kart ${k.vurgu ? 'vurgulu' : ''}`}>
          <span className="ozet-baslik">{k.baslik}</span>
          <strong className="ozet-deger">{k.deger}</strong>
          {k.alt && <span className="ozet-alt">{k.alt}</span>}
        </div>
      ))}
    </section>
  )
}
