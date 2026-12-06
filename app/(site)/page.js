import { ayarlar } from "@/lib/db";
import { satirlar } from "@/lib/yazi";

export const dynamic = "force-dynamic";

export default async function AnaSayfa() {
  const site = await ayarlar();
  const maddeler = satirlar(site.isler);
  return (
    <>
      <h1>{site.ad}</h1>
      {site.kisa ? <p className="giris">{site.kisa}</p> : null}
      {maddeler.length > 0 ? (
        <section className="blok">
          <h2>Ne iş yapar</h2>
          <ul className="maddeler">
            {maddeler.map((madde) => (
              <li key={madde}>{madde}</li>
            ))}
          </ul>
        </section>
      ) : null}
      {site.misyon ? (
        <section className="blok">
          <h2>Misyon</h2>
          <p>{site.misyon}</p>
        </section>
      ) : null}
      {site.vizyon ? (
        <section className="blok">
          <h2>Vizyon</h2>
          <p>{site.vizyon}</p>
        </section>
      ) : null}
    </>
  );
}
