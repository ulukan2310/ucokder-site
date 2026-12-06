"use server";

import { redirect } from "next/navigation";
import { girisVar, oturumAc, oturumKapat } from "@/lib/auth";
import { parolaDogru } from "@/lib/auth";

export async function girisYap(form) {
  const parola = String(form.get("parola") || "");
  if (!parolaDogru(parola)) redirect("/yonetim/giris?hata=1");
  await oturumAc();
  redirect("/yonetim");
}

export async function cikisYap() {
  if (await girisVar()) await oturumKapat();
  redirect("/yonetim/giris");
}
