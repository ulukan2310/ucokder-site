import { ayarlar } from "@/lib/db";
import { yazilariKaydet } from "../islemler";

export const dynamic = "force-dynamic";

export default async function Yazilar({ searchParams }) {
  const site = await ayarlar();
  const sorgu = await searchParams;
  return (
    <>
      <h1>Yazılar</h1>
      {sorgu.kaydedildi ? <p className="not">Kaydedildi.</p> : null}
      <form action={yazilariKaydet}>
        <label htmlFor="ad">Derneğin adı</label>
        <input id="ad" name="ad" type="text" defaultValue={site.ad} required />
        <label htmlFor="kisa">Kısa tanıtım</label>
        <textarea id="kisa" name="kisa" defaultValue={site.kisa} />
        <label htmlFor="isler">Ne iş yapar</label>
        <textarea id="isler" name="isler" defaultValue={site.isler} />
        <p className="soluk">Her satır sitede ayrı bir madde olur.</p>
        <label htmlFor="misyon">Misyon</label>
        <textarea id="misyon" name="misyon" defaultValue={site.misyon} />
        <label htmlFor="vizyon">Vizyon</label>
        <textarea id="vizyon" name="vizyon" defaultValue={site.vizyon} />
        <button type="submit">Kaydet</button>
      </form>
    </>
  );
}
