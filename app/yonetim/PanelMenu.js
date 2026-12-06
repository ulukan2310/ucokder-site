"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cikisYap } from "./giris/actions";

const LINKS = [
  ["/yonetim", "Yazılar"],
  ["/yonetim/haberler", "Haberler"],
  ["/yonetim/ilanlar", "Pilot alımları"],
  ["/yonetim/takipciler", "Takipçiler"],
  ["/yonetim/basvurular", "Başvurular"],
  ["/yonetim/uyeler", "Üyeler"],
  ["/yonetim/evrak", "Evrak"],
  ["/yonetim/iletisim", "İletişim"],
];

export function PanelMenu() {
  const yol = usePathname();
  return (
    <header className="panel-ust">
      <div className="panel-ic">
        <strong>Yönetim</strong>
        <nav>
          {LINKS.map(([href, ad]) => {
            const burada = href === "/yonetim" ? yol === "/yonetim" : yol.startsWith(href);
            return (
              <Link key={href} href={href} className={burada ? "burada" : ""}>
                {ad}
              </Link>
            );
          })}
        </nav>
        <Link href="/" className="siteye">
          Siteyi gör
        </Link>
        <form action={cikisYap}>
          <button className="cikis" type="submit">
            Çıkış
          </button>
        </form>
      </div>
    </header>
  );
}
