"use client";

import { usePricing } from "@/components/pricing/PricingProvider";
import "bootstrap-icons/font/bootstrap-icons.css";
import BrandIcon from "@/components/ui/BrandIcon";

/* ========================================
   SEO
======================================== */

/* ========================================
   DATOS
======================================== */

const benefits = [
  {
    icon: "bi-wallet2",
    title: "Sin cuota de inscripción",
    description:
      "Comienza sin membresías, mensualidades ni paquetes obligatorios.",
  },
  {
    icon: "bi-graph-up-arrow",
    title: "Tú decides cuánto cobrar",
    description:
      "Establece tus propios precios y administra tu margen de ganancia.",
  },
  {
    icon: "bi-briefcase",
    title: "Trabaja bajo tu marca",
    description:
      "Conserva la relación con tus clientes. Nosotros somos tu equipo técnico.",
  },
  {
    icon: "bi-calendar-check",
    title: "Trabaja a tu ritmo",
    description:
      "Sin exclusividad ni compromisos mínimos de proyectos.",
  },
];

const audiences = [
  {
    icon: "bi-palette",
    title: "Diseñadores gráficos",
  },
  {
    icon: "bi-phone",
    title: "Community managers",
  },
  {
    icon: "bi-megaphone",
    title: "Agencias de marketing",
  },
  {
    icon: "bi-camera",
    title: "Fotógrafos",
  },
  {
    icon: "bi-briefcase",
    title: "Consultores de negocios",
  },
  {
    icon: "bi-person-workspace",
    title: "Freelancers",
  },
];

const partnerProducts = [
  {
    id: "catalogo-whatsapp",
    icon: "bi-bag",
    name: "Catálogo de ventas por WhatsApp",
    description:
      "Para negocios que quieren mostrar sus productos y recibir pedidos de forma sencilla.",
    price: 1700,
    suggestedPrice: 2600,
    features: [
      "Hasta 2 secciones",
      "Hasta 10 productos",
      "Pedidos por WhatsApp",
      "Diseño adaptable a móviles",
      "2 rondas de revisión",
      "Publicación del proyecto",
    ],
    example:
      "Ideal para cafeterías, reposterías, comercios y emprendedores.",
  },
  {
    id: "pagina-web",
    icon: "bi-window",
    name: "Página web para negocios",
    description:
      "Para profesionales y negocios que necesitan una presencia digital profesional.",
    price: 3700,
    suggestedPrice: 5000,
    features: [
      "Diseño web profesional",
      "Diseño adaptable a móviles",
      "Integración con WhatsApp",
      "Configuración técnica",
      "2 rondas de revisión",
      "Publicación del proyecto",
    ],
    example:
      "Ideal para profesionales, empresas de servicios y negocios locales.",
  },
];

const steps = [
  {
    icon: "bi-people",
    title: "Consigue un cliente",
    description:
      "Identifica qué necesita su negocio y comparte con nosotros los detalles del proyecto.",
  },
  {
    icon: "bi-file-earmark-text",
    title: "Cotizamos el proyecto",
    description:
      "Te compartimos el costo de desarrollo con precio especial para colaboradores y el plazo de entrega.",
  },
  {
    icon: "bi-hand-thumbs-up",
    title: "Cierra la venta",
    description:
      "Presenta tu propuesta al cliente, establece el precio final y cobra el anticipo.",
  },
  {
    icon: "bi-laptop",
    title: "Nosotros desarrollamos",
    description:
      "Con el 50% de nuestra tarifa y los materiales completos, comenzamos el desarrollo.",
  },
  {
    icon: "bi-chat-square-text",
    title: "	Afinamos detalles",
    description:
      "Te entregamos una vista previa para que recopiles los comentarios de tu cliente.",
  },
  {
    icon: "bi-rocket-takeoff",
    title: "Entrega el proyecto",
    description:
      "Una vez aprobado y liquidado, publicamos el proyecto para que lo entregues bajo tu marca.",
  },
];

