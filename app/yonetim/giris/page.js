import { redirect } from "next/navigation";
import { girisVar } from "@/lib/auth";
import { girisYap } from "./actions";

export const dynamic = "force-dynamic";

export const metadata = { title: "Yönetim girişi" };

export default async function Giris({ searchParams }) {
  if (await girisVar()) redirect("/yonetim");
  const sorgu = await searchParams;
  return (
    <main className="cerceve">
      <h1>Yönetim</h1>
      {sorgu.hata ? <p className="not hata">Parola yanlış.</p> : null}
      <form action={girisYap}>
        <label htmlFor="parola">Parola</label>
        <input id="parola" name="parola" type="password" autoComplete="current-password" required />
        <button type="submit">Giriş</button>
      </form>
    </main>
  );
}
