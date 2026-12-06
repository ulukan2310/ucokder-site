import { Cabin } from "next/font/google";
import "./globals.css";

const cabin = Cabin({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--yazi-tipi",
});

export const metadata = {
  title: { default: "UÇOKDER", template: "%s | UÇOKDER" },
  description: "Uçuş Okulları ve Eğitim Kurumları Derneği",
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr" className={cabin.variable}>
      <body>{children}</body>
    </html>
  );
}
