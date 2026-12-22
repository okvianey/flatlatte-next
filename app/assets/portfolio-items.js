import { portfolioImages } from '@/assets/imagesProjects';

export const portfolioItems = [

  // ==========================================
  // BOCANADA
  // ==========================================

  {
    title: 'Bocanada',
    slug: 'bocanada',
    type: 'app web',
    category: 'Catálogo de ventas por WhatsApp',

    description:
      'Un catálogo digital que facilita la consulta de productos y permite realizar pedidos directamente por WhatsApp.',

    challenge:
      'Mostrar los productos de una repostería artesanal, organizar los pedidos y facilitar la comunicación con sus clientes sin depender de una tienda en línea tradicional.',

    solution:
      'Desarrollamos un catálogo digital que permite explorar productos, seleccionar cantidades y enviar pedidos organizados directamente a WhatsApp.',

    features: [
      'Catálogo digital de productos',
      'Filtro por categorías',
      'Disponibilidad de productos',
      'Carrito de pedidos',
      'Cálculo de costos de envío',
      'Pedidos directamente por WhatsApp',
      'Diseño adaptable a dispositivos móviles',
    ],

    tags: [ 'Next.js', 'Tailwind CSS' ],

    img: portfolioImages[ 'bocanada-mockup' ],
    homeImage: portfolioImages[ 'bocanada-mockup' ],

    gallery: [
      portfolioImages[ 'bocanada-2.jpg' ],
    ],

    href: '/proyectos/bocanada/',
    url: 'https://bocanada.flatlatte.com',

    productId: 'catalogo-whatsapp',

    seoTitle:
      "Catálogo digital de repostería con pedidos por WhatsApp",

    seoDescription:
      "Conoce Bocanada, un catálogo digital de repostería desarrollado por flat latte para mostrar productos, gestionar pedidos y facilitar las ventas por WhatsApp.",
    showHome: '0',
    showPortfolio: true,
  },


  // ==========================================
  // SPANISH WITH MONSE
  // ==========================================

  {
    title: 'Spanish with Monse',
    slug: 'spanish-with-monse',
    type: 'Website',
    category: 'Página web para servicios profesionales',

    description:
      'Una presencia digital profesional para conectar a una profesora de español con estudiantes de diferentes partes del mundo.',

    challenge:
      'Comunicar el valor de las clases privadas de español, transmitir confianza y facilitar el contacto con nuevos estudiantes internacionales.',

    solution:
      'Creamos una página web bilingüe que presenta su metodología, experiencia y servicios de forma clara y cercana, facilitando la reserva de una clase de prueba.',

    features: [
      'Sitio web bilingüe',
      'Presentación de servicios',
      'Información sobre la metodología de enseñanza',
      'Acceso a reseñas y experiencia profesional',
      'Llamadas a la acción para reservar clases',
      'Diseño responsive',
    ],

    tags: [ 'Next.js', 'Tailwind CSS' ],

    img: portfolioImages[ 'swmonse-mockup' ],
    homeImage: portfolioImages[ 'swmonse-mockup' ],

    gallery: [
      portfolioImages[ 'swmonse-2.jpg' ],
      portfolioImages[ 'swmonse-3.jpg' ],
    ],

    href: '/proyectos/spanish-with-monse/',
    url: 'https://www.spanishwithmonse.com/',

    productId: 'web-google-negocio',

    showHome: '1',
    showPortfolio: true,
  },


  // ==========================================
  // LOCALES PALMITAS
  // ==========================================

  {
    title: 'Locales Palmitas',
    slug: 'locales-palmitas',
    type: 'web',
    category: 'Página web inmobiliaria',

    description:
      'Un espacio digital para mostrar locales comerciales en renta y facilitar el contacto con potenciales arrendatarios.',

    challenge:
      'Centralizar la información de los espacios disponibles y permitir que las personas conozcan sus características antes de solicitar informes.',

    solution:
      'Diseñamos un sitio web que presenta los inmuebles, destaca sus características y facilita la comunicación con las personas interesadas.',

    features: [
      'Presentación de espacios comerciales',
      'Fotografías de los inmuebles',
      'Información de ubicación',
      'Características y beneficios',
      'Acceso directo a contacto',
      'Diseño adaptable a celulares',
    ],

    tags: [ 'HTML', 'CSS', 'JavaScript', 'Bootstrap' ],

    img: portfolioImages[ 'localespalmitas-mockup' ],
    homeImage: portfolioImages[ 'localespalmitas-mockup' ],

    gallery: [
      portfolioImages[ 'localespalmitas.jpg' ],
    ],

    href: '/proyectos/locales-palmitas/',
    url: 'https://localespalmitas.flatlatte.com/',

    productId: 'web-google-negocio',

    showHome: '2',
    showPortfolio: true,
  },


  // ==========================================
  // ALGODÓN DE AZÚCAR
  // ==========================================

  {
    title: 'Algodón de Azúcar',
    slug: 'algodon-de-azucar',
    type: 'web',
    category: 'Página web para emprendimientos',

    description:
      'Una página web que refleja la personalidad de una marca dedicada a crear prendas y calzado pintados a mano.',

    challenge:
      'Mostrar el valor de los productos personalizados, explicar el proceso creativo y facilitar las solicitudes de cotización.',

    solution:
      'Creamos una experiencia visual que destaca los diseños de la marca, presenta su proceso de trabajo y guía a los visitantes hacia el contacto directo.',

    features: [
      'Presentación de marca',
      'Galería de productos y diseños',
      'Explicación del proceso de personalización',
      'Acceso a cotizaciones',
      'Diseño adaptado a la identidad del negocio',
      'Diseño responsive',
    ],

    tags: [ 'HTML', 'CSS', 'JavaScript', 'Bootstrap' ],

    img: portfolioImages[ 'algodon-mockup' ],
    homeImage: portfolioImages[ 'algodon-mockup' ],

    gallery: [
      portfolioImages[ 'algodon.jpg' ],
    ],

    href: '/proyectos/algodon-de-azucar/',
    url: 'https://algodondeazucar.flatlatte.com/',

    productId: 'web-google-negocio',

    showHome: '',
    showPortfolio: true,
  },


  // ==========================================
  // HIMNAPP
  // ==========================================

  {
    title: 'Himnapp',
    slug: 'himnapp',
    type: 'app web',
    category: 'Aplicación web',

    description:
      'Un himnario digital diseñado para encontrar y consultar himnos de manera rápida, sencilla y accesible.',

    challenge:
      'Facilitar la consulta de himnos desde cualquier dispositivo, evitando la necesidad de buscar manualmente en un himnario físico.',

    solution:
      'Desarrollamos una aplicación web con una interfaz minimalista, buscador de himnos y navegación sencilla, priorizando la facilidad de uso.',

    features: [
      'Buscador de himnos',
      'Consulta por número y título',
      'Lectura optimizada',
      'Modo oscuro',
      'Opciones para compartir',
      'Interfaz adaptable a dispositivos móviles',
    ],

    tags: [ 'Gatsby', 'React', 'Material UI' ],

    img: portfolioImages[ 'himnapp-mockup' ],
    homeImage: portfolioImages[ 'himnapp-mockup' ],

    gallery: [
      portfolioImages[ 'himnapp-3.jpg' ],
    ],

    href: '/proyectos/himnapp/',
    url: 'https://himnapp.flatlatte.com/',

    showHome: '',
    showPortfolio: true,
  },


  // ==========================================
  // LOS DANERS
  // ==========================================

  {
    title: 'Los Daners',
    slug: 'los-daners',
    type: 'web',
    category: 'Página web para proyectos musicales',

    description:
      'Un espacio digital que reúne la identidad, historia y música de una banda en un solo lugar.',

    challenge:
      'Crear un punto de encuentro digital donde los seguidores puedan conocer la historia del proyecto y acceder a sus plataformas musicales.',

    solution:
      'Diseñamos una página web con un enfoque visual y minimalista, utilizando la fotografía como protagonista y respetando la identidad de la banda.',

    features: [
      'Presentación del proyecto musical',
      'Historia de la banda',
      'Galería fotográfica',
      'Enlaces a plataformas musicales',
      'Integración de redes sociales',
      'Diseño responsive',
    ],

    tags: [ 'HTML', 'CSS', 'JavaScript', 'Bootstrap' ],

    img: portfolioImages[ 'losdaners-mockup' ],
    homeImage: portfolioImages[ 'losdaners-mockup' ],

    gallery: [
      portfolioImages[ 'los-daners-1.jpg' ],
    ],

    href: '/proyectos/los-daners/',
    url: 'https://losdaners.flatlatte.com/',

    showHome: '',
    showPortfolio: true,
  },

];