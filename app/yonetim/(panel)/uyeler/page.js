import { uyeler } from "@/lib/db";
import { uyeKaydet, uyeKaldir } from "../../islemler";
import { Sil } from "../../Sil";

export const dynamic = "force-dynamic";

export default async function UyeYonetim({ searchParams }) {
  const liste = await uyeler();
  const sorgu = await searchParams;
  return (
    <>
      <h1>Üyeler</h1>
      <p className="soluk">Sadece ad görünür. Şehir boşsa yazılmaz. Okulun kendi sayfası açılmaz.</p>
      {sorgu.kaydedildi ? <p className="not">Kaydedildi.</p> : null}
      {sorgu.hata === "bos" ? <p className="not hata">Okul adı gerekli.</p> : null}
      <form action={uyeKaydet} className="iki">
        <div>
          <label htmlFor="ad">Okul adı</label>
          <input id="ad" name="ad" type="text" required />
        </div>
        <div>
          <label htmlFor="sehir">Şehir</label>
          <input id="sehir" name="sehir" type="text" />
        </div>
        <button type="submit">Ekle</button>
      </form>
      {liste.length === 0 ? (
        <p className="bos">Henüz okul yok.</p>
      ) : (
        <ul className="liste">
          {liste.map((uye) => (
            <li key={uye.id} className="satir">
              <span>
                {uye.ad}
                {uye.sehir ? <span className="sehir">, {uye.sehir}</span> : null}
              </span>
              <Sil action={uyeKaldir} id={uye.id} soru="Bu okul listeden çıksın mı?" />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
