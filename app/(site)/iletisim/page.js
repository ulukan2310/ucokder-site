import { ayarlar } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function Iletisim() {
  const site = await ayarlar();
  return (
    <>
      <h1>İletişim</h1>
      <div className="iletisim">
        {site.adres ? <address className="adres">{site.adres}</address> : null}
        {site.telefon ? (
          <p>
            Telefon: <a href={`tel:${site.telefon.replace(/\s/g, "")}`}>{site.telefon}</a>
          </p>
        ) : null}
        {site.eposta ? (
          <p>
            E-posta: <a href={`mailto:${site.eposta}`}>{site.eposta}</a>
          </p>
        ) : null}
      </div>
    </>
  );
}
