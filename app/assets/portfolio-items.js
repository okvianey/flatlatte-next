import { portfolioImages } from "@/assets/imagesProjects";

// ========================================
// EXPORTACIONES INDIVIDUALES EXISTENTES
// ========================================

export const himnapp = {
  title: "himnapp",
  type: "app web",
  description: "",
  img: "public/assets/img/portfolio/himnapp-3.jpg",
  href: "/portfolio/himnapp/",
  url: "https://himnapp.flatlatte.com/"
};

export const swmonse = {
  title: "Spanish with Monse",
  type: "Website",
  description: "",
  img: "assets/image/swmonse-2.jpg",
  href: "/portfolio/swmonse/",
  url: "https://www.spanishwithmonse.com/"
};

export const temperamentos = {
  title: "Temperamentos",
  type: "app web",
  description: "",
  tags: ["html/css", "javascript", "nextjs", "tailwind"],
  img: "url(/image/temperamentos-2.jpg)",
  href: "/portfolio/temperamentos/",
  url: "https://okvianey.github.io/temperamentos/"
};

export const focusNow = {
  title: "Focus Now",
  type: "app web",
  description: "",
  tags: ["html/css", "javascript", "react"],
  img: "url(/image/focus-now/focusnow-app.jpg)",
  href: "/portfolio/focusNow/",
  url: ""
};

export const pieb = {
  title: "PIEB Co",
  type: "web",
  description: "",
  tags: ["html/css", "javascript", "wordpress"],
  img: "url(/image/pieb-3.jpg)",
  href: "/portfolio/pieb/",
  url: "https://www.iglesiabautistacoatza.com/"
};

export const himnappweb = {
  title: "Himnapp - website",
  type: "web",
  description: "",
  tags: ["html/css", "javascript", "bootstrap"],
  img: "url(/image/himnappweb-3.jpg)",
  href: "/portfolio/himnappweb/",
  url: "https://okvianey.github.io/himnappweb/"
};

export const sucval = {
  title: "SUCVAL",
  type: "web",
  description: "",
  tags: ["html/css", "javascript", "bootstrap"],
  img: "url(/image/sucval.jpg)",
  href: "/portfolio/sucval/",
  url: "https://sucval.flatlatte.com/"
};

export const algodon = {
  title: "Algodón de Azúcar",
  type: "web",
  description: "",
  tags: ["html/css", "javascript", "bootstrap"],
  img: "url(/image/algodon.jpg)",
  href: "/portfolio/algodon/",
  url: "https://himnapp.flatlatte.com/"
};

export const losdaners = {
  title: "Los Daners",
  type: "web",
  description: "",
  tags: ["html/css", "javascript", "bootstrap"],
  img: "url(/image/los-daners-1.jpg)",
  href: "/portfolio/losdaners/",
  url: "https://losdaners.flatlatte.com/"
};

export const localespalmitas = {
  title: "Locales Palmitas",
  type: "web",
  description: "",
  tags: ["html/css", "javascript", "bootstrap"],
  img: "url(/image/localespalmitas.jpg)",
  href: "/portfolio/localespalmitas/",
  url: "https://localespalmitas.flatlatte.com/"
};

// ========================================
// PORTAFOLIO PRINCIPAL
// ========================================

