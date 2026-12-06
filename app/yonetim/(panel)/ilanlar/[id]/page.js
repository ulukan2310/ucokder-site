import Link from "next/link";
import { notFound } from "next/navigation";
import { ilanBul } from "@/lib/db";
import { ilanKaydet } from "../../../islemler";
import { ILAN_HATA, IlanAlanlari } from "../../../IlanAlanlari";

export const dynamic = "force-dynamic";

export default async function IlanDuzelt({ params, searchParams }) {
  const { id } = await params;
  const ilan = await ilanBul(Number(id));
  if (!ilan) notFound();
  const sorgu = await searchParams;
  return (
    <>
      <h1>Alımı düzelt</h1>
      {sorgu.hata ? <p className="not hata">{ILAN_HATA[sorgu.hata] || "Kaydedilemedi."}</p> : null}
      <form action={ilanKaydet}>
        <input type="hidden" name="id" value={ilan.id} />
        <IlanAlanlari ilan={ilan} />
        <div className="satir">
          <button type="submit">Kaydet</button>
          <Link href="/yonetim/ilanlar">Vazgeç</Link>
        </div>
      </form>
    </>
  );
}
