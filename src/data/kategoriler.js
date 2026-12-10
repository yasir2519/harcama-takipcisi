// Her kategorinin adı ve rozet rengi
export const KATEGORILER = [
  { ad: 'Market', renk: '#2e7d32' },
  { ad: 'Ulaşım', renk: '#1565c0' },
  { ad: 'Faturalar', renk: '#c62828' },
  { ad: 'Yeme-İçme', renk: '#ef6c00' },
  { ad: 'Eğlence', renk: '#6a1b9a' },
  { ad: 'Sağlık', renk: '#00838f' },
  { ad: 'Eğitim', renk: '#4e342e' },
  { ad: 'Diğer', renk: '#546e7a' },
]

export const kategoriRengi = (ad) =>
  KATEGORILER.find((k) => k.ad === ad)?.renk ?? '#546e7a'

// Tutarları Türk lirası biçiminde göster: 1.234,50 ₺
export const paraBicimi = (tutar) =>
  new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(tutar)

// "2026-12-10" -> "10 Ara 2026"
export const tarihBicimi = (tarih) =>
  new Date(tarih + 'T00:00:00').toLocaleDateString('tr-TR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })

export const bugun = () => {
  const d = new Date()
  const ay = String(d.getMonth() + 1).padStart(2, '0')
  const gun = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${ay}-${gun}`
}

// İlk açılışta denemek için örnek harcamalar (bu ayın tarihleriyle)
export const ornekHarcamalar = () => {
  const d = new Date()
  const ay = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
  const gun = (g) => `${ay}-${String(Math.min(g, d.getDate())).padStart(2, '0')}`
  return [
    { aciklama: 'Haftalık market alışverişi', tutar: 1250.4, kategori: 'Market', tarih: gun(1) },
    { aciklama: 'İstanbulkart dolum', tutar: 500, kategori: 'Ulaşım', tarih: gun(2) },
    { aciklama: 'Elektrik faturası', tutar: 860.75, kategori: 'Faturalar', tarih: gun(3) },
    { aciklama: 'Arkadaşlarla akşam yemeği', tutar: 1100, kategori: 'Yeme-İçme', tarih: gun(5) },
    { aciklama: 'Sinema bileti', tutar: 320, kategori: 'Eğlence', tarih: gun(6) },
    { aciklama: 'Online kurs', tutar: 750, kategori: 'Eğitim', tarih: gun(8) },
  ].map((h, i) => ({ ...h, id: `ornek-${Date.now()}-${i}` }))
}
