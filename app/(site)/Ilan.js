import { ilanAcik, tarihYaz } from "@/lib/yazi";

export function Ilan({ ilan }) {
  const acik = ilanAcik(ilan);
  return (
    <li className={acik ? "ilan" : "ilan kapali"}>
      <div className="ilan-ust">
        <span className="rozet">{acik ? "Açık" : "Kapandı"}</span>
        <span className="ilan-son">
          {ilan.son ? (
            <>
              Son başvuru <time dateTime={ilan.son}>{tarihYaz(ilan.son)}</time>
            </>
          ) : (
            "Son başvuru günü açıklanmadı"
          )}
        </span>
      </div>
      <h3>{ilan.kurum}</h3>
      <p className="ilan-pozisyon">{ilan.pozisyon}</p>
      {ilan.ayrinti ? <p className="ilan-ayrinti">{ilan.ayrinti}</p> : null}
      {ilan.baglanti && acik ? (
        <a className="ok-bag" href={ilan.baglanti} target="_blank" rel="noopener noreferrer nofollow">
          İlana git
        </a>
      ) : null}
    </li>
  );
}
