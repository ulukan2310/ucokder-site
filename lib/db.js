import Database from "better-sqlite3";
import fs from "fs";
import path from "path";
import crypto from "crypto";
import {
  evrakGetir,
  evrakKaldir,
  evrakKoy,
  kayitKaldir,
  kayitKoy,
  kayitlar,
  kilitli,
  veriOku,
  veriYaz,
} from "./bulut";

const kok = process.env.VERI_KLASORU || path.join(process.cwd(), "data");

const VARSAYILAN = {
  ad: "Uçuş Okulları ve Eğitim Kurumları Derneği",
  kisa: "Türkiye'deki uçuş okullarını ve eğitim kurumlarını bir araya getiren dernek. Merkezi Antalya'dadır. Üyeler kişi değil, okul ve eğitim kurumudur.",
  isler:
    "Okulların ortak işlerini konuşur.\nSektörü ülkede ve dışında anlatır.\nKuralların gelişmesine katkı verir.\nOkullar arasında iş birliğini artırır.",
  misyon:
    "Uçuş okullarının ortak çıkarını korumak, sektörü tanıtmak ve ortak sorunlara çözüm önermek.",
  vizyon:
    "İşler üyeye açık yürüsün. Büyük okul da küçük okul da aynı şekilde söz sahibi olsun.",
  adres: "Tarım Mahallesi, Perge Bulvarı No: 53/2\nMuratpaşa / Antalya",
  telefon: "",
  eposta: "ucokder@gmail.com",
};

function ac() {
  fs.mkdirSync(path.join(kok, "evrak"), { recursive: true });
  const db = new Database(path.join(kok, "site.db"));
  db.pragma("journal_mode = WAL");
  db.exec(`
    CREATE TABLE IF NOT EXISTS ayar (
      anahtar TEXT PRIMARY KEY,
      deger TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS haber (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      baslik TEXT NOT NULL,
      metin TEXT NOT NULL,
      tarih TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS uye (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      ad TEXT NOT NULL,
      sehir TEXT NOT NULL DEFAULT '',
      sira INTEGER NOT NULL DEFAULT 0
    );
    CREATE TABLE IF NOT EXISTS evrak (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      ad TEXT NOT NULL,
      dosya TEXT NOT NULL,
      yukleme TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS ilan (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      kurum TEXT NOT NULL,
      pozisyon TEXT NOT NULL,
      ayrinti TEXT NOT NULL DEFAULT '',
      son TEXT NOT NULL DEFAULT '',
      baglanti TEXT NOT NULL DEFAULT '',
      eklenme TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS basvuru (
      id TEXT PRIMARY KEY,
      tur TEXT NOT NULL,
      ad TEXT NOT NULL,
      kurum TEXT NOT NULL DEFAULT '',
      unvan TEXT NOT NULL DEFAULT '',
      sehir TEXT NOT NULL DEFAULT '',
      telefon TEXT NOT NULL DEFAULT '',
      eposta TEXT NOT NULL DEFAULT '',
      mesaj TEXT NOT NULL DEFAULT '',
      tarih TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS takipci (
      id TEXT PRIMARY KEY,
      ad TEXT NOT NULL DEFAULT '',
      eposta TEXT NOT NULL DEFAULT '',
      telefon TEXT NOT NULL DEFAULT '',
      tarih TEXT NOT NULL
    );
  `);
  const ekle = db.prepare("INSERT INTO ayar (anahtar, deger) VALUES (?, ?)");
  const varMi = db.prepare("SELECT 1 FROM ayar WHERE anahtar = ?");
  const yaz = db.transaction(() => {
    for (const [anahtar, deger] of Object.entries(VARSAYILAN)) {
      if (!varMi.get(anahtar)) ekle.run(anahtar, deger);
    }
  });
  yaz();
  return db;
}

function db() {
  if (!globalThis.__ucokderDb) globalThis.__ucokderDb = ac();
  return globalThis.__ucokderDb;
}

function evrakKlasoru() {
  return path.join(kok, "evrak");
}

function bulutMu() {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}

function bosBulut() {
  return {
    ayar: { ...VARSAYILAN },
    haber: [],
    uye: [],
    evrak: [],
    ilan: [],
    sayac: { haber: 0, uye: 0, evrak: 0, ilan: 0 },
  };
}

async function bulutOku() {
  const gelen = await veriOku();
  const bos = bosBulut();
  if (!gelen) return bos;
  return {
    ...bos,
    ...gelen,
    ayar: { ...VARSAYILAN, ...(gelen.ayar || {}) },
    haber: gelen.haber || [],
    uye: gelen.uye || [],
    evrak: gelen.evrak || [],
    ilan: gelen.ilan || [],
    sayac: { ...bos.sayac, ...(gelen.sayac || {}) },
  };
}

