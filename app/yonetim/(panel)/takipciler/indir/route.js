import { girisVar } from "@/lib/auth";
import { takipciler } from "@/lib/db";

export const dynamic = "force-dynamic";

// Excel, = + - @ ile başlayan hücreyi formül sayar. Başına kesme koyup düz yazı yaparız.
function hucre(deger) {
  let yazi = String(deger || "");
  if (/^[=+\-@\t\r]/.test(yazi)) yazi = `'${yazi}`;
  return `"${yazi.replace(/"/g, '""')}"`;
}

export async function GET() {
  if (!(await girisVar())) return new Response("Giriş gerekli", { status: 401 });
  const liste = await takipciler();
  const satirlar = [
    ["Ad", "E-posta", "Telefon", "Kayıt"].map(hucre).join(";"),
    ...liste.map((kayit) =>
      [kayit.ad, kayit.eposta, kayit.telefon, kayit.tarih.slice(0, 10)].map(hucre).join(";"),
    ),
  ];
  return new Response(`﻿${satirlar.join("\r\n")}\r\n`, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="pilot-alimi-takipcileri.csv"',
      "Cache-Control": "no-store",
    },
  });
}
