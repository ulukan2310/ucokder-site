"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  ["/", "Ana sayfa"],
  ["/haberler", "Haberler"],
  ["/uyeler", "Üyeler"],
  ["/iletisim", "İletişim"],
];

export function Menu() {
  const yol = usePathname();
  return (
    <nav className="menu">
      {LINKS.map(([href, ad]) => {
        const burada = href === "/" ? yol === "/" : yol.startsWith(href);
        return (
          <Link key={href} href={href} className={burada ? "burada" : ""}>
            {ad}
          </Link>
        );
      })}
    </nav>
  );
}
