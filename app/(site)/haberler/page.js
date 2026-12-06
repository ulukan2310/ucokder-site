import Link from "next/link";
import { haberler } from "@/lib/db";
import { tarihYaz } from "@/lib/yazi";

export const dynamic = "force-dynamic";

export default async function Haberler() {
  const liste = await haberler();
  return (
    <>
      <h1>Haberler</h1>
      {liste.length === 0 ? (
        <p className="bos">Henüz duyuru yok.</p>
      ) : (
        <ul className="liste">
          {liste.map((haber) => (
            <li key={haber.id}>
              <time className="tarih" dateTime={haber.tarih}>
                {tarihYaz(haber.tarih)}
              </time>
              <Link className="baslik" href={`/haberler/${haber.id}`}>
                {haber.baslik}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
