import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lulja Luxury - Sallë Luksoze & Shërbim Premium",
  description:
    "Lulja Luxury - salla juaj e zgjedhur për dasma, evente dhe festa të paharruara. Shërbim i jashtëzakonshëm, ambient elegant dhe luksoz.",
  keywords: "Lulja Luxury, sallë dasme, evente, luksoz, premium, Maqedoni",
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
      <body>{children}</body>
    </html>
  );
}
