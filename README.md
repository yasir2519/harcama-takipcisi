# Harcama Takipçisi

Günlük harcamalarını kategoriye göre kaydedip aylık toplamlarını ve kategori dağılımını gösteren bir web uygulaması. React ve Vite ile geliştirildi. Veriler tarayıcının LocalStorage alanında saklanır; sunucu ya da hesap gerekmez.

**Canlı demo:** https://famous-biscuit-9d5b3a.netlify.app/ (yedek: https://yasir2519.github.io/harcama-takipcisi/)

![Uygulama ekran görüntüsü](docs/ekran-goruntusu.png)

## Özellikler

- Açıklama, tutar, kategori ve tarih ile harcama ekleme (boş ya da geçersiz girişlerde uyarı verir)
- Kategorilere göre renkli rozetler (Market, Ulaşım, Faturalar, Yeme-İçme, Eğlence, Sağlık, Eğitim, Diğer)
- Özet kartları: toplam harcama, harcama sayısı, harcama yapılan gün başına ortalama, en büyük harcama
- Kategori dağılımı: her kategorinin tutarı ve yüzdesi çubuklarla
- Döneme (aya), kategoriye ve açıklamaya göre filtreleme / arama
- Harcama silme ve tümünü temizleme
- Sayfa yenilense de veriler kaybolmaz (LocalStorage)
- İlk açılışta "Örnek veri yükle" ile hemen deneme
- Mobil uyumlu tasarım

## Kullanılan teknolojiler

| Teknoloji | Kullanım amacı |
| --- | --- |
| React 19 | Bileşen tabanlı arayüz, `useState`, `useMemo`, `useEffect` |
| Vite | Geliştirme sunucusu ve derleme |
| Saf CSS | Tasarım (CSS değişkenleri, Grid, Flexbox, media query) |
| LocalStorage | Verilerin tarayıcıda saklanması |
| Intl API | Türk lirası ve Türkçe tarih biçimi |
| Netlify | Yayına alma |

## Kurulum

Bilgisayarında [Node.js](https://nodejs.org) (18 veya üzeri) kurulu olmalı.

```bash
git clone https://github.com/yasir2519/harcama-takipcisi.git
cd harcama-takipcisi
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` adresini aç.

Yayın için derleme: `npm run build` (çıktı `dist/` klasörüne yazılır).

## Proje yapısı

```
src/
├── App.jsx                     # Ana sayfa: durum yönetimi ve filtreler
├── main.jsx                    # Uygulamanın giriş noktası
├── index.css                   # Tüm stiller
├── hooks/
│   └── useLocalStorage.js      # useState + LocalStorage kaydı yapan özel hook
├── data/
│   └── kategoriler.js          # Kategoriler, renkler, para/tarih biçimleri, örnek veri
└── components/
    ├── HarcamaFormu.jsx        # Yeni harcama formu ve doğrulama
    ├── OzetKartlari.jsx        # Üstteki 4 özet kartı
    ├── KategoriDagilimi.jsx    # Kategori çubukları
    └── HarcamaTablosu.jsx      # Harcama listesi ve silme
```

## Yapay zeka kullanımı

Geliştirme sürecinde yapay zeka asistanı olarak **Claude** kullanıldı.

| Aşama | Yapay zekanın katkısı | Benim yaptığım |
| --- | --- | --- |
| Planlama | Fikri ekranlara (form, özet kartları, dağılım, liste) ve veri modeline (`id, aciklama, tutar, kategori, tarih`) ayırdı | Hangi özelliklerin olacağına karar verdim |
| Bileşen üretimi | Form, tablo, özet kartları ve LocalStorage hook'unun ilk kodlarını yazdı | Kodu okuyup her bileşenin ne yaptığını anladım, test ettim |
| Hata ayıklama | Mobilde sayfanın yatay taştığını ve tarih alanının formdan dışarı çıktığını tespit edip CSS Grid'de `minmax(0, 1fr)` ve `min-width: 0` ile düzeltti | Düzeltmeyi farklı ekran boyutlarında kontrol ettim |
| Stil önerisi | Renk paleti, kategori rozet renkleri ve mobil düzen önerdi | — |
| Dokümantasyon | Bu README'nin taslağını hazırladı | Taslağı düzenledim |

Örnek istemler:

> "React ve Vite ile harcama takip uygulaması yap. Harcama ekleme formu ve altında harcama tablosu olsun. Kategorilere renkli rozetler ver, üstte toplam tutarı gösteren bir özet kartı olsun. Veriler LocalStorage'da saklansın."

> "Mobilde sayfa yana kayıyor ve tarih kutusu formun dışına taşıyor, nedenini açıkla ve düzelt."

**Öğrendiklerim:** Yapay zekanın ürettiği kod ilk seferde her zaman doğru olmuyor; örneğin ilk sürümde mobil düzen bozuktu. Kodu çalıştırıp farklı ekranlarda denemek ve sorunu net tarif etmek gerekiyor.

## Lisans

MIT
