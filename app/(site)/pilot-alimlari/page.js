import { ilanlar } from "@/lib/db";
import { ilanSirala } from "@/lib/yazi";
import { Sayfa } from "../Sayfa";
import { Ilan } from "../Ilan";
import { TakipFormu } from "./TakipFormu";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Pilot alımları",
  description: "Havayollarının ve işletmelerin açık pilot alımları. Yenisi çıkınca ilk sen duy.",
};

export default async function PilotAlimlari() {
  const { acik, kapali } = ilanSirala(await ilanlar());
  return (
    <Sayfa
      genis
      baslik="Pilot alımları"
      giris="Havayollarının ve işletmelerin duyurduğu pilot alımları burada toplanır. Başvuru, ilanı veren kurumun kendi sayfasından yapılır."
    >
      <div className="alim-duzen">
        <div>
          <h2>Açık alımlar</h2>
          {acik.length === 0 ? (
            <p className="bos">Şu an açık alım yok. Takip kaydı bırak, yenisi çıkınca haber verelim.</p>
          ) : (
            <ul className="ilanlar">
              {acik.map((ilan) => (
                <Ilan key={ilan.id} ilan={ilan} />
              ))}
            </ul>
          )}
          {kapali.length > 0 ? (
            <>
              <h2 className="ara">Kapanan alımlar</h2>
              <ul className="ilanlar">
                {kapali.map((ilan) => (
                  <Ilan key={ilan.id} ilan={ilan} />
                ))}
              </ul>
            </>
          ) : null}
        </div>
        <aside className="takip" id="takip">
          <h2>Yeni alımı ilk sen duy</h2>
          <p>Kaydını bırak. Sayfaya yeni bir alım eklendiğinde sana haber verelim.</p>
          <TakipFormu />
        </aside>
      </div>
    </Sayfa>
  );
}
