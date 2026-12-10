import { useEffect, useState } from 'react'

// useState gibi çalışır ama değeri tarayıcının LocalStorage alanında saklar.
// Sayfa yenilense bile veriler kaybolmaz.
export function useLocalStorage(anahtar, baslangicDegeri) {
  const [deger, setDeger] = useState(() => {
    try {
      const kayitli = localStorage.getItem(anahtar)
      return kayitli !== null ? JSON.parse(kayitli) : baslangicDegeri
    } catch {
      return baslangicDegeri
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(anahtar, JSON.stringify(deger))
    } catch {
      // Gizli sekme vb. durumlarda LocalStorage kapalı olabilir; uygulama yine çalışır.
    }
  }, [anahtar, deger])

  return [deger, setDeger]
}