const roles = [
  {
    icon: "bi-people",
    title: "Tú te encargas de",
    description: "La relación comercial con tus clientes.",
    items: [
      "Conseguir nuevos clientes",
      "Identificar sus necesidades",
      "Presentar cotizaciones",
      "Establecer precios de venta",
      "Recopilar materiales",
      "Gestionar pagos y seguimiento",
      "Recopilar comentarios y aprobaciones",
    ],
  },
  {
    icon: "bi-code-slash",
    title: "flat latte se encarga de",
    description: "La parte técnica de cada proyecto.",
    items: [
      "Evaluar la viabilidad del proyecto",
      "Diseñar y desarrollar",
      "Configurar las soluciones contratadas",
      "Implementar las revisiones acordadas",
      "Realizar pruebas de funcionamiento",
      "Publicar el proyecto",
      "Gestionar la continuidad técnica acordada",
    ],
  },
];

const partnerFaqs = [
  {
    question: "¿Necesito saber programar?",
    answer:
      "No. Puedes ofrecer nuestras soluciones digitales sin conocimientos de programación. Tú te encargas de la relación comercial y nosotros del desarrollo.",
  },
  {
    question: "¿Cuánto cuesta formar parte del programa?",
    answer:
      "No hay cuotas de inscripción, membresías ni mensualidades obligatorias. Solo pagas por los proyectos que nos contratas.",
  },
  {
    question: "¿Puedo decidir cuánto cobrar a mis clientes?",
    answer:
      "Sí. Recibes una tarifa especial como colaborador y tienes libertad para establecer el precio final de acuerdo con los servicios que ofreces.",
  },
  {
    question: "¿Qué significa trabajar bajo mi propia marca?",
    answer:
      "Trabajamos bajo un modelo de marca blanca. Tú conservas la relación comercial con tu cliente y entregas el proyecto bajo tu marca. Acordamos contigo el dominio y las condiciones de presentación antes de comenzar.",
  },
  {
    question: "¿flat latte tendrá contacto con mis clientes?",
    answer:
      "Por defecto, toda la comunicación se realiza contigo. Solo tendremos contacto directo con tu cliente cuando sea necesario y tú lo autorices.",
  },
  {
    question: "¿Cómo funcionan los pagos?",
    answer:
      "Solicitamos un anticipo del 50% de nuestra tarifa para iniciar el proyecto. El 50% restante se liquida una vez aprobado y antes de publicarlo o entregarlo.",
  },
  {
    question: "¿Cuánto tarda el desarrollo?",
    answer:
      "Confirmamos el plazo de entrega antes de iniciar cada proyecto, según su alcance y nuestra disponibilidad. El desarrollo comienza cuando recibimos el anticipo y todos los materiales necesarios.",
  },
  {
    question: "¿Cuántas revisiones están incluidas?",
    answer:
      "Los proyectos base incluyen dos rondas de revisión dentro del alcance acordado. Tú recopilas los comentarios del cliente y nos compartes las solicitudes de manera organizada.",
  },
  {
    question: "¿Qué pasa si mi cliente necesita funciones adicionales?",
    answer:
      "Podemos cotizar funciones adicionales y proyectos personalizados. Confirmamos contigo su costo y plazo antes de comenzar el trabajo extra, para que puedas establecer tu propio precio de venta.",
  },
  {
    question: "¿Puedo ganar con las renovaciones anuales?",
    answer:
      "Sí. Puedes establecer tu propia tarifa de renovación anual. Nuestro precio mayorista base parte de $300 MXN, según los servicios contratados. La renovación no incluye nuevas funciones ni actualizaciones de contenido.",
  },
  {
    question: "¿Tengo que trabajar exclusivamente con flat latte?",
    answer:
      "No. Puedes trabajar con otros proveedores y participar en nuestro programa a tu propio ritmo, sin compromisos mínimos de ventas.",
  },
];

/* ========================================
   UTILIDADES
======================================== */

const formatPrice = (amount) =>
  new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    maximumFractionDigits: 0,
  }).format(amount);

const whatsappNumber =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "";

const hasWhatsApp = /^\d{10,15}$/.test(whatsappNumber);

const whatsappMessage = encodeURIComponent(
  "¡Hola, flat latte! Me interesa conocer más sobre su programa de colaboradores. ☕"
);

const contactUrl = hasWhatsApp
  ? `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`
  : "/#contact";

/* ========================================
   COMPONENTES REUTILIZABLES
======================================== */

