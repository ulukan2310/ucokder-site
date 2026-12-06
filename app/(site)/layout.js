import Link from "next/link";
import { Menu } from "../Menu";
import { ayarlar } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function SiteLayout({ children }) {
  const site = await ayarlar();
  return (
    <>
      <header className="ust">
        <div className="ust-ic">
          <Link href="/" aria-label={site.ad}>
            <img className="logo" src="/logo.jpg" alt="" />
          </Link>
          <Menu />
        </div>
      </header>
      <main className="cerceve">{children}</main>
      <footer className="alt">
        <span>{site.ad}</span>
        <Link href="/yonetim">Yönetim</Link>
      </footer>
    </>
  );
}
