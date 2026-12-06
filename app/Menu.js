"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  ["/pilot-alimlari", "Pilot alımları"],
  ["/haberler", "Haberler"],
  ["/uyeler", "Üyeler"],
  ["/iletisim", "İletişim"],
];

export function Menu() {
  const yol = usePathname();
  return (
    <nav className="menu" aria-label="Ana menü">
      {LINKS.map(([href, ad]) => (
        <Link key={href} href={href} aria-current={yol.startsWith(href) ? "page" : undefined}>
          {ad}
        </Link>
      ))}
      <Link href="/uyelik" className="dugme sari kucuk">
        Üye ol
      </Link>
    </nav>
  );
}
