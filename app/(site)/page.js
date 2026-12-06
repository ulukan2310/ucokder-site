import Link from "next/link";
import { ayarlar, haberler, ilanlar } from "@/lib/db";
import { ilanSirala, satirlar, tarihYaz } from "@/lib/yazi";
import { Ilan } from "./Ilan";

export const dynamic = "force-dynamic";

const KIMLER = [
  {
    kim: "Okullar",
    ne: "Kurumsal üyelik için başvur. Ortak işlerde okulunun sözü olsun.",
    href: "/uyelik?tur=okul",
    dugme: "Okul olarak başvur",
  },
  {
    kim: "Öğretmenler ve yöneticiler",
    ne: "Başvurunu bırak. Toplantılardan ve ortak çalışmalardan haberin olsun.",
    href: "/uyelik?tur=ogretmen",
    dugme: "Bireysel başvur",
  },
  {
    kim: "Öğrenciler",
    ne: "Pilot alımlarını tek sayfadan izle. Yenisi çıkınca ilk sen duy.",
    href: "/pilot-alimlari",
    dugme: "Alımları takip et",
  },
];

export default async function AnaSayfa() {
  const [site, tumIlanlar, tumHaberler] = await Promise.all([ayarlar(), ilanlar(), haberler()]);
  const maddeler = satirlar(site.isler);
  const acik = ilanSirala(tumIlanlar).acik.slice(0, 3);
  const sonHaberler = tumHaberler.slice(0, 3);
  return (
    <>
      <section className="kapak">
        <div className="kapak-ic">
          <h1>Uçuş okullarının ortak sesi</h1>
          <p className="kapak-ad">{site.ad}</p>
          {site.kisa ? <p className="kapak-giris">{site.kisa}</p> : null}
          <div className="kapak-dugmeler">
            <Link href="/uyelik" className="dugme sari">
              Üyelik başvurusu yap
            </Link>
            <Link href="/pilot-alimlari" className="dugme cizgili">
              Pilot alımlarını gör
            </Link>
          </div>
        </div>
        <div className="pist-sahne" aria-hidden="true">
          <div className="pist" />
        </div>
      </section>

      <section className="bolum">
        <div className="bolum-ic">
          <h2>Kimler için</h2>
          <ul className="kimler">
            {KIMLER.map((satir) => (
              <li key={satir.kim}>
                <h3>{satir.kim}</h3>
                <p>{satir.ne}</p>
                <Link href={satir.href} className="dugme ikincil kucuk">
                  {satir.dugme}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bolum koyu">
        <div className="bolum-ic">
          <div className="bolum-bas">
            <h2>Açık pilot alımları</h2>
            <Link href="/pilot-alimlari">Tüm alımlar ve takip kaydı</Link>
          </div>
          {acik.length > 0 ? (
            <ul className="ilanlar">
              {acik.map((ilan) => (
                <Ilan key={ilan.id} ilan={ilan} />
              ))}
            </ul>
          ) : (
            <p className="bos">
              Şu an açık alım yok. Takip kaydı bırakırsan yenisi çıkınca sana haber veririz.
            </p>
          )}
        </div>
      </section>

      {maddeler.length > 0 || site.misyon || site.vizyon ? (
        <section className="bolum">
          <div className="bolum-ic ikili">
            {maddeler.length > 0 ? (
              <div>
                <h2>Dernek ne yapar</h2>
                <ul className="maddeler">
                  {maddeler.map((madde) => (
                    <li key={madde}>{madde}</li>
                  ))}
                </ul>
              </div>
            ) : null}
            <div className="amac">
              {site.misyon ? (
                <div>
                  <h3>Misyon</h3>
                  <p>{site.misyon}</p>
                </div>
              ) : null}
              {site.vizyon ? (
                <div>
                  <h3>Vizyon</h3>
                  <p>{site.vizyon}</p>
                </div>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}

      {sonHaberler.length > 0 ? (
        <section className="bolum acik">
          <div className="bolum-ic">
            <div className="bolum-bas">
              <h2>Son haberler</h2>
              <Link href="/haberler">Tüm haberler</Link>
            </div>
            <ul className="haberler">
              {sonHaberler.map((haber) => (
                <li key={haber.id}>
                  <time dateTime={haber.tarih}>{tarihYaz(haber.tarih)}</time>
                  <Link href={`/haberler/${haber.id}`}>{haber.baslik}</Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
    </>
  );
}
