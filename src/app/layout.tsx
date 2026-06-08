import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap"
});

export const metadata: Metadata = {
  title: {
    default: "Memória Viva",
    template: "%s | Memória Viva"
  },
  description:
    "Memorial digital dedicado as vitimas do nazismo e do Holocausto, preservando historias, documentos e memorias para educar futuras geracoes.",
  openGraph: {
    title: "Memória Viva",
    description:
      "Memorial digital dedicado as vitimas do nazismo e do Holocausto, preservando historias, documentos e memorias para educar futuras geracoes.",
    type: "website",
    locale: "pt_BR"
  },
  twitter: {
    card: "summary_large_image",
    title: "Memória Viva",
    description:
      "Memorial digital dedicado as vitimas do nazismo e do Holocausto, preservando historias, documentos e memorias para educar futuras geracoes."
  },
  metadataBase: new URL("https://memoriaviva.local")
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased`}>
        <div className="page-shell">
          <Header />
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
