export default function StructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",

    "@id": "https://flatlatte.com/#organization",

    name: "Flat Latte",
    url: "https://flatlatte.com",

    logo:
      "https://flatlatte.com/assets/img/logo-black-a.png",

    description:
      "Estudio de diseño y desarrollo web para pequeños negocios en México.",

    telephone: "+529223400366",

    foundingLocation: {
      "@type": "Place",
      name: "Coatzacoalcos, Veracruz, México",
    },

    areaServed: {
      "@type": "Country",
      name: "México",
    },

    sameAs: [
      "https://www.instagram.com/okflatlatte/",
      "https://www.facebook.com/okflatlatte/",
    ],

    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Servicios de Flat Latte",

      itemListElement: [
        {
          "@type": "Offer",
          price: 1900,
          priceCurrency: "MXN",

          itemOffered: {
            "@type": "Service",
            name: "Catálogo de Ventas por WhatsApp",
            url: "https://flatlatte.com/#product",
          },
        },
        {
          "@type": "Offer",
          price: 4500,
          priceCurrency: "MXN",

          itemOffered: {
            "@type": "Service",
            name: "Página Web Profesional + Google",
            url: "https://flatlatte.com/#product",
          },
        },
      ],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}