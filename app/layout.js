import { Space_Grotesk, DM_Sans } from "next/font/google";
import "@/globals.css";

import AOSProvider from "@/components/ui/AOSProvider";
import Header from "@/components/sections/Header";
import Footer from "@/components/sections/Footer";
import { siteConfig } from "@/assets/seo";
import GoogleAnalytics
  from "@/components/analytics/GoogleAnalytics";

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
  metadataBase: new URL(siteConfig.url),

  title: {
    default: `${siteConfig.title} | Flat Latte`,
    template: "%s | Flat Latte",
  },

  description: siteConfig.description,

  applicationName: "Flat Latte",

  authors: [
    {
      name: "Flat Latte",
      url: siteConfig.url,
    },
  ],

  creator: "Flat Latte",
  publisher: "Flat Latte",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    title: `${siteConfig.title} | Flat Latte`,
    description: siteConfig.description,
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    type: "website",
    images: [
      {
        url: siteConfig.image,
        width: 1200,
        height: 630,
        alt: "Flat Latte - Desarrollo web para pequeños negocios",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.title} | Flat Latte`,
    description: siteConfig.description,
    images: [siteConfig.image],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">

      <body
        className={`${spaceGrotesk.variable} ${dmSans.variable} relative`}
      >

        <Header />

        <AOSProvider>
          {children}
        </AOSProvider>

        <Footer />

        <GoogleAnalytics />

      </body>

    </html>
  );
}