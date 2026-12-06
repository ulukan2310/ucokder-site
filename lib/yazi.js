export function satirlar(metin) {
  return String(metin || "")
    .split("\n")
    .map((satir) => satir.trim())
    .filter(Boolean);
}

export function alan(form, ad) {
  return String(form.get(ad) || "").trim();
}

export function tarihYaz(iso) {
  if (!iso) return "";
  const [yil, ay, gun] = iso.split("-").map(Number);
  if (!yil || !ay || !gun) return iso;
  return new Date(Date.UTC(yil, ay - 1, gun)).toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function bugunTr() {
  return new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Istanbul" });
}

export function ilanAcik(ilan) {
  return !ilan.son || ilan.son >= bugunTr();
}

// Açık alımlar önce gelir, son başvuru günü en yakın olan en üstte durur.
export function ilanSirala(liste) {
  const acik = liste.filter(ilanAcik).sort((a, b) => {
    if (a.son && b.son) return a.son.localeCompare(b.son) || b.id - a.id;
    if (a.son) return -1;
    if (b.son) return 1;
    return b.id - a.id;
  });
  const kapali = liste.filter((ilan) => !ilanAcik(ilan)).sort((a, b) => b.son.localeCompare(a.son));
  return { acik, kapali };
}

export function gunSaatYaz(iso) {
  if (!iso) return "";
  const tarih = new Date(iso);
  if (Number.isNaN(tarih.getTime())) return iso;
  return tarih.toLocaleString("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Europe/Istanbul",
  });
}

export function epostaGecerli(deger) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(deger) && deger.length <= 120;
}

export function telefonDuzelt(deger) {
  const ham = String(deger || "").trim();
  if (!ham) return "";
  const rakam = ham.replace(/\D/g, "");
  if (rakam.length < 10 || rakam.length > 15) return null;
  return ham.startsWith("+") ? `+${rakam}` : rakam;
}

export function baglantiDuzelt(deger) {
  const ham = String(deger || "").trim();
  if (!ham) return "";
  const aday = /^https?:\/\//i.test(ham) ? ham : `https://${ham}`;
  try {
    const url = new URL(aday);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    if (!url.hostname.includes(".")) return null;
    return url.toString();
  } catch {
    return null;
  }
}
