import { del, get, list, put } from "@vercel/blob";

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

// Siteden gelen her kayıt ayrı dosyada durur. Aynı anda gelen iki kayıt birbirini ezmez.
export async function kayitKoy(klasor, ad, veri) {
  await put(`${klasor}/${ad}.json`, JSON.stringify(veri), {
    access: "private",
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: "application/json",
  });
}

export async function kayitlar(klasor) {
  const yollar = [];
  let cursor;
  do {
    const sayfa = await list({ prefix: `${klasor}/`, cursor });
    for (const blob of sayfa.blobs) yollar.push(blob.pathname);
    cursor = sayfa.hasMore ? sayfa.cursor : undefined;
  } while (cursor);
  const sonuc = await Promise.all(
    yollar.map(async (yol) => {
      const gelen = await get(yol, { access: "private", useCache: false });
      if (!gelen || gelen.statusCode !== 200 || !gelen.stream) return null;
      try {
        return JSON.parse(await new Response(gelen.stream).text());
      } catch {
        return null;
      }
    }),
  );
  return sonuc.filter(Boolean);
}

export async function kayitKaldir(klasor, ad) {
  await del(`${klasor}/${ad}.json`);
}
