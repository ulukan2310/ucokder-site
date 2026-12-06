"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import path from "path";
import { girisVar } from "@/lib/auth";
import {
  ayarYaz,
  evrakKaydet,
  evrakSil,
  haberEkle,
  haberGuncelle,
  haberSil,
  uyeEkle,
  uyeSil,
} from "@/lib/db";
import { alan } from "@/lib/yazi";

async function kapi() {
  if (!(await girisVar())) redirect("/yonetim/giris");
}

export async function yazilariKaydet(form) {
  await kapi();
  await ayarYaz({
    ad: alan(form, "ad"),
    kisa: alan(form, "kisa"),
    isler: alan(form, "isler"),
    misyon: alan(form, "misyon"),
    vizyon: alan(form, "vizyon"),
  });
  revalidatePath("/");
  redirect("/yonetim?kaydedildi=1");
}

export async function iletisimiKaydet(form) {
  await kapi();
  await ayarYaz({
    adres: alan(form, "adres"),
    telefon: alan(form, "telefon"),
    eposta: alan(form, "eposta"),
  });
  revalidatePath("/iletisim");
  redirect("/yonetim/iletisim?kaydedildi=1");
}

export async function haberKaydet(form) {
  await kapi();
  const baslik = alan(form, "baslik");
  const metin = alan(form, "metin");
  const id = Number(form.get("id"));
  if (!baslik || !metin) redirect("/yonetim/haberler?hata=bos");
  if (id) {
    await haberGuncelle(id, baslik, metin);
    revalidatePath("/haberler");
    revalidatePath(`/haberler/${id}`);
    redirect("/yonetim/haberler?kaydedildi=1");
  }
  const yeni = await haberEkle(baslik, metin);
  revalidatePath("/haberler");
  revalidatePath(`/haberler/${yeni}`);
  redirect("/yonetim/haberler?kaydedildi=1");
}

export async function haberKaldir(form) {
  await kapi();
  const id = Number(form.get("id"));
  await haberSil(id);
  revalidatePath("/haberler");
  redirect("/yonetim/haberler");
}

export async function uyeKaydet(form) {
  await kapi();
  const ad = alan(form, "ad");
  if (!ad) redirect("/yonetim/uyeler?hata=bos");
  await uyeEkle(ad, alan(form, "sehir"));
  revalidatePath("/uyeler");
  redirect("/yonetim/uyeler?kaydedildi=1");
}

export async function uyeKaldir(form) {
  await kapi();
  await uyeSil(Number(form.get("id")));
  revalidatePath("/uyeler");
  redirect("/yonetim/uyeler");
}

const UZANTI = new Set([".pdf", ".doc", ".docx", ".xls", ".xlsx", ".jpg", ".jpeg", ".png"]);

export async function evrakYukle(form) {
  await kapi();
  const dosya = form.get("dosya");
  if (!(dosya instanceof File) || dosya.size === 0) redirect("/yonetim/evrak?hata=bos");
  if (dosya.size > 15 * 1024 * 1024) redirect("/yonetim/evrak?hata=buyuk");
  const uzanti = path.extname(dosya.name).toLowerCase();
  if (!UZANTI.has(uzanti)) redirect("/yonetim/evrak?hata=tur");
  await evrakKaydet(path.basename(dosya.name), uzanti, Buffer.from(await dosya.arrayBuffer()));
  redirect("/yonetim/evrak?kaydedildi=1");
}

export async function evrakKaldir(form) {
  await kapi();
  await evrakSil(Number(form.get("id")));
  redirect("/yonetim/evrak");
}
