import { uyeler } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function Uyeler() {
  const liste = await uyeler();
  return (
    <>
      <h1>Üyeler</h1>
      <p className="giris">Derneğin üyesi olan uçuş okulları ve eğitim kurumları.</p>
      {liste.length === 0 ? (
        <p className="bos">Liste henüz yazılmadı.</p>
      ) : (
        <ul className="liste">
          {liste.map((uye) => (
            <li key={uye.id}>
              {uye.ad}
              {uye.sehir ? <span className="sehir">, {uye.sehir}</span> : null}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
