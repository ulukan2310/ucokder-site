import Link from "next/link";
import { uyeler } from "@/lib/db";
import { Sayfa } from "../Sayfa";

export const dynamic = "force-dynamic";

export const metadata = { title: "Üyeler" };

export default async function Uyeler() {
  const liste = await uyeler();
  return (
    <Sayfa baslik="Üyeler" giris="Derneğin üyesi olan uçuş okulları ve eğitim kurumları.">
      {liste.length === 0 ? (
        <p className="bos">Liste henüz yazılmadı.</p>
      ) : (
        <ul className="uyeler">
          {liste.map((uye) => (
            <li key={uye.id}>
              <span>{uye.ad}</span>
              {uye.sehir ? <span className="sehir">{uye.sehir}</span> : null}
            </li>
          ))}
        </ul>
      )}
      <p className="cagri">
        Okulun listede yok mu? <Link href="/uyelik?tur=okul">Üyelik başvurusu yap</Link>
      </p>
    </Sayfa>
  );
}
