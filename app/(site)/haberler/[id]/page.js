import Link from "next/link";
import { notFound } from "next/navigation";
import { haberBul } from "@/lib/db";
import { tarihYaz } from "@/lib/yazi";
import { Sayfa } from "../../Sayfa";

export const dynamic = "force-dynamic";

export default async function Haber({ params }) {
  const { id } = await params;
  const haber = await haberBul(Number(id));
  if (!haber) notFound();
  return (
    <Sayfa baslik={haber.baslik} giris={<time dateTime={haber.tarih}>{tarihYaz(haber.tarih)}</time>}>
      <article className="yazi">
        <p className="metin">{haber.metin}</p>
        <Link className="don" href="/haberler">
          Haberlere dön
        </Link>
      </article>
    </Sayfa>
  );
}
