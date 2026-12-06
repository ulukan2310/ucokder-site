import Link from "next/link";
import { Menu } from "../Menu";
import { Logo } from "../Logo";
import { ayarlar } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function SiteLayout({ children }) {
  const site = await ayarlar();
  return (
    <>
      <header className="ust">
        <div className="ust-ic">
          <Link href="/" className="logo-bag" aria-label={`${site.ad}, ana sayfa`}>
            <Logo />
          </Link>
          <Menu />
        </div>
      </header>
      <main>{children}</main>
      <footer className="alt">
        <div className="alt-ic">
          <div>
            <Logo />
            <p>{site.ad}</p>
          </div>
          <nav aria-label="Alt menü">
            <Link href="/uyelik">Üyelik başvurusu</Link>
            <Link href="/pilot-alimlari">Pilot alımları</Link>
            <Link href="/haberler">Haberler</Link>
            <Link href="/iletisim">İletişim</Link>
            <Link href="/kvkk">Kişisel veriler</Link>
            <Link href="/yonetim">Yönetim</Link>
          </nav>
        </div>
      </footer>
    </>
  );
}
