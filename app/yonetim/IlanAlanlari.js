export const ILAN_HATA = {
  bos: "Kurum ve pozisyon gerekli.",
  tarih: "Son başvuru günü okunamadı.",
  baglanti: "Bağlantı geçerli bir web adresi değil.",
};

export function IlanAlanlari({ ilan = {} }) {
  return (
    <>
      <div className="cift">
        <div>
          <label htmlFor="kurum">Alımı yapan kurum</label>
          <input id="kurum" name="kurum" type="text" defaultValue={ilan.kurum} maxLength={160} required />
        </div>
        <div>
          <label htmlFor="pozisyon">Pozisyon</label>
          <input
            id="pozisyon"
            name="pozisyon"
            type="text"
            defaultValue={ilan.pozisyon}
            maxLength={160}
            placeholder="İkinci pilot adayı"
            required
          />
        </div>
      </div>
      <label htmlFor="ayrinti">Kısa açıklama</label>
      <textarea id="ayrinti" name="ayrinti" defaultValue={ilan.ayrinti} maxLength={1500} />
      <div className="cift">
        <div>
          <label htmlFor="son">Son başvuru günü</label>
          <input id="son" name="son" type="date" defaultValue={ilan.son} />
        </div>
        <div>
          <label htmlFor="baglanti">İlanın bağlantısı</label>
          <input
            id="baglanti"
            name="baglanti"
            type="text"
            inputMode="url"
            defaultValue={ilan.baglanti}
            placeholder="https://"
          />
        </div>
      </div>
      <p className="soluk">
        Son başvuru günü geçince ilan sitede kendiliğinden kapananlar arasına iner. Gün yazmazsan
        sen silene kadar açık kalır.
      </p>
    </>
  );
}
