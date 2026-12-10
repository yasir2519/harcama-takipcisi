import { useState } from 'react'
import { KATEGORILER, bugun } from '../data/kategoriler'

const BOS_FORM = { aciklama: '', tutar: '', kategori: 'Market', tarih: '' }

export default function HarcamaFormu({ onEkle }) {
  const [form, setForm] = useState({ ...BOS_FORM, tarih: bugun() })
  const [hata, setHata] = useState('')

  const degistir = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const gonder = (e) => {
    e.preventDefault()
    const tutar = Number(String(form.tutar).replace(',', '.'))

    if (!form.aciklama.trim()) return setHata('Lütfen bir açıklama yazın.')
    if (!tutar || tutar <= 0) return setHata('Tutar sıfırdan büyük bir sayı olmalı.')
    if (!form.tarih) return setHata('Lütfen bir tarih seçin.')

    onEkle({
      id: crypto.randomUUID(),
      aciklama: form.aciklama.trim(),
      tutar: Math.round(tutar * 100) / 100,
      kategori: form.kategori,
      tarih: form.tarih,
    })
    setForm({ ...BOS_FORM, kategori: form.kategori, tarih: form.tarih })
    setHata('')
  }

  return (
    <form className="kart form" onSubmit={gonder} noValidate>
      <h2>Yeni harcama</h2>

      <label>
        Açıklama
        <input name="aciklama" value={form.aciklama} onChange={degistir} placeholder="Örn. Market alışverişi" maxLength={60} />
      </label>

      <div className="form-satir">
        <label>
          Tutar (₺)
          <input name="tutar" value={form.tutar} onChange={degistir} placeholder="0,00" inputMode="decimal" />
        </label>
        <label>
          Tarih
          <input type="date" name="tarih" value={form.tarih} onChange={degistir} />
        </label>
      </div>

      <label>
        Kategori
        <select name="kategori" value={form.kategori} onChange={degistir}>
          {KATEGORILER.map((k) => (
            <option key={k.ad} value={k.ad}>{k.ad}</option>
          ))}
        </select>
      </label>

      {hata && <p className="hata" role="alert">{hata}</p>}

      <button type="submit" className="buton birincil">+ Harcama ekle</button>
    </form>
  )
}
