import { Archivo } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  display: "swap",
  variable: "--yazi-tipi",
});

export const metadata = {
  title: { default: "UÇOKDER", template: "%s | UÇOKDER" },
  description: "Uçuş Okulları ve Eğitim Kurumları Derneği",
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr" className={archivo.variable}>
      <body>{children}</body>
    </html>
  );
}
