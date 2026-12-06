"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { uyelikGonder } from "../islemler";

const TURLER = [
  ["okul", "Okul ya da kurum"],
  ["ogretmen", "Öğretmen"],
  ["yonetici", "Yönetici"],
];

export function UyelikFormu({ ilkTur }) {
  const [durum, gonder, bekliyor] = useActionState(uyelikGonder, null);
  const eski = durum?.deger || {};
  const [tur, setTur] = useState(eski.tur || ilkTur);
  const okul = tur === "okul";

  if (durum?.tamam) {
    return (
      <div className="not" role="status">
        <strong>Başvurun alındı.</strong> Yönetim kurulu inceleyip verdiğin e-posta ya da telefondan
        sana dönecek.
      </div>
    );
  }

  return (
    <form action={gonder} className="form">
      {durum?.hata ? (
        <p className="not hata" role="alert">
          {durum.hata}
        </p>
      ) : null}

      <fieldset className="secim">
        <legend>Kim olarak başvuruyorsun?</legend>
        {TURLER.map(([deger, ad]) => (
          <label key={deger}>
            <input
              type="radio"
              name="tur"
              value={deger}
              checked={tur === deger}
              onChange={() => setTur(deger)}
            />
            <span>{ad}</span>
          </label>
        ))}
      </fieldset>

      <div className="cift">
        <div>
          <label htmlFor="kurum">{okul ? "Okulun ya da kurumun adı" : "Çalıştığın okul ya da kurum"}</label>
          <input id="kurum" name="kurum" type="text" defaultValue={eski.kurum} maxLength={160} required />
        </div>
        <div>
          <label htmlFor="sehir">Şehir</label>
          <input id="sehir" name="sehir" type="text" defaultValue={eski.sehir} maxLength={80} />
        </div>
      </div>

      <div className="cift">
        <div>
          <label htmlFor="ad">{okul ? "Kurum temsilcisinin adı soyadı" : "Adın soyadın"}</label>
          <input
            id="ad"
            name="ad"
            type="text"
            defaultValue={eski.ad}
            maxLength={120}
            autoComplete="name"
            required
          />
        </div>
        <div>
          <label htmlFor="unvan">{okul ? "Temsilcinin unvanı" : "Görevin"}</label>
          <input
            id="unvan"
            name="unvan"
            type="text"
            defaultValue={eski.unvan}
            maxLength={120}
            placeholder={okul ? "Genel müdür" : tur === "ogretmen" ? "Uçuş öğretmeni" : "Eğitim müdürü"}
          />
        </div>
      </div>

      <div className="cift">
        <div>
          <label htmlFor="eposta">E-posta</label>
          <input
            id="eposta"
            name="eposta"
            type="email"
            defaultValue={eski.eposta}
            maxLength={120}
            autoComplete="email"
            required
          />
        </div>
        <div>
          <label htmlFor="telefon">Telefon</label>
          <input
            id="telefon"
            name="telefon"
            type="tel"
            defaultValue={eski.telefon}
            maxLength={30}
            autoComplete="tel"
            placeholder="0532 123 45 67"
            required
          />
        </div>
      </div>

      <label htmlFor="mesaj">Eklemek istediğin not</label>
      <textarea id="mesaj" name="mesaj" defaultValue={eski.mesaj} maxLength={2000} />

      <div className="gizli" aria-hidden="true">
        <label htmlFor="web">Bu kutuyu boş bırak</label>
        <input id="web" name="web" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <label className="onay">
        <input type="checkbox" name="onay" required />
        <span>
          <Link href="/kvkk" target="_blank">
            Kişisel veriler metnini
          </Link>{" "}
          okudum. Bilgilerimin başvurumu değerlendirmek için kullanılmasını kabul ediyorum.
        </span>
      </label>

      <button type="submit" disabled={bekliyor}>
        {bekliyor ? "Gönderiliyor" : "Başvuruyu gönder"}
      </button>
    </form>
  );
}