export const portfolioItems = [
  {
    title: "himnapp",
    type: "app web",
    category: "Aplicación web · Música",

    description:
      "Una aplicación web para facilitar la consulta de himnos.",

    tags: ["gatsby", "mui"],
    img: portfolioImages["himnapp-3.jpg"],
    href: "/proyectos/himnapp/",
    url: "https://himnapp.flatlatte.com/",
    showHome: ""
  },

  {
    title: "PIEB",
    type: "web",
    category: "Página web · Organización religiosa",

    description:
      "Un espacio digital para compartir información de la iglesia y conectar con su comunidad.",

    solution:
      "Una página web que reúne la información de la organización en un espacio accesible desde internet.",

    tags: ["html/css", "javascript", "wordpress"],
    img: portfolioImages["pieb-3.jpg"],
    href: "/proyectos/pieb/",
    url: "https://www.iglesiabautistacoatza.com/",
    showHome: ""
  },

  {
    title: "Locales Palmitas",
    type: "web",
    category: "Página web · Inmobiliaria",

    description:
      "Una presencia digital para mostrar espacios comerciales en renta y conectar con posibles arrendatarios.",

    challenge:
      "Presentar los espacios comerciales disponibles y facilitar que las personas interesadas conozcan sus características y ubicación.",

    solution:
      "Una página web que reúne fotografías, información de los locales y opciones de contacto en un espacio accesible desde cualquier dispositivo.",

    features: [
      "Presentación de espacios comerciales",
      "Fotografías de los locales",
      "Información de ubicación",
      "Opciones de contacto",
      "Diseño adaptable a dispositivos móviles"
    ],

    tags: ["html/css", "javascript", "bootstrap"],
    img: portfolioImages["localespalmitas.jpg"],
    homeImage: portfolioImages["localespalmitas-mockup"],

    gallery: [
      portfolioImages["localespalmitas.jpg"]
    ],

    productId: "web-google-negocio",
    href: "/proyectos/locales-palmitas/",
    url: "https://localespalmitas.flatlatte.com/",
    showHome: "2"
  },

  {
    title: "Spanish with Monse",
    type: "Website",
    category: "Página web · Servicios profesionales",

    description:
      "Una página profesional para presentar sus clases de español, generar confianza y facilitar la reserva de clases de prueba.",

    challenge:
      "Presentar sus servicios de enseñanza de español en un espacio propio, explicar su metodología y conectar con estudiantes potenciales.",

    solution:
      "Una página web bilingüe que presenta su experiencia, servicios, metodología de enseñanza y testimonios de estudiantes, con acceso a la reserva de clases de prueba.",

    features: [
      "Presentación de servicios y metodología",
      "Contenido en español e inglés",
      "Testimonios de estudiantes",
      "Acceso a reseñas de italki",
      "Reserva de clases de prueba",
      "Diseño responsive"
    ],

    tags: ["html/css", "javascript", "nextjs"],
    img: portfolioImages["swmonse-3.jpg"],
    homeImage: portfolioImages["swmonse-mockup"],

    gallery: [
      portfolioImages["swmonse-2.jpg"],
      portfolioImages["swmonse-3.jpg"]
    ],

    productId: "web-google-negocio",
    href: "/proyectos/spanish-with-monse/",
    url: "https://www.spanishwithmonse.com/",
    showHome: "1"
  },

  {
    title: "Bocanada",
    type: "app web",
    category: "Catálogo digital · Repostería",

    description:
      "Un catálogo digital para consultar productos, conocer su disponibilidad y realizar pedidos por WhatsApp.",

    challenge:
      "Simplificar la presentación de los productos de repostería y facilitar el proceso de pedidos sin depender de conversaciones extensas por mensaje.",

    solution:
      "Desarrollamos un catálogo digital con filtros de productos, disponibilidad, carrito de pedidos y cálculo de envío, conectado directamente a WhatsApp.",

    features: [
      "Catálogo digital de productos",
      "Filtros por categoría",
      "Consulta de disponibilidad",
      "Carrito de pedidos",
      "Cálculo de costos de envío",
      "Envío de pedidos por WhatsApp",
      "Diseño adaptable a dispositivos móviles"
    ],

    tags: ["Next.js", "Tailwind"],
    img: portfolioImages["bocanada-2.jpg"],
    homeImage: portfolioImages["bocanada-mockup"],

    gallery: [
      portfolioImages["bocanada-2.jpg"]
    ],

    productId: "catalogo-whatsapp",
    href: "/proyectos/bocanada/",
    url: "https://bocanada.flatlatte.com",
    showHome: "0"
  },

  {
    title: "CASAS",
    type: "app web",
    category: "Aplicación web",

    description:
      "Un proyecto de desarrollo web personalizado.",

    tags: ["Next.js", "Tailwind"],
    img: portfolioImages["casas-2.jpg"],

    gallery: [
      portfolioImages["casas-1.jpg"]
    ],

    href: "/proyectos/casas/",
    url: "https://casas.flatlatte.com",
    showHome: ""
  },

  {
    title: "SUCVAL",
    type: "web",
    category: "Página web · Negocios",

    description:
      "Un sitio web para dar presencia digital al negocio y facilitar el acceso a su información.",

    tags: ["html/css", "javascript", "bootstrap"],
    img: portfolioImages["sucval.jpg"],
    href: "/proyectos/sucval/",
    url: "https://sucval.flatlatte.com/",
    showHome: ""
  },

  {
    title: "Algodón de Azúcar",
    slug: "algodon-de-azucar",
    type: "web",
    category: "Página web · Productos personalizados",

    description:
      "Una página web para exhibir diseños personalizados y facilitar las solicitudes de cotización.",

    challenge:
      "Mostrar los trabajos realizados y explicar cómo los clientes pueden solicitar prendas personalizadas.",

    solution:
      "Una página visual que presenta la colección de diseños, explica el proceso creativo y facilita las solicitudes de cotización.",

    features: [
      "Galería de diseños",
      "Presentación del proceso creativo",
      "Acceso a solicitudes de cotización",
      "Diseño adaptable a celulares"
    ],

    tags: ["html/css", "javascript", "bootstrap"],
    img: portfolioImages["algodon.jpg"],
    productId: "web-google-negocio",
    href: "/proyectos/algodon-de-azucar/",
    url: "https://algodondeazucar.flatlatte.com/",
    showHome: ""
  },

  {
    title: "Los Daners",
    type: "web",
    category: "Página web · Música y artistas",

    description:
      "Un espacio digital para compartir la historia de la banda, su música y sus plataformas digitales.",

    challenge:
      "Reunir la identidad, la historia y los enlaces musicales de la banda en un sitio propio.",

    solution:
      "Una página web que refleja la identidad visual de Los Daners y conecta a sus seguidores con su música e historia.",

    features: [
      "Presentación de la banda",
      "Historia del proyecto musical",
      "Galería fotográfica",
      "Enlaces a plataformas digitales",
      "Diseño responsive"
    ],

    tags: ["html/css", "javascript", "bootstrap"],
    img: portfolioImages["los-daners-1.jpg"],
    href: "/proyectos/los-daners/",
    url: "https://losdaners.flatlatte.com/",
    showHome: ""
  },

  // {
  //   title: "Temperamentos",
  //   type: "app web",
  //   description: "",
  //   tags: ["html/css", "javascript", "nextjs", "tailwind"],
  //   img: portfolioImages["temperamentos-2.jpg"],
  //   href: "/proyectos/temperamentos/",
  //   url: "https://okvianey.github.io/temperamentos/",
  //   showHome: ""
  // },
];