import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lulja Luxury – Sallë Luksoze & Shërbim Premium",
  description: "Lulja Luxury – salla juaj e zgjedhur për dasma, evente dhe festa të paharruara. Shërbim i jashtëzakonshëm, ambient elegant dhe luksuoz.",
  keywords: "Lulja Luxury, sallë dasme, evente, luksuoz, premium, Maqedoni",
  openGraph: {
    title: "Lulja Luxury",
    description: "Salla juaj luksoze për momente të paharruara",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="sq">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Lato:wght@300;400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
