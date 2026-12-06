import { basvurular } from "@/lib/db";
import { gunSaatYaz } from "@/lib/yazi";
import { basvuruKaldir } from "../../islemler";
import { Sil } from "../../Sil";

export const dynamic = "force-dynamic";

const TUR = { okul: "Okul ya da kurum", ogretmen: "Öğretmen", yonetici: "Yönetici" };

export default async function BasvuruYonetim() {
  const liste = await basvurular();
  return (
    <>
      <h1>Üyelik başvuruları</h1>
      <p className="soluk">
        Sitedeki üyelik formundan gelen başvurular. Sadece yönetim görür. İşi biten başvuruyu
        silebilirsin.
      </p>
      {liste.length === 0 ? (
        <p className="bos">Henüz başvuru gelmedi.</p>
      ) : (
        <ul className="liste">
          {liste.map((kayit) => (
            <li key={kayit.id}>
              <span className="tarih">
                {gunSaatYaz(kayit.tarih)}, {TUR[kayit.tur] || kayit.tur}
              </span>
              <div>
                <strong>{kayit.kurum}</strong>
                {kayit.sehir ? <span className="sehir">, {kayit.sehir}</span> : null}
              </div>
              <div>
                {kayit.ad}
                {kayit.unvan ? <span className="sehir">, {kayit.unvan}</span> : null}
              </div>
              <div>
                <a href={`mailto:${kayit.eposta}`}>{kayit.eposta}</a>
                {kayit.telefon ? (
                  <>
                    {" "}
                    <a href={`tel:${kayit.telefon}`}>{kayit.telefon}</a>
                  </>
                ) : null}
              </div>
              {kayit.mesaj ? <p className="metin alinti">{kayit.mesaj}</p> : null}
              <div className="satir">
                <Sil action={basvuruKaldir} id={kayit.id} soru="Bu başvuru silinsin mi?" />
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
