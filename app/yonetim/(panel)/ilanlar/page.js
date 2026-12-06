import Link from "next/link";
import { ilanlar, takipciler } from "@/lib/db";
import { ilanAcik, tarihYaz } from "@/lib/yazi";
import { ilanKaydet, ilanKaldir } from "../../islemler";
import { ILAN_HATA, IlanAlanlari } from "../../IlanAlanlari";
import { Sil } from "../../Sil";

export const dynamic = "force-dynamic";

export default async function IlanYonetim({ searchParams }) {
  const [liste, takip] = await Promise.all([ilanlar(), takipciler()]);
  const sorgu = await searchParams;
  return (
    <>
      <h1>Pilot alımları</h1>
      <p className="soluk">
        Buraya eklediğin alım sitedeki Pilot alımları sayfasında görünür.{" "}
        <Link href="/yonetim/takipciler">{takip.length} kişi</Link> yeni alımları takip ediyor. Site
        onlara kendiliğinden mesaj göndermez; duyuruyu listeden sen yaparsın.
      </p>
      {sorgu.kaydedildi ? <p className="not">Kaydedildi.</p> : null}
      {sorgu.hata ? <p className="not hata">{ILAN_HATA[sorgu.hata] || "Kaydedilemedi."}</p> : null}
      <form action={ilanKaydet} className="kutu">
        <h2>Yeni alım</h2>
        <IlanAlanlari />
        <button type="submit">Ekle</button>
      </form>
      {liste.length === 0 ? (
        <p className="bos">Henüz alım eklenmedi.</p>
      ) : (
        <ul className="liste">
          {liste.map((ilan) => (
            <li key={ilan.id}>
              <span className="tarih">
                {ilanAcik(ilan) ? "Açık" : "Kapandı"}
                {ilan.son ? `, son başvuru ${tarihYaz(ilan.son)}` : ""}
              </span>
              <div>
                <strong>{ilan.kurum}</strong>, {ilan.pozisyon}
              </div>
              <div className="satir">
                <Link href={`/yonetim/ilanlar/${ilan.id}`}>Düzelt</Link>
                <Sil action={ilanKaldir} id={ilan.id} soru="Bu alım silinsin mi?" />
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
