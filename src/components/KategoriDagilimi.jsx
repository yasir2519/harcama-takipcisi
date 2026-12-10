import { KATEGORILER, paraBicimi } from '../data/kategoriler'

// Kategorilere göre toplamları yatay çubuklarla gösterir
export default function KategoriDagilimi({ harcamalar }) {
  const toplam = harcamalar.reduce((t, h) => t + h.tutar, 0)
  const satirlar = KATEGORILER.map((k) => ({
    ...k,
    tutar: harcamalar.filter((h) => h.kategori === k.ad).reduce((t, h) => t + h.tutar, 0),
  }))
    .filter((k) => k.tutar > 0)
    .sort((a, b) => b.tutar - a.tutar)

  return (
    <section className="kart">
      <h2>Kategorilere göre</h2>
      {satirlar.length === 0 ? (
        <p className="bos">Gösterilecek harcama yok.</p>
      ) : (
        <ul className="dagilim">
          {satirlar.map((k) => {
            const yuzde = Math.round((k.tutar / toplam) * 100)
            return (
              <li key={k.ad}>
                <div className="dagilim-ust">
                  <span><span className="nokta" style={{ background: k.renk }} />{k.ad}</span>
                  <span>{paraBicimi(k.tutar)} · %{yuzde}</span>
                </div>
                <div className="cubuk-zemin">
                  <div className="cubuk" style={{ width: `${yuzde}%`, background: k.renk }} />
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
