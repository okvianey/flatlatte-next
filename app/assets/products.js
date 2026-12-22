import { DEFAULT_PRICES, formatMXN } from "./pricing-data.mjs";
import imgCatalogo from "@/public/assets/img/products/catalogo-whatsapp.webp";
import imgWeb from "@/public/assets/img/products/pagina-web.webp";

export const products = [
  {
    id: "catalogo-whatsapp",
    name: "Catálogo de Ventas por WhatsApp",
    emoji: "📱",
    price: `Desde $${formatMXN(DEFAULT_PRICES["product:catalogo-whatsapp"])} MXN`,
    basePrice: DEFAULT_PRICES["product:catalogo-whatsapp"],
    image: imgCatalogo,
    audience: "Para negocios que venden por WhatsApp",

    tagline: "Tu catálogo digital listo en 48 horas",

    reassurance: [
      "Pago único de desarrollo",
      "Sin necesidad de una tienda en línea"
    ],

    description:
      "Comparte tus productos en un solo enlace y facilita que tus clientes hagan pedidos por WhatsApp, sin complicarte con una tienda en línea tradicional.",

    features: [
      "Hasta 2 secciones",
      "Catálogo con hasta 10 productos",
      "Botón directo a WhatsApp",
      "Subdominio flat latte incluido el primer año",
      // "Entrega en 48 horas",
      "2 revisiones incluidas",
      // "Video tutorial"
    ],

    renewalNote:
      `Renovación del enlace flat latte: $${formatMXN(DEFAULT_PRICES["renewal:flatlatte"])} MXN al año, a partir del segundo año. Sin cobros automáticos.`,

    cta: "Quiero mi catálogo",
    ejemplo: "https://bocanada.flatlatte.com/",
    type: "whatsapp",
    highlight: true
  },

  {
    id: "web-google-negocio",
    name: "Página Web Profesional + Google",
    emoji: "🌐",
    price: `Desde $${formatMXN(DEFAULT_PRICES["product:web-google-negocio"])} MXN`,
    basePrice: DEFAULT_PRICES["product:web-google-negocio"],
    image: imgWeb,
    audience: "Para negocios que buscan crecer",

    tagline: "Tu negocio con presencia propia en internet",

    reassurance: [
      "Pago único de desarrollo",
      "Dominio propio incluido"
    ],

    description:
      "Dale a tu negocio un espacio propio en internet para mostrar tus servicios, generar confianza y facilitar que nuevos clientes te encuentren.",

    features: [
      "Hasta 5 secciones",
      "Perfil de Google optimizado",
      "Conexión con WhatsApp",
      "Dominio y hospedaje incluidos por 1 año",
      "3 revisiones incluidas"
    ],

    renewalNote:
      `Renovación del dominio y hospedaje: $${formatMXN(DEFAULT_PRICES["renewal:custom"])} MXN al año, a partir del segundo año. Sin cobros automáticos.`,

    cta: "Quiero mi página web",
    ejemplo: "https://www.spanishwithmonse.com/",
    type: "web",
    highlight: false
  }
];


// EXTRAS

export const extras = [
  // 🧩 Extras rápidos
  {
    id: "copy",
    title: "Escribimos los textos por ti",
    description:
      "Redactamos los textos de tu página para explicar claramente qué vendes y cómo contactarte.",
    price: DEFAULT_PRICES["extra:copy"],
    level: "quick",
    availableFor: [ "web", "whatsapp" ],
  },
  {
    id: "optimizacion-seo",
    title: "Tu negocio aparece en Google",
    description:
      "Configuramos tu perfil para que más personas te encuentren cuando buscan tu servicio.",
    price: DEFAULT_PRICES["extra:optimizacion-seo"],
    level: "quick",
    availableFor: [ "whatsapp" ],
  },
  {
    id: "orders",
    title: "Recibir pedidos fácilmente",
    description:
      "Recibe pedidos en tu WhatsApp, de forma ordenada y fácil para ti y tus clientes.",
    price: DEFAULT_PRICES["extra:orders"],
    level: "quick",
    availableFor: [ "web" ],
  },
  // {
  //   id: "blog",
  //   title: "Blog inicial",
  //   description: "Tu sitio listo para crecer con contenido.",
  //   price: 1200,
  //   level: "quick",
  //   availableFor: ["web"],
  // },

  // ⚙️ Extra estructural
  // {
  //   id: "panel",
  //   title: "Panel de control fácil",
  //   description: "Haz cambios tú mismo sin pagar cada ajuste.",
  //   price: 2400,
  //   level: "structural",
  //   availableFor: ["web", "whatsapp"],
  // },
  {
    id: "domain",
    icon: "bi-pencil-square",
    title: "Dominio (tunegocio.com) + Hospedaje",
    description: "Tu marca con nombre profesional.",
    price: DEFAULT_PRICES["extra:domain"],
    availableFor: [ "whatsapp" ],
  },
  {
    id: "agenda",
    title: "Agenda que se llena sola",
    description:
      "Configuras tus horarios una vez y las reservas se acomodan automáticamente sin ajustes manuales.",
    price: DEFAULT_PRICES["extra:agenda"],
    availableFor: [ "web" ],
  },
];


// RENOVACIÓN ANUAL

export const mantenimientoPlans = [
  {
    title: "Enlace Flatlatte",
    price: DEFAULT_PRICES["renewal:flatlatte"],
    features: [
      "Enlace activo (tumarca.flatlatte.com)",
      "Mantenimiento técnico",
      "Respaldo de seguridad",
    ]
  },
  {
    title: "Enlace personalizado",
    price: DEFAULT_PRICES["renewal:custom"],
    features: [
      "Dominio (tunegocio.com) y hospedaje",
      "Mantenimiento técnico",
      "Respaldo de seguridad"
    ]
  }
];


// BUNDLES

export const bundles = [
  {
    id: "autonomo",
    title: "Pack Negocio Profesional",
    subtitle: "Todo lo que la mayoría de negocios agrega después",
    appliesTo: "web",
    extras: [ "copy", "orders" ],
    originalPrice: DEFAULT_PRICES["extra:copy"] + DEFAULT_PRICES["extra:orders"],
    bundlePrice: DEFAULT_PRICES["bundle:autonomo"],
    highlight: true
  },
  {
    id: "mas-alcance",
    title: "Más Alcance",
    subtitle: "Optimizado para que más personas te encuentren en Google",
    appliesTo: "whatsapp",
    extras: [ "copy", "optimizacion-seo", "domain" ],
    originalPrice: DEFAULT_PRICES["extra:copy"] + DEFAULT_PRICES["extra:optimizacion-seo"] + DEFAULT_PRICES["extra:domain"],
    bundlePrice: DEFAULT_PRICES["bundle:mas-alcance"],
    highlight: true
  },
];