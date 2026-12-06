import { del, get, put } from "@vercel/blob";

const VERI = "site/veri.json";
let zincir = Promise.resolve();

function sirayla(is) {
  const sonuc = zincir.then(is, is);
  zincir = sonuc.then(
    () => {},
    () => {},
  );
  return sonuc;
}

export function kilitli(is) {
  return sirayla(is);
}

export async function veriOku() {
  const gelen = await get(VERI, { access: "private", useCache: false });
  if (!gelen || gelen.statusCode !== 200 || !gelen.stream) return null;
  return JSON.parse(await new Response(gelen.stream).text());
}

export async function veriYaz(veri) {
  await put(VERI, JSON.stringify(veri), {
    access: "private",
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: "application/json",
  });
}

export async function evrakKoy(ad, buf) {
  await put(`evrak/${ad}`, buf, {
    access: "private",
    addRandomSuffix: false,
    allowOverwrite: true,
  });
}

export async function evrakGetir(ad) {
  const gelen = await get(`evrak/${ad}`, { access: "private", useCache: false });
  if (!gelen || gelen.statusCode !== 200 || !gelen.stream) return null;
  return Buffer.from(await new Response(gelen.stream).arrayBuffer());
}

export async function evrakKaldir(ad) {
  await del(`evrak/${ad}`);
}
