import { evraklar } from "@/lib/db";
import { tarihYaz } from "@/lib/yazi";
import { evrakKaldir, evrakYukle } from "../../islemler";
import { Sil } from "../../Sil";

export const dynamic = "force-dynamic";

const HATA = {
  bos: "Dosya seçilmedi.",
  buyuk: "Dosya 15 MB'den büyük.",
  tur: "Bu dosya türü eklenemez. PDF, Word, Excel veya resim olur.",
};

export default async function EvrakYonetim({ searchParams }) {
  const liste = await evraklar();
  const sorgu = await searchParams;
  return (
    <>
      <h1>Evrak</h1>
      <p className="soluk">Buradaki dosyaları sadece yönetim görür. Sitede yayınlanmaz.</p>
      {sorgu.kaydedildi ? <p className="not">Kaydedildi.</p> : null}
      {sorgu.hata ? <p className="not hata">{HATA[sorgu.hata] || "Eklenemedi."}</p> : null}
      <form action={evrakYukle}>
        <label htmlFor="dosya">Dosya</label>
        <input id="dosya" name="dosya" type="file" required />
        <button type="submit">Yükle</button>
      </form>
      {liste.length === 0 ? (
        <p className="bos">Henüz evrak yok.</p>
      ) : (
        <ul className="liste">
          {liste.map((evrak) => (
            <li key={evrak.id}>
              <time className="tarih">{tarihYaz(evrak.yukleme)}</time>
              <a href={`/yonetim/evrak/${evrak.id}`}>{evrak.ad}</a>
              <div className="satir">
                <Sil action={evrakKaldir} id={evrak.id} soru="Bu evrak silinsin mi?" />
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
