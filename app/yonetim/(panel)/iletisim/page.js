import { ayarlar } from "@/lib/db";
import { iletisimiKaydet } from "../../islemler";

export const dynamic = "force-dynamic";

export default async function IletisimYonetim({ searchParams }) {
  const site = await ayarlar();
  const sorgu = await searchParams;
  return (
    <>
      <h1>İletişim</h1>
      {sorgu.kaydedildi ? <p className="not">Kaydedildi.</p> : null}
      <form action={iletisimiKaydet}>
        <label htmlFor="adres">Adres</label>
        <textarea id="adres" name="adres" defaultValue={site.adres} />
        <label htmlFor="telefon">Telefon</label>
        <input id="telefon" name="telefon" type="text" defaultValue={site.telefon} />
        <label htmlFor="eposta">E-posta</label>
        <input id="eposta" name="eposta" type="email" defaultValue={site.eposta} />
        <button type="submit">Kaydet</button>
      </form>
    </>
  );
}
