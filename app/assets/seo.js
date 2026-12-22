export const siteConfig = {
  name: "flat latte",
  url: "https://flatlatte.com",
  locale: "es_MX",

  title: "Diseño de páginas web para pequeños negocios",

  description:
    "Creamos páginas web y catálogos para vender por WhatsApp. Proyectos desde $1,900 MXN. Desde Coatzacoalcos, Veracruz, para todo México.",

  image: "/assets/img/og-flatlatte.jpg",
};

export function createPageMetadata({
  title = siteConfig.title,
  description = siteConfig.description,
  path = "/",
  image = siteConfig.image,
} = {}) {
  const fullTitle = `${title} | ${siteConfig.name}`;

  return {
    title,
    description,

    alternates: {
      canonical: path,
    },

    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type: "website",
      images: [
        {
          url: image,
          alt: `${title} - flat latte`,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ image ],
    },
  };
}