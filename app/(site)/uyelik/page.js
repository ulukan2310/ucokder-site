import { Sayfa } from "../Sayfa";
import { UyelikFormu } from "./UyelikFormu";

export const metadata = { title: "Üyelik başvurusu" };

const TURLER = new Set(["okul", "ogretmen", "yonetici"]);

export default async function Uyelik({ searchParams }) {
  const sorgu = await searchParams;
  const ilkTur = TURLER.has(sorgu.tur) ? sorgu.tur : "okul";
  return (
    <Sayfa
      baslik="Üyelik başvurusu"
      giris="Okul adına da, öğretmen ya da yönetici olarak kendi adına da başvurabilirsin. Başvuruyu yönetim kurulu inceler."
    >
      <UyelikFormu ilkTur={ilkTur} />
    </Sayfa>
  );
}