function ContactButton({
  children = "Quiero ser colaborador",
  className = "",
  light = false,
}) {
  const colors = light
    ? `border-white bg-white text-[#4B2E23]
       hover:border-[#EDE6DB] hover:bg-[#EDE6DB]`
    : `border-[#4B2E23] bg-[#4B2E23] text-white
       hover:border-[#694438] hover:bg-[#694438]`;

  return (
    <a
      href={contactUrl}
      target={hasWhatsApp ? "_blank" : undefined}
      rel={hasWhatsApp ? "noopener noreferrer" : undefined}
      className={`
        inline-flex items-center justify-center gap-3
        rounded-[2px] border-2 px-6 py-4
        text-sm font-semibold transition-colors
        focus-visible:outline focus-visible:outline-2
        focus-visible:outline-offset-4
        focus-visible:outline-[#88644F]
        ${colors}
        ${className}
      `}
    >
      {children}

      <i
        className="bi bi-arrow-up-right"
        aria-hidden="true"
      />
    </a>
  );
}

function CheckItem({ children, inverted = false }) {
  return (
    <li className="flex items-start gap-3 text-sm leading-relaxed">

      <i
        className={`bi bi-check2 shrink-0 text-lg ${inverted ? "text-[#B9DBB8]" : "text-[#52765B]"
          }`}
        aria-hidden="true"
      />

      <span>{children}</span>

    </li>
  );
}

/* ========================================
   PÁGINA
======================================== */

