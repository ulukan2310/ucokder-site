import { takipciler } from "@/lib/db";
import { gunSaatYaz } from "@/lib/yazi";
import { takipciKaldir } from "../../islemler";
import { Sil } from "../../Sil";

export const dynamic = "force-dynamic";

export default async function TakipciYonetim() {
  const liste = await takipciler();
  return (
    <>
      <h1>Takipçiler</h1>
      <p className="soluk">
        Pilot alımlarını ilk duymak için kayıt bırakanlar. Site kendiliğinden e-posta ya da SMS
        göndermez. Listeyi indirip duyuruyu kendi e-posta ya da SMS aracınla yaparsın.
      </p>
      {liste.length === 0 ? (
        <p className="bos">Henüz kayıt yok.</p>
      ) : (
        <>
          <a className="dugme ikincil" href="/yonetim/takipciler/indir">
            Listeyi indir ({liste.length} kişi)
          </a>
          <ul className="liste">
            {liste.map((kayit) => (
              <li key={kayit.id} className="satir arali">
                <span>
                  <span className="tarih">{gunSaatYaz(kayit.tarih)}</span>
                  {kayit.ad ? <strong>{kayit.ad} </strong> : null}
                  {kayit.eposta ? <a href={`mailto:${kayit.eposta}`}>{kayit.eposta}</a> : null}{" "}
                  {kayit.telefon ? <a href={`tel:${kayit.telefon}`}>{kayit.telefon}</a> : null}
                </span>
                <Sil action={takipciKaldir} id={kayit.id} soru="Bu kayıt silinsin mi?" />
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}
