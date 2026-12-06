import Link from "next/link";
import { ayarlar, haberler, ilanlar } from "@/lib/db";
import { ilanSirala, satirlar, tarihYaz } from "@/lib/yazi";
import { Ilan } from "./Ilan";
import { TakipFormu } from "./pilot-alimlari/TakipFormu";

export const dynamic = "force-dynamic";

const KIMLER = [
  {
    kim: "Okullar",
    ne: "Kurumsal üyelik için başvur. Ortak işlerde okulunun sözü olsun.",
    href: "/uyelik?tur=okul",
    dugme: "Okul olarak başvur",
    renk: "kirmizi",
  },
  {
    kim: "Öğretmenler ve yöneticiler",
    ne: "Başvurunu bırak. Toplantılardan ve ortak çalışmalardan haberin olsun.",
    href: "/uyelik?tur=ogretmen",
    dugme: "Bireysel başvur",
    renk: "yesil",
  },
  {
    kim: "Öğrenciler",
    ne: "Pilot alımlarını tek sayfadan izle. Yenisi çıkınca ilk sen duy.",
    href: "/pilot-alimlari",
    dugme: "Alımları takip et",
    renk: "mavi",
  },
];

const KARO = ["mavi", "kirmizi", "sari", "yesil"];

export default async function AnaSayfa() {
  const [site, tumIlanlar, tumHaberler] = await Promise.all([ayarlar(), ilanlar(), haberler()]);
  const maddeler = satirlar(site.isler);
  const acik = ilanSirala(tumIlanlar).acik.slice(0, 3);
  const sonHaberler = tumHaberler.slice(0, 3);
  return (
    <>
      <section className="kapak">
        <div className="pist-sahne" aria-hidden="true">
          <div className="pist" />
        </div>
        <div className="kapak-ic">
          <h1>Uçuş okullarının ortak sesi</h1>
          <p className="kapak-ad">{site.ad}</p>
          {site.kisa ? <p className="kapak-giris">{site.kisa}</p> : null}
          <div className="kapak-dugmeler">
            <Link href="/uyelik" className="dugme">
              Üyelik başvurusu yap
            </Link>
            <Link href="/pilot-alimlari" className="dugme cizgili">
              Pilot alımlarını gör
            </Link>
          </div>
        </div>
      </section>

      <section className="bolum gri">
        <div className="bolum-ic">
          <div className="orta-baslik">
            <h2>Pilot alımları</h2>
            <p>Havayollarının ve işletmelerin duyurduğu açık alımlar.</p>
          </div>
          {acik.length > 0 ? (
            <ul className="ilanlar uclu">
              {acik.map((ilan) => (
                <Ilan key={ilan.id} ilan={ilan} />
              ))}
            </ul>
          ) : (
            <p className="bos orta">
              Şu an açık alım yok. Takip kaydı bırakırsan yenisi çıkınca sana haber veririz.
            </p>
          )}
          <div className="bolum-alt">
            <Link href="/pilot-alimlari" className="dugme">
              Tüm alımlar
            </Link>
            <Link href="/pilot-alimlari#takip" className="ok-bag mavi">
              Yeni alımları takip et
            </Link>
          </div>
        </div>
      </section>

      <section className="bolum">
        <div className="bolum-ic">
          <div className="orta-baslik">
            <h2>Kimler için</h2>
            <p>Dernek okulları, okullarda çalışanları ve pilot adaylarını aynı yerde buluşturur.</p>
          </div>
          <div className="yarim">
            <ul className="kimler">
              {KIMLER.map((satir) => (
                <li key={satir.kim}>
                  <h3>{satir.kim}</h3>
                  <p>{satir.ne}</p>
                  <Link href={satir.href} className={`ok-bag ${satir.renk}`}>
                    {satir.dugme}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="koyu-kutu">
              <h3>Son duyurular</h3>
              {sonHaberler.length > 0 ? (
                <ul>
                  {sonHaberler.map((haber) => (
                    <li key={haber.id}>
                      <time dateTime={haber.tarih}>{tarihYaz(haber.tarih)}</time>
                      <Link href={`/haberler/${haber.id}`}>{haber.baslik}</Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p>Henüz duyuru yok.</p>
              )}
              <Link href="/haberler" className="ok-bag beyaz">
                Tüm haberler
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bolum kirmizi">
        <div className="bolum-ic cagri-serit">
          <div>
            <h2>Derneğe katıl</h2>
            <p>
              Okul adına da, öğretmen ya da yönetici olarak kendi adına da başvurabilirsin. Başvuruyu
              yönetim kurulu inceler.
            </p>
          </div>
          <Link href="/uyelik" className="dugme beyaz">
            Üyelik başvurusu yap
          </Link>
        </div>
      </section>

      {maddeler.length > 0 || site.misyon || site.vizyon ? (
        <section className="bolum koyu">
          <div className="bolum-ic">
            <div className="orta-baslik">
              <h2>Dernek ne yapar</h2>
            </div>
            {maddeler.length > 0 ? (
              <ul className="karolar">
                {maddeler.map((madde, sira) => (
                  <li key={madde} className={KARO[sira % KARO.length]}>
                    {madde}
                  </li>
                ))}
              </ul>
            ) : null}
            {site.misyon || site.vizyon ? (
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
            ) : null}
          </div>
        </section>
      ) : null}

      <section className="bolum">
        <div className="bolum-ic yarim">
          <div className="haberdar">
            <h2>Haberdar olun</h2>
            <p>
              Pilot alımlarını ilk duymak için kaydını bırak. Yeni bir alım eklendiğinde e-posta ya da
              telefonla haber veririz.
            </p>
          </div>
          <TakipFormu />
        </div>
      </section>
    </>
  );
}