function ayarlarYerel() {
  const satirlar = db().prepare("SELECT anahtar, deger FROM ayar").all();
  const sonuc = { ...VARSAYILAN };
  for (const satir of satirlar) sonuc[satir.anahtar] = satir.deger;
  return sonuc;
}

function ayarYazYerel(ciftler) {
  const yaz = db().prepare(
    "INSERT INTO ayar (anahtar, deger) VALUES (?, ?) ON CONFLICT(anahtar) DO UPDATE SET deger = excluded.deger",
  );
  const islem = db().transaction((giris) => {
    for (const [anahtar, deger] of Object.entries(giris)) yaz.run(anahtar, deger);
  });
  islem(ciftler);
}

function haberlerYerel() {
  return db().prepare("SELECT * FROM haber ORDER BY tarih DESC, id DESC").all();
}

function haberBulYerel(id) {
  return db().prepare("SELECT * FROM haber WHERE id = ?").get(id);
}

function haberEkleYerel(baslik, metin) {
  const tarih = new Date().toISOString().slice(0, 10);
  const sonuc = db()
    .prepare("INSERT INTO haber (baslik, metin, tarih) VALUES (?, ?, ?)")
    .run(baslik, metin, tarih);
  return sonuc.lastInsertRowid;
}

function haberGuncelleYerel(id, baslik, metin) {
  db().prepare("UPDATE haber SET baslik = ?, metin = ? WHERE id = ?").run(baslik, metin, id);
}

function haberSilYerel(id) {
  db().prepare("DELETE FROM haber WHERE id = ?").run(id);
}

function uyelerYerel() {
  return db().prepare("SELECT * FROM uye ORDER BY sira, id").all();
}

function uyeEkleYerel(ad, sehir) {
  const son = db().prepare("SELECT COALESCE(MAX(sira), 0) AS sira FROM uye").get();
  db()
    .prepare("INSERT INTO uye (ad, sehir, sira) VALUES (?, ?, ?)")
    .run(ad, sehir, son.sira + 1);
}

function uyeSilYerel(id) {
  db().prepare("DELETE FROM uye WHERE id = ?").run(id);
}

function evraklarYerel() {
  return db().prepare("SELECT * FROM evrak ORDER BY id DESC").all();
}

function evrakBulYerel(id) {
  return db().prepare("SELECT * FROM evrak WHERE id = ?").get(id);
}

function evrakEkleYerel(ad, dosya) {
  const yukleme = new Date().toISOString().slice(0, 10);
  db().prepare("INSERT INTO evrak (ad, dosya, yukleme) VALUES (?, ?, ?)").run(ad, dosya, yukleme);
}

function evrakSilYerel(id) {
  const kayit = evrakBulYerel(id);
  if (!kayit) return;
  const yol = path.join(evrakKlasoru(), kayit.dosya);
  db().prepare("DELETE FROM evrak WHERE id = ?").run(id);
  fs.rmSync(yol, { force: true });
}

function bugun() {
  return new Date().toISOString().slice(0, 10);
}

export async function ayarlar() {
  if (!bulutMu()) return ayarlarYerel();
  return (await bulutOku()).ayar;
}

export async function ayarYaz(ciftler) {
  if (!bulutMu()) return ayarYazYerel(ciftler);
  await kilitli(async () => {
    const veri = await bulutOku();
    veri.ayar = { ...veri.ayar, ...ciftler };
    await veriYaz(veri);
  });
}

export async function haberler() {
  if (!bulutMu()) return haberlerYerel();
  return [...(await bulutOku()).haber].sort((a, b) => b.tarih.localeCompare(a.tarih) || b.id - a.id);
}

export async function haberBul(id) {
  if (!bulutMu()) return haberBulYerel(id);
  return (await bulutOku()).haber.find((haber) => haber.id === Number(id)) || null;
}

export async function haberEkle(baslik, metin) {
  if (!bulutMu()) return haberEkleYerel(baslik, metin);
  return kilitli(async () => {
    const veri = await bulutOku();
    const id = veri.sayac.haber + 1;
    veri.sayac.haber = id;
    veri.haber.push({ id, baslik, metin, tarih: bugun() });
    await veriYaz(veri);
    return id;
  });
}

