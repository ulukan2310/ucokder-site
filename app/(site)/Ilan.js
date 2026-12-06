import { ilanAcik, tarihYaz } from "@/lib/yazi";

export function Ilan({ ilan }) {
  const acik = ilanAcik(ilan);
  return (
    <li className={acik ? "ilan" : "ilan kapali"}>
      <span className="ilan-durum">{acik ? "Açık" : "Kapandı"}</span>
      <div className="ilan-ana">
        <h3>{ilan.kurum}</h3>
        <p className="ilan-pozisyon">{ilan.pozisyon}</p>
        {ilan.ayrinti ? <p className="ilan-ayrinti">{ilan.ayrinti}</p> : null}
      </div>
      <div className="ilan-yan">
        <p className="ilan-son">
          {ilan.son ? (
            <>
              Son başvuru
              <time dateTime={ilan.son}>{tarihYaz(ilan.son)}</time>
            </>
          ) : (
            "Son başvuru günü açıklanmadı"
          )}
        </p>
        {ilan.baglanti && acik ? (
          <a className="dugme kucuk" href={ilan.baglanti} target="_blank" rel="noopener noreferrer nofollow">
            İlana git
          </a>
        ) : null}
      </div>
    </li>
  );
}
