import { Space_Grotesk, DM_Sans } from "next/font/google";
import "@/globals.css";

import PricingProvider from "@/components/pricing/PricingProvider";
import AOSProvider from "@/components/ui/AOSProvider";

import HeaderRouter from "@/components/sections/HeaderRouter";

import Footer from "@/components/sections/Footer";
import FooterSocios from "@/components/sections/FooterSocios";
import FooterRouter from "@/components/sections/FooterRouter";

import { siteConfig } from "@/assets/seo";

import GoogleAnalytics
  from "@/components/analytics/GoogleAnalytics";

const spaceGrotesk = Space_Grotesk({
  subsets: [ "latin" ],
  variable: "--font-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: [ "latin" ],
  variable: "--font-body",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(siteConfig.url),

  title: {
    default: `${siteConfig.title} | flat latte`,
    template: "%s | flat latte",
  },

  description: siteConfig.description,

  applicationName: "flat latte",

  authors: [
    {
      name: "flat latte",
      url: siteConfig.url,
    },
  ],

  creator: "flat latte",
  publisher: "flat latte",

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
    title: `${siteConfig.title} | flat latte`,
    description: siteConfig.description,
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    type: "website",
    images: [
      {
        url: siteConfig.image,
        width: 1200,
        height: 630,
        alt: "flat latte - Desarrollo web para pequeños negocios",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.title} | flat latte`,
    description: siteConfig.description,
    images: [ siteConfig.image ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">

      <body
        className={`${spaceGrotesk.variable}
          ${dmSans.variable} relative`}
      >

        <PricingProvider>
        <HeaderRouter />

        <AOSProvider>
          {children}
        </AOSProvider>

        <FooterRouter
          mainFooter={<Footer />}
          sociosFooter={<FooterSocios />}
        />

        <GoogleAnalytics />
        </PricingProvider>

      </body>

    </html>
  );
}