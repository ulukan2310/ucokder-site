import Link from "next/link";

export default function Bulunamadi() {
  return (
    <main className="govde">
      <h1>Sayfa yok</h1>
      <p>Aradığın sayfa burada durmuyor.</p>
      <Link className="don" href="/">
        Ana sayfaya dön
      </Link>
    </main>
  );
}
