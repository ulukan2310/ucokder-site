import { ayarlar } from "@/lib/db";
import { Sayfa } from "../Sayfa";

export const dynamic = "force-dynamic";

export const metadata = { title: "Kişisel veriler" };

export default async function Kvkk() {
  const site = await ayarlar();
  return (
    <Sayfa baslik="Kişisel veriler" giris="Sitedeki formlara yazdığın bilgilerle ne yaptığımızı burada anlatıyoruz.">
      <div className="yazi">
        <h2>Veriyi kim tutar</h2>
        <p>{site.ad} (UÇOKDER). Adres ve iletişim bilgileri İletişim sayfasındadır.</p>

        <h2>Hangi bilgileri alıyoruz</h2>
        <p>
          Üyelik başvurusunda: ad soyad, kurum, görev, şehir, telefon, e-posta ve yazdığın not. Pilot
          alımı takip kaydında: ad, e-posta ve telefon. Yazmadığın hiçbir bilgiyi toplamıyoruz.
        </p>

        <h2>Ne için kullanıyoruz</h2>
        <p>
          Üyelik başvurusundaki bilgileri başvuruyu değerlendirmek ve sana dönmek için kullanırız.
          Takip kaydındaki bilgileri yalnızca pilot alımı duyurularını sana iletmek için kullanırız.
          Bu işlemleri açık rızana dayanarak yaparız.
        </p>

        <h2>Kimle paylaşıyoruz</h2>
        <p>
          Bilgilerini reklam ya da pazarlama için kimseye vermeyiz. Kayıtlar, sitenin barındırıldığı
          hizmet sağlayıcının sunucularında tutulur ve yalnızca dernek yönetimi görür.
        </p>

        <h2>Kaydını sildirmek ya da görmek istersen</h2>
        <p>
          6698 sayılı Kanun'un 11. maddesindeki haklarını kullanmak, kaydını görmek, düzelttirmek ya
          da sildirmek için{" "}
          {site.eposta ? <a href={`mailto:${site.eposta}`}>{site.eposta}</a> : "İletişim sayfasındaki adrese"}{" "}
          yazman yeter. Rızanı dilediğin zaman geri alabilirsin.
        </p>
      </div>
    </Sayfa>
  );
}
