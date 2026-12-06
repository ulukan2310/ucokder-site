"use server";

import { headers } from "next/headers";
import { basvuruEkle, takipciEkle } from "@/lib/db";
import { alan, epostaGecerli, telefonDuzelt } from "@/lib/yazi";

const TURLER = new Set(["okul", "ogretmen", "yonetici"]);
const SURE = 10 * 60 * 1000;
const SINIR = 6;

// Aynı adresten kısa sürede çok kayıt gelirse durdurur.
async function cokMu(is) {
  const baslik = await headers();
  const adres = (baslik.get("x-forwarded-for") || "").split(",")[0].trim() || "bilinmiyor";
  const anahtar = `${is}:${adres}`;
  const simdi = Date.now();
  const defter = (globalThis.__ucokderSayac ||= new Map());
  const eski = (defter.get(anahtar) || []).filter((an) => simdi - an < SURE);
  if (eski.length >= SINIR) {
    defter.set(anahtar, eski);
    return true;
  }
  eski.push(simdi);
  defter.set(anahtar, eski);
  return false;
}

function kisa(deger, boy) {
  return deger.slice(0, boy);
}

export async function uyelikGonder(onceki, form) {
  const deger = {
    tur: alan(form, "tur"),
    ad: kisa(alan(form, "ad"), 120),
    kurum: kisa(alan(form, "kurum"), 160),
    unvan: kisa(alan(form, "unvan"), 120),
    sehir: kisa(alan(form, "sehir"), 80),
    telefon: kisa(alan(form, "telefon"), 30),
    eposta: kisa(alan(form, "eposta"), 120),
    mesaj: kisa(alan(form, "mesaj"), 2000),
  };
  // Gizli kutuyu ancak robot doldurur. Ona başarılı gibi görünür, kayıt düşmez.
  if (alan(form, "web")) return { tamam: true };

  const geri = (hata) => ({ hata, deger });
  if (!TURLER.has(deger.tur)) return geri("Başvuru türünü seç.");
  if (!deger.ad) return geri("Ad soyad gerekli.");
  if (!deger.kurum) return geri("Kurum adı gerekli.");
  if (!epostaGecerli(deger.eposta)) return geri("E-posta adresi eksik ya da hatalı.");
  const telefon = telefonDuzelt(deger.telefon);
  if (!telefon) return geri("Telefon numarasını alan koduyla yaz. Örnek: 0532 123 45 67");
  if (!form.get("onay")) return geri("Devam etmek için aydınlatma metnini onayla.");
  if (await cokMu("uyelik")) return geri("Kısa sürede çok başvuru geldi. Biraz sonra yeniden dene.");

  try {
    await basvuruEkle({ ...deger, telefon });
  } catch {
    return geri("Başvuru kaydedilemedi. Biraz sonra yeniden dene.");
  }
  return { tamam: true };
}

export async function takipEt(onceki, form) {
  const deger = {
    ad: kisa(alan(form, "ad"), 120),
    eposta: kisa(alan(form, "eposta"), 120).toLowerCase(),
    telefon: kisa(alan(form, "telefon"), 30),
  };
  if (alan(form, "web")) return { tamam: true };

  const geri = (hata) => ({ hata, deger });
  if (!deger.eposta && !deger.telefon) return geri("E-posta ya da telefondan en az birini yaz.");
  if (deger.eposta && !epostaGecerli(deger.eposta)) return geri("E-posta adresi hatalı.");
  const telefon = telefonDuzelt(deger.telefon);
  if (telefon === null) return geri("Telefon numarasını alan koduyla yaz. Örnek: 0532 123 45 67");
  if (!form.get("onay")) return geri("Kayıt için aydınlatma metnini onayla.");
  if (await cokMu("takip")) return geri("Kısa sürede çok kayıt geldi. Biraz sonra yeniden dene.");

  try {
    await takipciEkle({ ...deger, telefon });
  } catch {
    return geri("Kayıt alınamadı. Biraz sonra yeniden dene.");
  }
  return { tamam: true };
}