export default function SociosPage() {
  const { prices } = usePricing();
  const products = partnerProducts.map(product => ({
    ...product,
    price: prices["partner:" + product.id],
    suggestedPrice: prices["partner-example:" + product.id],
  }));
  const renewal = prices["partner-renewal:base"];
  const web = products.find(product => product.id === "pagina-web");
  const faqs = partnerFaqs.map(faq => ({
    ...faq, answer: faq.answer.replace("$300", formatPrice(renewal))
  }));

  return (
    <main className="bg-[#FAF8F4] text-[#352920]">

      {/* ====================================
          HERO
      ==================================== */}

      <section
        id="inicio"
        className="pb-16 pt-32 md:pb-24
          lg:pb-28 lg:pt-36"
      >
        <div className="container grid items-center
          gap-12 lg:grid-cols-2 lg:gap-16">

          {/* Contenido */}
          <div>

            <h1
              className="text-4xl font-bold leading-[1.1]
                tracking-tight text-[#352920]
                sm:text-5xl xl:text-6xl"
            >
              Tu marca.

              <span className="mt-2 block text-[#88644F]">
                Nuestro código.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base
              leading-relaxed text-[#77665B] md:text-lg">
              Amplía tus servicios ofreciendo páginas web
              y catálogos digitales bajo tu propia marca,
              sin programar ni contratar un equipo técnico.
            </p>

            {/* Botones */}
            <div className="mt-8 flex flex-col
              gap-3 sm:flex-row sm:flex-wrap">

              <ContactButton />

              <a
                href="#tarifas"
                className="inline-flex items-center
                  justify-center rounded-[2px]
                  border-2 border-[#CDBFB2]
                  px-6 py-4 text-sm font-semibold
                  text-[#352920] transition-colors
                  hover:border-[#88644F]
                  hover:bg-[#EDE6DB]"
              >
                Ver tarifas
              </a>

            </div>

            {/* Condiciones rápidas */}
            <div className="mt-6 flex flex-wrap
              gap-x-5 gap-y-2 text-xs text-[#77665B]">

              <span className="flex items-center gap-1.5">
                <i className="bi bi-check2 text-[#52765B]" />
                Sin membresías
              </span>

              <span className="flex items-center gap-1.5">
                <i className="bi bi-check2 text-[#52765B]" />
                Sin exclusividad
              </span>

              <span className="flex items-center gap-1.5">
                <i className="bi bi-check2 text-[#52765B]" />
                Sin mínimo de ventas
              </span>

            </div>

          </div>

          {/* Ejemplo de ganancias */}
          <div className="rounded-3xl bg-[#EDE6DB]
            p-4 sm:p-8 lg:p-9">

            <div className="rounded-2xl bg-white
              p-6 shadow-sm sm:p-8">

              <p className="text-sm text-[#77665B]">
                Ejemplo: página web para un cliente
              </p>

              <div className="mt-7 space-y-5">

                <div className="flex items-center
                  justify-between gap-3 text-base">

                  <span>Tu precio de venta</span>

                  <strong className="whitespace-nowrap">
                    {formatPrice(web.suggestedPrice)}
                  </strong>

                </div>

                <div className="flex items-center
                  justify-between gap-3 text-base">

                  <span>Pagas a flat latte</span>

                  <strong className="whitespace-nowrap">
                    {formatPrice(web.price)}
                  </strong>

                </div>

              </div>

              <div className="mt-7 rounded-xl
                bg-[#EAF2E8] p-5 sm:p-6">

                <p className="text-sm font-medium
                  text-[#52765B]">
                  Tu margen bruto por proyecto
                </p>

                <p className="mt-2 text-4xl font-bold
                  tracking-tight text-[#386247] sm:text-5xl">

                  {formatPrice(web.suggestedPrice - web.price)}

                  <span className="ml-2 text-sm
                    font-normal tracking-normal sm:text-base">
                    MXN
                  </span>

                </p>

                <p className="mt-3 text-xs
                  leading-relaxed text-[#52765B]">
                  Ejemplo ilustrativo antes de descontar
                  tu tiempo y otros gastos.
                </p>

              </div>

              <p className="mt-5 text-center text-sm
                text-[#77665B]">
                Tú estableces el precio final.
              </p>

            </div>

          </div>

        </div>
      </section>

      {/* ====================================
          BENEFICIOS
      ==================================== */}

      <section
        id="beneficios"
        className="border-y border-[#E6DFD5] bg-white"
      >

        <div className="container grid gap-8
          py-12 sm:grid-cols-2 lg:grid-cols-4">

          {benefits.map((benefit) => (
            <article key={benefit.title}>

              <i
                className={`bi ${benefit.icon}
                  mb-4 block text-2xl text-[#88644F]`}
                aria-hidden="true"
              />

              <h3 className="text-base font-semibold">
                {benefit.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed
                text-[#77665B]">
                {benefit.description}
              </p>

            </article>
          ))}

        </div>

      </section>

      {/* ====================================
          PERFIL DEL COLABORADOR
      ==================================== */}

      <section className="py-16 md:py-24">

        <div className="container grid items-center
          gap-10 md:grid-cols-2 lg:gap-16">

          <div>

            <h2 className="text-3xl font-bold
              tracking-tight md:text-4xl">

              Más soluciones para tus clientes.

            </h2>

            <p className="mt-5 text-base
              leading-relaxed text-[#77665B]">

              Complementa tus servicios con páginas web y herramientas digitales, sin complicaciones.

            </p>

          </div>

          <div className="grid gap-3 sm:grid-cols-2">

            {audiences.map((audience) => (
              <div
                key={audience.title}
                className="flex items-center gap-3
                  rounded-xl border border-[#E6DFD5]
                  bg-white p-4"
              >

                <div className="flex h-10 w-10 shrink-0
                  items-center justify-center rounded-lg
                  bg-[#EFEAE2]">

                  <i
                    className={`bi ${audience.icon}
                      text-lg text-[#88644F]`}
                    aria-hidden="true"
                  />

                </div>

                <span className="text-sm font-medium">
                  {audience.title}
                </span>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* ====================================
          TARIFAS
      ==================================== */}

      <section
        id="tarifas"
        className="bg-[#EFEAE2] py-16 md:py-24"
      >

        <div className="container">

          {/* Encabezado */}
          <div className="mx-auto max-w-2xl text-center">

            <h2 className="text-3xl font-bold
              tracking-tight md:text-4xl">

              Un modelo en el que ambos ganamos.

            </h2>

            <p className="mt-4 text-base
              leading-relaxed text-[#77665B]">

              Conoce nuestras tarifas para colaboradores.
              Tú decides el precio de venta
              para tus clientes.

            </p>

          </div>

          {/* Productos */}
          <div className="mx-auto mt-10 grid
            max-w-5xl gap-6 md:mt-12 md:grid-cols-2">

            {products.map((product) => (
              <article
                key={product.id}
                className="flex h-full flex-col
                  rounded-2xl border border-[#E6DFD5]
                  bg-white p-6 sm:p-8 lg:p-9"
              >

                <div className="mb-5 flex h-12 w-12
                  items-center justify-center rounded-xl
                  bg-[#EFEAE2]">

                  <i
                    className={`bi ${product.icon}
                      text-2xl text-[#88644F]`}
                    aria-hidden="true"
                  />

                </div>

                <h3 className="text-xl font-bold
                  md:text-2xl">

                  {product.name}

                </h3>

                <p className="mt-3 text-sm
                  leading-relaxed text-[#77665B]">

                  {product.description}

                </p>

                <div className="my-7">

                  <p className="text-sm text-[#77665B]">
                    Tarifa de colaborador desde
                  </p>

                  <p className="mt-1 text-4xl font-bold
                    tracking-tight">

                    {formatPrice(product.price)}

                    <span className="ml-2 text-sm
                      font-normal tracking-normal">
                      MXN
                    </span>

                  </p>

                  <p className="mt-1 text-xs text-[#77665B]">
                    Por proyecto
                  </p>

                </div>

                <ul className="space-y-3">

                  {product.features.map((feature) => (
                    <CheckItem key={feature}>
                      {feature}
                    </CheckItem>
                  ))}

                </ul>

                {/* Margen del colaborador */}
                <div className="mt-auto pt-8">

                  <div className="rounded-xl
                    bg-[#EAF2E8] p-5">

                    <div className="flex items-center
                      justify-between gap-3 text-sm">

                      <span>
                        Ejemplo de precio final
                      </span>

                      <strong className="whitespace-nowrap">
                        {formatPrice(product.suggestedPrice)}
                      </strong>

                    </div>

                    <div className="mt-4 border-t
                      border-[#CEDDCE] pt-4">

                      <p className="text-sm text-[#52765B]">
                        Tu margen bruto
                      </p>

                      <p className="mt-1 text-3xl
                        font-bold text-[#386247]">

                        {formatPrice(
                          product.suggestedPrice - product.price
                        )}

                        <span className="ml-2 text-sm
                          font-normal">
                          MXN
                        </span>

                      </p>

                    </div>

                  </div>

                  <p className="mt-5 text-xs
                    leading-relaxed text-[#77665B]">

                    {product.example}

                  </p>

                </div>

              </article>
            ))}

          </div>

          <p className="mx-auto mt-5 max-w-3xl
            text-center text-xs leading-relaxed
            text-[#77665B]">

            Precios base en MXN antes de impuestos.
            Los márgenes son ejemplos antes de descontar
            tus propios gastos y tiempo.
            Los proyectos personalizados se cotizan por separado.

          </p>

          {/* Renovaciones */}
          <div className="mx-auto mt-8 flex max-w-5xl
            flex-col justify-between gap-6
            rounded-2xl border border-[#DDD4C8]
            bg-[#FAF8F4] p-6 md:flex-row
            md:items-center md:p-8">

            <div className="max-w-xl">

              <div className="mb-3 flex items-center gap-3">

                <i
                  className="bi bi-arrow-repeat
                    text-xl text-[#52765B]"
                  aria-hidden="true"
                />

                <h3 className="text-xl font-bold">

                  Gana también con las renovaciones.

                </h3>

              </div>

              <p className="text-sm leading-relaxed
                text-[#77665B]">

                Mantén la relación con tus clientes
                y establece tu propia tarifa anual.
                Nosotros nos encargamos de la continuidad
                técnica acordada para mantener su proyecto en línea.

              </p>

              <p className="mt-3 text-xs
                leading-relaxed text-[#77665B]">

                No incluye cambios de contenido,
                nuevas funciones ni servicios externos adicionales.

              </p>

            </div>

            <div className="shrink-0">

              <p className="text-xs text-[#77665B]">

                Tarifa de colaborador desde

              </p>

              <p className="mt-2 text-3xl font-bold">

                {formatPrice(renewal)}

                <span className="ml-2 text-sm font-normal">
                  MXN / año
                </span>

              </p>

            </div>

          </div>

          {/* CTA */}
          <div className="mt-10 text-center">

            <ContactButton />

          </div>

        </div>

      </section>

      {/* ====================================
          PROCESO DE TRABAJO
      ==================================== */}

      <section
        id="como-funciona"
        className="py-16 md:py-24"
      >

        <div className="container">

          <div className="max-w-2xl">

            <h2 className="text-3xl font-bold
              tracking-tight md:text-4xl">

              Así de sencillo trabajamos juntos.

            </h2>

            <p className="mt-4 text-base leading-relaxed
              text-[#77665B]">

              Un proceso claro desde que consigues
              un cliente hasta que entregas su proyecto.

            </p>

          </div>

          <ol className="mt-10 grid gap-x-10 gap-y-10
            sm:grid-cols-2 md:mt-12 lg:grid-cols-3">

            {steps.map((step, index) => (
              <li
                key={step.title}
                className="border-t border-[#D6CBBD] pt-5"
              >

                <div className="mb-5 flex items-center
                  justify-between">

                  <div className="flex h-12 w-12
                    items-center justify-center
                    rounded-xl bg-[#EFEAE2]">

                    <i
                      className={`bi ${step.icon}
                        text-xl text-[#88644F]`}
                      aria-hidden="true"
                    />

                  </div>

                  <span className="text-xs font-semibold
                    text-[#88644F]">
                    Paso {index + 1}
                  </span>

                </div>

                <h3 className="text-xl font-semibold">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed
                  text-[#77665B]">

                  {step.description}

                </p>

              </li>
            ))}

          </ol>

        </div>

      </section>

      {/* ====================================
          RESPONSABILIDADES
      ==================================== */}

      <section className="bg-[#4B2E23] py-16
        text-white md:py-20">

        <div className="container">

          <div className="max-w-2xl">

            <h2 className="text-3xl font-bold
              tracking-tight text-white md:text-4xl">

              Cada quien aporta lo mejor de su experiencia.

            </h2>

            <p className="mt-4 text-base
              leading-relaxed text-white/75">

              Una colaboración en la que ambos aportamos
              nuestra experiencia y conservamos
              responsabilidades claras.

            </p>

          </div>

          <div className="mt-10 grid
            gap-6 md:grid-cols-2">

            {roles.map((role) => (
              <article
                key={role.title}
                className="rounded-2xl
                  border border-white/20
                  bg-white/5 p-6 sm:p-8"
              >

                <i
                  className={`bi ${role.icon}
                    mb-4 block text-3xl text-white/80`}
                  aria-hidden="true"
                />

                <h3 className="text-xl font-semibold
                  text-white">

                  {role.title}

                </h3>

                <p className="mt-2 text-sm text-white/60">

                  {role.description}

                </p>

                <ul className="mt-6 space-y-4
                  text-white/90">

                  {role.items.map((item) => (
                    <CheckItem key={item} inverted>
                      {item}
                    </CheckItem>
                  ))}

                </ul>

              </article>
            ))}

          </div>

        </div>

      </section>

      {/* ====================================
          PREGUNTAS FRECUENTES
      ==================================== */}

      <section
        id="faq"
        className="py-16 md:py-24"
      >

        <div className="container">

          <div className="mx-auto max-w-3xl">

            <h2 className="text-center text-3xl
              font-bold tracking-tight md:text-4xl">

              Preguntas frecuentes

            </h2>

            <p className="mt-4 text-center text-base
              leading-relaxed text-[#77665B]">

              Todo lo que necesitas saber
              para comenzar a colaborar.

            </p>

            <div className="mt-10 divide-y
              divide-[#DED5C9]">

              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group py-5"
                >

                  <summary
                    className="flex cursor-pointer
                      list-none items-center
                      justify-between gap-5 text-base
                      font-semibold
                      [&::-webkit-details-marker]:hidden"
                  >

                    <span className="flex-1">
                      {faq.question}
                    </span>

                    <i
                      className="bi bi-plus-lg shrink-0
                        font-normal text-[#88644F]
                        transition-transform duration-200
                        group-open:rotate-45"
                      aria-hidden="true"
                    />

                  </summary>

                  <p className="mt-4 pr-5 text-sm
                    leading-relaxed text-[#77665B]">

                    {faq.answer}

                  </p>

                </details>
              ))}

            </div>

          </div>

        </div>

      </section>

      {/* ====================================
          CTA FINAL
      ==================================== */}

      <section
        id="contacto-socios"
        className="bg-[#EDE6DB] py-16 md:py-24"
      >

        <div className="container">

          <div className="mx-auto max-w-3xl text-center">

           <BrandIcon className="mx-auto mb-6 w-12" />

            <h2 className="text-3xl font-bold
              tracking-tight md:text-5xl">

              Crezcamos juntos.

            </h2>

            <p className="mx-auto mt-5 max-w-xl
              text-base leading-relaxed
              text-[#77665B] md:text-lg">

              Si tus clientes necesitan soluciones digitales, convierte esa necesidad en una nueva oportunidad de ingresos.

            </p>

            <div className="mt-8">

              <ContactButton />

            </div>

            <p className="mt-5 text-sm
              text-[#77665B]">

              Empecemos con una conversación.
              Sin compromisos.

            </p>

          </div>

        </div>

      </section>

    </main>
  );
}