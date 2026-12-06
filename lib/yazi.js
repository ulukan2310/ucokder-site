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
