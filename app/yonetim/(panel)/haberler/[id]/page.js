import { notFound } from "next/navigation";
import { haberBul } from "@/lib/db";
import { haberKaydet } from "../../../islemler";

export const dynamic = "force-dynamic";

export default async function HaberDuzelt({ params }) {
  const { id } = await params;
  const haber = await haberBul(Number(id));
  if (!haber) notFound();
  return (
    <>
      <h1>Duyuruyu düzelt</h1>
      <form action={haberKaydet}>
        <input type="hidden" name="id" value={haber.id} />
        <label htmlFor="baslik">Başlık</label>
        <input id="baslik" name="baslik" type="text" defaultValue={haber.baslik} required />
        <label htmlFor="metin">Yazı</label>
        <textarea id="metin" name="metin" defaultValue={haber.metin} required />
        <button type="submit">Kaydet</button>
      </form>
    </>
  );
}
