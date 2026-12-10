import { kategoriRengi, paraBicimi, tarihBicimi } from '../data/kategoriler'

export default function HarcamaTablosu({ harcamalar, onSil }) {
  if (harcamalar.length === 0) {
    return <p className="bos">Bu filtreye uyan harcama yok.</p>
  }

  return (
    <div className="tablo-kap">
      <table>
        <thead>
          <tr>
            <th>Tarih</th>
            <th>Açıklama</th>
            <th>Kategori</th>
            <th className="sag">Tutar</th>
            <th aria-label="İşlemler" />
          </tr>
        </thead>
        <tbody>
          {harcamalar.map((h) => (
            <tr key={h.id}>
              <td className="soluk">{tarihBicimi(h.tarih)}</td>
              <td>{h.aciklama}</td>
              <td>
                <span className="rozet" style={{ background: kategoriRengi(h.kategori) }}>{h.kategori}</span>
              </td>
              <td className="sag tutar">{paraBicimi(h.tutar)}</td>
              <td className="sag">
                <button className="sil" onClick={() => onSil(h.id)} aria-label={`${h.aciklama} harcamasını sil`} title="Sil">
                  ✕
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
