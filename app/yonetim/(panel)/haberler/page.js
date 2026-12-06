import Link from "next/link";
import { haberler } from "@/lib/db";
import { tarihYaz } from "@/lib/yazi";
import { haberKaydet, haberKaldir } from "../../islemler";
import { Sil } from "../../Sil";

export const dynamic = "force-dynamic";

export default async function HaberYonetim({ searchParams }) {
  const liste = await haberler();
  const sorgu = await searchParams;
  return (
    <>
      <h1>Haberler</h1>
      {sorgu.kaydedildi ? <p className="not">Kaydedildi.</p> : null}
      {sorgu.hata === "bos" ? <p className="not hata">Başlık ve yazı gerekli.</p> : null}
      <form action={haberKaydet} className="kutu">
        <h2>Yeni duyuru</h2>
        <label htmlFor="baslik">Başlık</label>
        <input id="baslik" name="baslik" type="text" required />
        <label htmlFor="metin">Yazı</label>
        <textarea id="metin" name="metin" required />
        <button type="submit">Ekle</button>
      </form>
      {liste.length === 0 ? (
        <p className="bos">Henüz duyuru yok.</p>
      ) : (
        <ul className="liste">
          {liste.map((haber) => (
            <li key={haber.id}>
              <time className="tarih">{tarihYaz(haber.tarih)}</time>
              <div>{haber.baslik}</div>
              <div className="satir">
                <Link href={`/yonetim/haberler/${haber.id}`}>Düzelt</Link>
                <Sil action={haberKaldir} id={haber.id} soru="Bu duyuru silinsin mi?" />
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
