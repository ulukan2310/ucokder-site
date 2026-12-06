import Link from "next/link";
import { Menu } from "../Menu";
import { Logo } from "../Logo";
import { ayarlar } from "@/lib/db";

export const dynamic = "force-dynamic";

const ILGILI = [
  ["/uyelik", "Üyelik başvurusu"],
  ["/pilot-alimlari", "Pilot alımları"],
  ["/haberler", "Haberler"],
  ["/uyeler", "Üyeler"],
  ["/iletisim", "İletişim"],
];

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
      <section className="ilgili" aria-labelledby="ilgili-baslik">
        <h2 id="ilgili-baslik">İlgili sayfalar</h2>
        <nav aria-label="İlgili sayfalar">
          {ILGILI.map(([href, ad]) => (
            <Link key={href} href={href}>
              {ad}
            </Link>
          ))}
        </nav>
      </section>
      <footer className="alt">
        <div className="alt-ic">
          <div className="alt-logo">
            <Logo />
            <p>{site.ad}</p>
          </div>
          <div>
            <h2>Bizimle iletişime geçin</h2>
            {site.adres ? <p className="adres">{site.adres}</p> : null}
            {site.telefon ? (
              <p>
                <a href={`tel:${site.telefon.replace(/\s/g, "")}`}>{site.telefon}</a>
              </p>
            ) : null}
            {site.eposta ? (
              <p>
                <a href={`mailto:${site.eposta}`}>{site.eposta}</a>
              </p>
            ) : null}
          </div>
          <div>
            <h2>Üye olmak için başvurun</h2>
            <p>Okul, öğretmen ya da yönetici olarak başvurabilirsin.</p>
            <p>
              <Link href="/uyelik">Üyelik başvurusu</Link>
            </p>
          </div>
        </div>
        <div className="alt-son">
          <Link href="/kvkk">Kişisel verilerin korunması</Link>
          <Link href="/iletisim">İletişim</Link>
          <Link href="/yonetim">Yönetim</Link>
        </div>
      </footer>
    </>
  );
}
