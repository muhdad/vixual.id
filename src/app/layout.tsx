import type { Metadata } from "next";
// Impor font Google sudah dihapus

import "./globals.css";
import { Providers } from "./providers";

// Definisi font Google sudah dihapus

export const metadata: Metadata = {
  title: "VIXUAL - Creative Design Agency",
  description: "We craft visuals that demand attention.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      {/* Variabel font sudah dihapus dari className */}
      <body className="antialiased">
        {/* Wajib dibungkus Providers agar Auth jalan */}
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
