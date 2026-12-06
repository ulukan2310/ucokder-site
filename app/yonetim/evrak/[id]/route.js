import fs from "fs";
import path from "path";
import { NextResponse } from "next/server";
import { redirect } from "next/navigation";
import { girisVar } from "@/lib/auth";
import { evrakBul, evrakKlasoru } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(_istek, { params }) {
  if (!(await girisVar())) redirect("/yonetim/giris");
  const { id } = await params;
  const kayit = evrakBul(Number(id));
  if (!kayit || kayit.dosya.includes("/") || kayit.dosya.includes("..")) {
    return new NextResponse("Yok", { status: 404 });
  }
  const kok = evrakKlasoru();
  const yol = path.join(kok, kayit.dosya);
  if (!yol.startsWith(kok) || !fs.existsSync(yol)) {
    return new NextResponse("Yok", { status: 404 });
  }
  const icerik = fs.readFileSync(yol);
  const ad = kayit.ad.replace(/[\r\n"]/g, "");
  return new NextResponse(icerik, {
    headers: {
      "Content-Type": "application/octet-stream",
      "Content-Disposition": `attachment; filename="${ad}"`,
      "Cache-Control": "private, no-store",
    },
  });
}
