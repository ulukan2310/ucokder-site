import "./globals.css";

export const metadata = {
  title: "UÇOKDER",
  description: "Uçuş Okulları ve Eğitim Kurumları Derneği",
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
