import { NextResponse } from "next/server";
import { redirect } from "next/navigation";
import { girisVar } from "@/lib/auth";
import { evrakIcerik } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(_istek, { params }) {
  if (!(await girisVar())) redirect("/yonetim/giris");
  const { id } = await params;
  const sonuc = await evrakIcerik(id);
  if (!sonuc) return new NextResponse("Yok", { status: 404 });
  const ad = sonuc.kayit.ad.replace(/[\r\n"]/g, "");
  return new NextResponse(sonuc.icerik, {
    headers: {
      "Content-Type": "application/octet-stream",
      "Content-Disposition": `attachment; filename="${ad}"`,
      "Cache-Control": "private, no-store",
    },
  });
}
