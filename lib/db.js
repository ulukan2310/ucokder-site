import Database from "better-sqlite3";
import fs from "fs";
import path from "path";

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

export function evrakKlasoru() {
  return path.join(kok, "evrak");
}

export function ayarlar() {
  const satirlar = db().prepare("SELECT anahtar, deger FROM ayar").all();
  const sonuc = { ...VARSAYILAN };
  for (const satir of satirlar) sonuc[satir.anahtar] = satir.deger;
  return sonuc;
}

export function ayarYaz(ciftler) {
  const yaz = db().prepare(
    "INSERT INTO ayar (anahtar, deger) VALUES (?, ?) ON CONFLICT(anahtar) DO UPDATE SET deger = excluded.deger",
  );
  const islem = db().transaction((giris) => {
    for (const [anahtar, deger] of Object.entries(giris)) yaz.run(anahtar, deger);
  });
  islem(ciftler);
}

export function haberler() {
  return db().prepare("SELECT * FROM haber ORDER BY tarih DESC, id DESC").all();
}

export function haberBul(id) {
  return db().prepare("SELECT * FROM haber WHERE id = ?").get(id);
}

export function haberEkle(baslik, metin) {
  const tarih = new Date().toISOString().slice(0, 10);
  const sonuc = db()
    .prepare("INSERT INTO haber (baslik, metin, tarih) VALUES (?, ?, ?)")
    .run(baslik, metin, tarih);
  return sonuc.lastInsertRowid;
}

export function haberGuncelle(id, baslik, metin) {
  db().prepare("UPDATE haber SET baslik = ?, metin = ? WHERE id = ?").run(baslik, metin, id);
}

export function haberSil(id) {
  db().prepare("DELETE FROM haber WHERE id = ?").run(id);
}

export function uyeler() {
  return db().prepare("SELECT * FROM uye ORDER BY sira, id").all();
}

export function uyeEkle(ad, sehir) {
  const son = db().prepare("SELECT COALESCE(MAX(sira), 0) AS sira FROM uye").get();
  db()
    .prepare("INSERT INTO uye (ad, sehir, sira) VALUES (?, ?, ?)")
    .run(ad, sehir, son.sira + 1);
}

export function uyeSil(id) {
  db().prepare("DELETE FROM uye WHERE id = ?").run(id);
}

export function evraklar() {
  return db().prepare("SELECT * FROM evrak ORDER BY id DESC").all();
}

export function evrakBul(id) {
  return db().prepare("SELECT * FROM evrak WHERE id = ?").get(id);
}

export function evrakEkle(ad, dosya) {
  const yukleme = new Date().toISOString().slice(0, 10);
  db().prepare("INSERT INTO evrak (ad, dosya, yukleme) VALUES (?, ?, ?)").run(ad, dosya, yukleme);
}

export function evrakSil(id) {
  const kayit = evrakBul(id);
  if (!kayit) return;
  const yol = path.join(evrakKlasoru(), kayit.dosya);
  db().prepare("DELETE FROM evrak WHERE id = ?").run(id);
  fs.rmSync(yol, { force: true });
}