export async function haberGuncelle(id, baslik, metin) {
  if (!bulutMu()) return haberGuncelleYerel(id, baslik, metin);
  await kilitli(async () => {
    const veri = await bulutOku();
    const haber = veri.haber.find((kayit) => kayit.id === Number(id));
    if (!haber) return;
    haber.baslik = baslik;
    haber.metin = metin;
    await veriYaz(veri);
  });
}

export async function haberSil(id) {
  if (!bulutMu()) return haberSilYerel(id);
  await kilitli(async () => {
    const veri = await bulutOku();
    veri.haber = veri.haber.filter((haber) => haber.id !== Number(id));
    await veriYaz(veri);
  });
}

export async function uyeler() {
  if (!bulutMu()) return uyelerYerel();
  return [...(await bulutOku()).uye].sort((a, b) => a.sira - b.sira || a.id - b.id);
}

export async function uyeEkle(ad, sehir) {
  if (!bulutMu()) return uyeEkleYerel(ad, sehir);
  await kilitli(async () => {
    const veri = await bulutOku();
    const id = veri.sayac.uye + 1;
    veri.sayac.uye = id;
    const sira = veri.uye.reduce((en, uye) => Math.max(en, uye.sira), 0) + 1;
    veri.uye.push({ id, ad, sehir, sira });
    await veriYaz(veri);
  });
}

export async function uyeSil(id) {
  if (!bulutMu()) return uyeSilYerel(id);
  await kilitli(async () => {
    const veri = await bulutOku();
    veri.uye = veri.uye.filter((uye) => uye.id !== Number(id));
    await veriYaz(veri);
  });
}

export async function evraklar() {
  if (!bulutMu()) return evraklarYerel();
  return [...(await bulutOku()).evrak].sort((a, b) => b.id - a.id);
}

export async function evrakBul(id) {
  if (!bulutMu()) return evrakBulYerel(id);
  return (await bulutOku()).evrak.find((evrak) => evrak.id === Number(id)) || null;
}

export async function evrakKaydet(gorunenAd, uzanti, icerik) {
  const dosya = `${crypto.randomBytes(8).toString("hex")}${uzanti}`;
  if (!bulutMu()) {
    fs.writeFileSync(path.join(evrakKlasoru(), dosya), icerik);
    evrakEkleYerel(gorunenAd, dosya);
    return;
  }
  await evrakKoy(dosya, icerik);
  await kilitli(async () => {
    const veri = await bulutOku();
    const id = veri.sayac.evrak + 1;
    veri.sayac.evrak = id;
    veri.evrak.push({ id, ad: gorunenAd, dosya, yukleme: bugun() });
    await veriYaz(veri);
  });
}

export async function evrakIcerik(id) {
  const kayit = await evrakBul(id);
  if (!kayit || kayit.dosya.includes("/") || kayit.dosya.includes("..")) return null;
  if (!bulutMu()) {
    const yol = path.join(evrakKlasoru(), kayit.dosya);
    if (!yol.startsWith(evrakKlasoru()) || !fs.existsSync(yol)) return null;
    return { kayit, icerik: fs.readFileSync(yol) };
  }
  const icerik = await evrakGetir(kayit.dosya);
  if (!icerik) return null;
  return { kayit, icerik };
}

export async function evrakSil(id) {
  if (!bulutMu()) return evrakSilYerel(id);
  const kayit = await evrakBul(id);
  if (!kayit) return;
  await evrakKaldir(kayit.dosya);
  await kilitli(async () => {
    const veri = await bulutOku();
    veri.evrak = veri.evrak.filter((evrak) => evrak.id !== Number(id));
    await veriYaz(veri);
  });
}

const ILAN_ALAN = ["kurum", "pozisyon", "ayrinti", "son", "baglanti"];

function ilanTemiz(giris) {
  const sonuc = {};
  for (const ad of ILAN_ALAN) sonuc[ad] = String(giris[ad] || "");
  return sonuc;
}

export async function ilanlar() {
  if (!bulutMu()) return db().prepare("SELECT * FROM ilan ORDER BY id DESC").all();
  return [...(await bulutOku()).ilan].sort((a, b) => b.id - a.id);
}

export async function ilanBul(id) {
  if (!bulutMu()) return db().prepare("SELECT * FROM ilan WHERE id = ?").get(Number(id)) || null;
  return (await bulutOku()).ilan.find((ilan) => ilan.id === Number(id)) || null;
}

