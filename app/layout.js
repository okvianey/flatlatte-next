import { Space_Grotesk, DM_Sans } from "next/font/google";
import "@/globals.css";

import AOSProvider from "@/components/ui/AOSProvider";
import Header from "@/components/sections/Header";
import Footer from "@/components/sections/Footer";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata = {
  title: "Flat Latte - Desarrollo Web",
  description:
    "Creamos páginas web y soluciones digitales para pequeños negocios en México.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="es-MX"
      className={`${spaceGrotesk.variable} ${dmSans.variable}`}
    >
      <body className="relative">

        <Header />

        <AOSProvider>
          {children}
        </AOSProvider>

        <Footer />

      </body>
    </html>
  );
}