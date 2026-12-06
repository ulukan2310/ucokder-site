import { ayarlar } from "@/lib/db";
import { Sayfa } from "../Sayfa";

export const dynamic = "force-dynamic";

export const metadata = { title: "İletişim" };

export default async function Iletisim() {
  const site = await ayarlar();
  return (
    <Sayfa baslik="İletişim">
      <dl className="iletisim">
        {site.adres ? (
          <div>
            <dt>Adres</dt>
            <dd className="adres">{site.adres}</dd>
          </div>
        ) : null}
        {site.telefon ? (
          <div>
            <dt>Telefon</dt>
            <dd>
              <a href={`tel:${site.telefon.replace(/\s/g, "")}`}>{site.telefon}</a>
            </dd>
          </div>
        ) : null}
        {site.eposta ? (
          <div>
            <dt>E-posta</dt>
            <dd>
              <a href={`mailto:${site.eposta}`}>{site.eposta}</a>
            </dd>
          </div>
        ) : null}
      </dl>
    </Sayfa>
  );
}
