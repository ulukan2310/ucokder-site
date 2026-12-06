"use client";

import Link from "next/link";
import { useActionState } from "react";
import { takipEt } from "../islemler";

export function TakipFormu() {
  const [durum, gonder, bekliyor] = useActionState(takipEt, null);
  const eski = durum?.deger || {};

  if (durum?.tamam) {
    return (
      <div className="not" role="status">
        <strong>Takip kaydın alındı.</strong> Yeni bir pilot alımı eklendiğinde sana haber veririz.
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
      <label htmlFor="takip-ad">Adın</label>
      <input id="takip-ad" name="ad" type="text" defaultValue={eski.ad} maxLength={120} autoComplete="name" />
      <label htmlFor="takip-eposta">E-posta</label>
      <input
        id="takip-eposta"
        name="eposta"
        type="email"
        defaultValue={eski.eposta}
        maxLength={120}
        autoComplete="email"
      />
      <label htmlFor="takip-telefon">Telefon</label>
      <input
        id="takip-telefon"
        name="telefon"
        type="tel"
        defaultValue={eski.telefon}
        maxLength={30}
        autoComplete="tel"
        placeholder="0532 123 45 67"
      />
      <p className="ipucu">E-posta ya da telefondan biri yeter. İkisini de yazabilirsin.</p>

      <div className="gizli" aria-hidden="true">
        <label htmlFor="takip-web">Bu kutuyu boş bırak</label>
        <input id="takip-web" name="web" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <label className="onay">
        <input type="checkbox" name="onay" required />
        <span>
          <Link href="/kvkk" target="_blank">
            Kişisel veriler metnini
          </Link>{" "}
          okudum. Pilot alımı duyuruları için bana e-posta ya da telefonla ulaşılmasını kabul ediyorum.
        </span>
      </label>

      <button type="submit" className="sari" disabled={bekliyor}>
        {bekliyor ? "Kaydediliyor" : "Takip et"}
      </button>
    </form>
  );
}
