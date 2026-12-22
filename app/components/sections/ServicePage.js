"use client";

import { usePricing } from "@/components/pricing/PricingProvider";
import Image from "next/image";
import Link from "next/link";

import { portfolioItems } from "@/assets/portfolio-items";

import "bootstrap-icons/font/bootstrap-icons.css";
import BrandIcon from "@/components/ui/BrandIcon";

const serviceRoutes = {
  web: "/servicios/paginas-web/",
  whatsapp: "/servicios/catalogo-whatsapp/",
};

const currency = (amount) =>
  new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    maximumFractionDigits: 0,
  }).format(amount);

const normalizePath = (path = "") =>
  path.replace(/\/$/, "");

export default function ServicePage({ content }) {
  const { products, mantenimientoPlans } = usePricing();
  const selectedProducts = products.filter((product) =>
    content.productTypes.includes(product.type)
  );

  const featuredProjects = content.projects
    .map((href) =>
      portfolioItems.find(
        (project) =>
          normalizePath(project.href) === normalizePath(href)
      )
    )
    .filter(Boolean);

  const heroProject = featuredProjects[ 0 ];

  const startingPrice = Math.min(
    ...selectedProducts.map((product) => product.basePrice)
  );

  const message = encodeURIComponent(
    `¡Hola, flat latte! Me gustaría recibir información sobre ${content.eyebrow.toLowerCase()}.`
  );

  const whatsappUrl =
    `https://wa.me/529223400366?text=${message}`;

  const getRenewalText = (product) => {
    const plan = mantenimientoPlans[
      product.type === "whatsapp" ? 0 : 1
    ];

    return `Renovación anual desde ${currency(plan.price)} MXN a partir del segundo año.`;
  };

  return (
    <main>

      {/* ==============================
          NAVEGACIÓN
      ============================== */}

      <div className="container pt-28 pb-4">
        <nav
          aria-label="Ruta de navegación"
          className="flex flex-wrap items-center gap-2 text-sm text-neutral-500"
        >
          <Link href="/" className="hover:underline">
            Inicio
          </Link>

          <i
            className="bi bi-chevron-right text-xs"
            aria-hidden="true"
          />

          <span aria-current="page">
            {content.eyebrow}
          </span>
        </nav>
      </div>

      {/* ==============================
          HERO
      ============================== */}

      <section className="pb-16 md:pb-24">
        <div className="container grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

          <div>
            <p className="text-sm font-medium mb-4 text-[var(--accent)]">
              {content.eyebrow}
            </p>

            <h1 className="text-5xl md:text-6xl tracking-tight leading-[1.05]">
              {content.title}
            </h1>

            <p className="mt-6 max-w-xl leading-relaxed">
              {content.description}
            </p>

            <div className="mt-6">
              <p className="text-sm text-neutral-500">
                Desde
              </p>

              <p className="text-3xl font-semibold">
                {currency(startingPrice)}
                <span className="text-sm ms-2">
                  MXN
                </span>
              </p>

              <p className="text-sm text-neutral-500 mt-1">
                Pago único de desarrollo
              </p>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">

              <Link
                href="/precios/"
                className="btn btn-accent text-center"
              >
                {content.cta}
              </Link>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary text-center"
              >
                <i className="bi bi-whatsapp me-2" />
                Hablemos
              </a>

            </div>
          </div>

          {heroProject?.img && (
            <figure>
              <div className="relative aspect-[5/3] bg-[var(--surface-muted)] rounded-xl overflow-hidden">

                <Image
                  src={heroProject.img}
                  alt={`Proyecto ${heroProject.title} desarrollado por flat latte`}
                  fill
                  loading="eager"
                  fetchPriority="high"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain"
                />

              </div>

              <figcaption className="mt-3 text-sm text-neutral-500 flex items-center justify-between gap-3">

                <span>
                  Proyecto real: {heroProject.title}
                </span>

                <Link
                  href={heroProject.href}
                  className="hover:underline"
                >
                  Ver proyecto
                  <i className="bi bi-arrow-up-right ms-2" />
                </Link>

              </figcaption>
            </figure>
          )}

        </div>
      </section>

      {/* ==============================
          BENEFICIOS
      ============================== */}

      <section className="section bg-white">
        <div className="container">

          <h2 className="subtitle text-center">
            {content.benefitsTitle}
          </h2>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {content.benefits.map((benefit) => (
              <article
                key={benefit.title}
                className="p-6 text-center"
              >

                <i
                  className={`bi ${benefit.icon} text-4xl`}
                  aria-hidden="true"
                />

                <h3 className="text-xl font-semibold mt-4 mb-3">
                  {benefit.title}
                </h3>

                <p className="text-sm leading-relaxed">
                  {benefit.description}
                </p>

              </article>
            ))}
          </div>

        </div>
      </section>

      {/* ==============================
          SERVICIOS Y PRECIOS
      ============================== */}

      <section className="section">
        <div className="container">

          <header className="text-center mb-10">
            <h2 className="subtitle">
              Lo que incluye tu proyecto.
            </h2>

            <p className="max-w-2xl mx-auto">
              Soluciones claras, sin funciones que no necesitas.
            </p>
          </header>

          <div
            className={`grid gap-6 mx-auto ${selectedProducts.length === 1
                ? "max-w-2xl"
                : "md:grid-cols-2 max-w-5xl"
              }`}
          >
            {selectedProducts.map((product) => (
              <article
                key={product.id}
                className="bg-white border border-black/10 rounded-2xl p-6 md:p-8 flex flex-col h-full"
              >

                <h3 className="text-2xl font-semibold mb-3">
                  {product.name}
                </h3>

                <p className="text-sm leading-relaxed mb-6">
                  {product.description}
                </p>

                <div className="mb-6">
                  <span className="text-sm text-neutral-500">
                    Desde
                  </span>

                  <p className="text-4xl font-semibold">
                    {currency(product.basePrice)}
                    <span className="text-sm ms-2">
                      MXN
                    </span>
                  </p>

                  <p className="text-sm text-neutral-500 mt-1">
                    Pago único de desarrollo
                  </p>
                </div>

                <ul className="py-6 border-t border-black/10 space-y-4 mb-4">

                  {product.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm"
                    >
                      <i
                        className="bi bi-check2 text-green-700"
                        aria-hidden="true"
                      />

                      <span>{feature}</span>
                    </li>
                  ))}

                </ul>

                <p className="mt-auto text-sm text-neutral-500 leading-relaxed">
                  {getRenewalText(product)}
                </p>

                {product.type === "whatsapp" && (
                  <p className="mt-2 text-xs text-neutral-500">
                    La renovación con dominio personalizado
                    corresponde al plan de{" "}
                    {currency(mantenimientoPlans[ 1 ].price)}{" "}
                    MXN al año.
                  </p>
                )}

                <Link
                  href="/precios/"
                  className="btn btn-accent text-center mt-6"
                >
                  Cotizar mi proyecto
                </Link>

                {content.productTypes.length > 1 && (
                  <Link
                    href={serviceRoutes[ product.type ]}
                    className="text-sm text-center mt-4 hover:underline"
                  >
                    Conocer esta solución
                    <i className="bi bi-arrow-right ms-2" />
                  </Link>
                )}

              </article>
            ))}
          </div>

          <p className="text-sm text-neutral-500 text-center max-w-xl mx-auto mt-6">
            ¿Necesitas algo adicional? Personaliza tu proyecto
            desde el cotizador y conoce el precio antes de contratar.
          </p>

        </div>
      </section>

      {/* ==============================
          CLIENTE IDEAL
      ============================== */}

      <section className="section bg-white">
        <div className="container grid md:grid-cols-2 gap-10 items-start">

          <div>
            <h2 className="subtitle-left">
              {content.audienceTitle}
            </h2>

            <p className="leading-relaxed">
              {content.audienceDescription}
            </p>
          </div>

          <ul className="grid gap-3">

            {content.audience.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 p-4 rounded-lg bg-[var(--bg)] text-sm"
              >
                <i
                  className="bi bi-check-circle text-[var(--accent)]"
                  aria-hidden="true"
                />

                {item}
              </li>
            ))}

          </ul>

        </div>
      </section>

      {/* ==============================
          PROYECTOS REALES
      ============================== */}

      {featuredProjects.length > 0 && (
        <section className="section">
          <div className="container">

            <header className="mb-10 text-center">
              <h2 className="subtitle">
                Proyectos recién molidos ☕
              </h2>

              <p className="max-w-2xl mx-auto">
                Conoce algunas de las soluciones digitales
                que hemos preparado en flat latte.
              </p>
            </header>

            <div
              className={`grid gap-6 mx-auto ${featuredProjects.length === 1
                  ? "max-w-2xl"
                  : "sm:grid-cols-2 lg:grid-cols-3"
                }`}
            >
              {featuredProjects.map((project) => (
                <article
                  key={project.href}
                  className="bg-white rounded-xl border border-black/10 overflow-hidden flex flex-col"
                >

                  <Link href={project.href}>

                    {project.img && (
                      <div className="relative aspect-[5/3] bg-[var(--surface-muted)]">

                        <Image
                          src={project.img}
                          alt={`Diseño web de ${project.title}`}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-contain"
                        />

                      </div>
                    )}

                  </Link>

                  <div className="p-5 flex flex-col flex-1">

                    <h3 className="text-xl font-semibold">
                      {project.title}
                    </h3>

                    <p className="text-sm text-neutral-500 mt-1">
                      {project.type}
                    </p>

                    {project.description && (
                      <p className="mt-3 text-sm leading-relaxed">
                        {project.description}
                      </p>
                    )}

                    <div className="flex flex-wrap gap-4 mt-auto pt-5">

                      <Link
                        href={project.href}
                        className="text-sm font-medium hover:underline"
                      >
                        Ver proyecto
                        <i className="bi bi-arrow-right ms-2" />
                      </Link>

                      {project.url && (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm hover:underline"
                        >
                          Ver sitio real
                          <i className="bi bi-box-arrow-up-right ms-2" />
                        </a>
                      )}

                    </div>

                  </div>

                </article>
              ))}
            </div>

          </div>
        </section>
      )}

      {/* ==============================
          PROCESO DE CONTRATACIÓN
      ============================== */}

      <section className="section bg-white">
        <div className="container text-center">

          <h2 className="subtitle">
            Tu negocio en versión digital.
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">

            {[
              {
                icon: "bi-chat-dots",
                title: "Platiquemos",
                text: "Conocemos tu negocio.",
              },
              {
                icon: "bi-file-earmark-text",
                title: "Definimos tu proyecto",
                text: "Acordamos alcance y precio.",
              },
              {
                icon: "bi-code-slash",
                title: "Manos al código",
                text: "Diseñamos y desarrollamos.",
              },
              {
                icon: "bi-cup-hot",
                title: "Listo para servir",
                text: "Publicamos tu sitio.",
              },
            ].map((step) => (

              <div
                key={step.title}
                className="bg-[var(--bg)] p-6 rounded-lg"
              >

                <i
                  className={`bi ${step.icon} text-3xl`}
                  aria-hidden="true"
                />

                <h3 className="mt-4 font-semibold">
                  {step.title}
                </h3>

                <p className="text-sm mt-2">
                  {step.text}
                </p>

              </div>

            ))}
          </div>

          <Link
            href="/#process"
            className="inline-block mt-8 text-sm hover:underline"
          >
            Conoce cómo trabajamos
            <i className="bi bi-arrow-right ms-2" />
          </Link>

        </div>
      </section>

      {/* ==============================
          FAQ
      ============================== */}

      <section className="section">
        <div className="container">

          <div className="max-w-3xl mx-auto">

            <h2 className="subtitle-left mb-8">
              Preguntas frecuentes.
            </h2>

            <div className="space-y-3">

              {content.faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="bg-white p-5 rounded-lg border border-black/5 group"
                >

                  <summary className="cursor-pointer font-medium flex items-center justify-between gap-4 list-none">

                    {faq.question}

                    <i
                      className="bi bi-chevron-down text-sm transition-transform group-open:rotate-180"
                      aria-hidden="true"
                    />

                  </summary>

                  <p className="text-sm leading-relaxed mt-4">
                    {faq.answer.replaceAll("$1,900", currency(products.find(p => p.type === "whatsapp").basePrice)).replaceAll("$4,500", currency(products.find(p => p.type === "web").basePrice))}
                  </p>

                </details>
              ))}

            </div>

          </div>

        </div>
      </section>

      {/* ==============================
          CTA FINAL
      ============================== */}

      <section className="section bg-[var(--surface-muted)]">
        <div className="container text-center">

          <BrandIcon className="mx-auto mb-6 w-12" />

          <h2 className="subtitle mt-6">
            Hablemos de tu negocio.
          </h2>

          <p className="max-w-xl mx-auto">
            No necesitas tener todo resuelto.
            Cuéntanos qué quieres lograr y te ayudamos
            a encontrar la solución adecuada.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">

            <Link
              href="/precios/"
              className="btn btn-accent"
            >
              {content.cta}
            </Link>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <i className="bi bi-whatsapp me-2" />
              Platiquemos por WhatsApp
            </a>

          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 mt-6 text-sm text-neutral-500">

            <span>
              <i className="bi bi-check2 me-1" />
              Sin compromiso
            </span>

            <span>
              <i className="bi bi-check2 me-1" />
              Trato directo
            </span>

            <span>
              <i className="bi bi-check2 me-1" />
              Precios claros
            </span>

          </div>

          {content.related && (
            <div className="mt-10">

              <Link
                href={content.related.href}
                className="text-sm hover:underline"
              >
                {content.related.label}
                <i className="bi bi-arrow-right ms-2" />
              </Link>

            </div>
          )}

        </div>
      </section>

    </main>
  );
}