import Link from "next/link";
import { haberler } from "@/lib/db";
import { tarihYaz } from "@/lib/yazi";
import { Sayfa } from "../Sayfa";

export const dynamic = "force-dynamic";

export const metadata = { title: "Haberler" };

export default async function Haberler() {
  const liste = await haberler();
  return (
    <Sayfa baslik="Haberler" giris="Dernekten duyurular ve gelişmeler.">
      {liste.length === 0 ? (
        <p className="bos">Henüz duyuru yok.</p>
      ) : (
        <ul className="haberler">
          {liste.map((haber) => (
            <li key={haber.id}>
              <time dateTime={haber.tarih}>{tarihYaz(haber.tarih)}</time>
              <Link href={`/haberler/${haber.id}`}>{haber.baslik}</Link>
            </li>
          ))}
        </ul>
      )}
    </Sayfa>
  );
}