export async function ilanEkle(giris) {
  const ilan = ilanTemiz(giris);
  if (!bulutMu()) {
    db()
      .prepare(
        "INSERT INTO ilan (kurum, pozisyon, ayrinti, son, baglanti, eklenme) VALUES (?, ?, ?, ?, ?, ?)",
      )
      .run(ilan.kurum, ilan.pozisyon, ilan.ayrinti, ilan.son, ilan.baglanti, bugun());
    return;
  }
  await kilitli(async () => {
    const veri = await bulutOku();
    const id = veri.sayac.ilan + 1;
    veri.sayac.ilan = id;
    veri.ilan.push({ id, ...ilan, eklenme: bugun() });
    await veriYaz(veri);
  });
}

export async function ilanGuncelle(id, giris) {
  const ilan = ilanTemiz(giris);
  if (!bulutMu()) {
    db()
      .prepare("UPDATE ilan SET kurum = ?, pozisyon = ?, ayrinti = ?, son = ?, baglanti = ? WHERE id = ?")
      .run(ilan.kurum, ilan.pozisyon, ilan.ayrinti, ilan.son, ilan.baglanti, Number(id));
    return;
  }
  await kilitli(async () => {
    const veri = await bulutOku();
    const kayit = veri.ilan.find((satir) => satir.id === Number(id));
    if (!kayit) return;
    Object.assign(kayit, ilan);
    await veriYaz(veri);
  });
}

export async function ilanSil(id) {
  if (!bulutMu()) {
    db().prepare("DELETE FROM ilan WHERE id = ?").run(Number(id));
    return;
  }
  await kilitli(async () => {
    const veri = await bulutOku();
    veri.ilan = veri.ilan.filter((ilan) => ilan.id !== Number(id));
    await veriYaz(veri);
  });
}

function kimlikGecerli(id) {
  return /^[a-z0-9-]{6,80}$/.test(String(id || ""));
}

function yeniden(a, b) {
  return b.tarih.localeCompare(a.tarih) || b.id.localeCompare(a.id);
}

export async function basvuruEkle(giris) {
  const kayit = {
    id: `${Date.now().toString(36)}-${crypto.randomBytes(6).toString("hex")}`,
    tur: String(giris.tur || ""),
    ad: String(giris.ad || ""),
    kurum: String(giris.kurum || ""),
    unvan: String(giris.unvan || ""),
    sehir: String(giris.sehir || ""),
    telefon: String(giris.telefon || ""),
    eposta: String(giris.eposta || ""),
    mesaj: String(giris.mesaj || ""),
    tarih: new Date().toISOString(),
  };
  if (!bulutMu()) {
    db()
      .prepare(
        "INSERT INTO basvuru (id, tur, ad, kurum, unvan, sehir, telefon, eposta, mesaj, tarih) VALUES (@id, @tur, @ad, @kurum, @unvan, @sehir, @telefon, @eposta, @mesaj, @tarih)",
      )
      .run(kayit);
    return;
  }
  await kayitKoy("basvuru", kayit.id, kayit);
}

export async function basvurular() {
  if (!bulutMu()) return db().prepare("SELECT * FROM basvuru").all().sort(yeniden);
  return (await kayitlar("basvuru")).sort(yeniden);
}

export async function basvuruSil(id) {
  if (!kimlikGecerli(id)) return;
  if (!bulutMu()) {
    db().prepare("DELETE FROM basvuru WHERE id = ?").run(id);
    return;
  }
  await kayitKaldir("basvuru", id);
}

// Aynı e-posta ve telefonla ikinci kayıt, ilkinin üstüne yazılır.
export async function takipciEkle(giris) {
  const eposta = String(giris.eposta || "");
  const telefon = String(giris.telefon || "");
  const kayit = {
    id: crypto.createHash("sha256").update(`${eposta}|${telefon}`).digest("hex").slice(0, 32),
    ad: String(giris.ad || ""),
    eposta,
    telefon,
    tarih: new Date().toISOString(),
  };
  if (!bulutMu()) {
    db()
      .prepare(
        "INSERT OR REPLACE INTO takipci (id, ad, eposta, telefon, tarih) VALUES (@id, @ad, @eposta, @telefon, @tarih)",
      )
      .run(kayit);
    return;
  }
  await kayitKoy("takipci", kayit.id, kayit);
}

export async function takipciler() {
  if (!bulutMu()) return db().prepare("SELECT * FROM takipci").all().sort(yeniden);
  return (await kayitlar("takipci")).sort(yeniden);
}

export async function takipciSil(id) {
  if (!kimlikGecerli(id)) return;
  if (!bulutMu()) {
    db().prepare("DELETE FROM takipci WHERE id = ?").run(id);
    return;
  }
  await kayitKaldir("takipci", id);
}
