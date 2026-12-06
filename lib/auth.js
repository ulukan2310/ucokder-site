import crypto from "crypto";
import { cookies } from "next/headers";

const CEREZ = "ucokder_oturum";

function gizli() {
  const deger = process.env.YONETIM_GIZLI;
  if (!deger) throw new Error("YONETIM_GIZLI yok");
  return deger;
}

function imza(govde) {
  return crypto.createHmac("sha256", gizli()).update(govde).digest("hex");
}

export function parolaDogru(gelen) {
  const beklenen = process.env.YONETIM_PAROLA || "";
  if (!beklenen || !gelen) return false;
  const a = crypto.createHash("sha256").update(String(gelen)).digest();
  const b = crypto.createHash("sha256").update(beklenen).digest();
  return crypto.timingSafeEqual(a, b);
}

export async function girisVar() {
  const cerez = (await cookies()).get(CEREZ);
  if (!cerez?.value) return false;
  const nokta = cerez.value.lastIndexOf(".");
  if (nokta < 0) return false;
  const govde = cerez.value.slice(0, nokta);
  const gelenImza = cerez.value.slice(nokta + 1);
  const beklenen = imza(govde);
  if (beklenen.length !== gelenImza.length) return false;
  const tamam = crypto.timingSafeEqual(Buffer.from(beklenen), Buffer.from(gelenImza));
  return tamam && govde === "yonetici";
}

export async function oturumAc() {
  const govde = "yonetici";
  (await cookies()).set(CEREZ, `${govde}.${imza(govde)}`, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 14,
  });
}

export async function oturumKapat() {
  (await cookies()).delete(CEREZ);
}
