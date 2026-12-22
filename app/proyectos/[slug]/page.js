import { portfolioItems } from "@/assets/portfolio-items";
import ButtonIconL from "@/components/ui/ButtonIconL";
import Image from "next/image";
import Link from "next/link";
import "bootstrap-icons/font/bootstrap-icons.css";
import { createPageMetadata } from "@/assets/seo";


// Obtener slug del proyecto
function getSlugFromHref(href) {
  return href.replace("/proyectos/", "").replace(/\/$/, "");
}


// Generar rutas estáticas para GitHub Pages
export async function generateStaticParams() {
  return portfolioItems.map((item) => ({
    slug: item.slug || getSlugFromHref(item.href),
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;

  const project = portfolioItems.find(
    (item) =>
      item.slug === slug ||
      item.href.replace("/proyectos/", "").replace(/\/$/, "") === slug
  );

  if (!project) {
    return {
      title: "Proyecto no encontrado",
      robots: {
        index: false,
      },
    };
  }

  return createPageMetadata({
    title: project.seoTitle || project.title,

    description:
      project.seoDescription ||
      project.description ||
      `Conoce ${project.title}, un proyecto desarrollado por Flat Latte.`,

    path: project.href,

    image:
      project.img?.src ||
      "/assets/img/og-flatlatte.jpg",
  });
}


export default async function PortfolioPage({ params }) {

  const { slug } = await params;

  const project = portfolioItems.find(
    (item) =>
      item.slug === slug ||
      getSlugFromHref(item.href) === slug
  );


  // Proyecto no encontrado
  if (!project) {
    return (
      <section className="section">
        <div className="container pt-6">

          <h1 className="text-4xl font-semibold mb-4">
            Proyecto no encontrado
          </h1>

          <p className="mb-6">
            El proyecto que buscas no está disponible.
          </p>

          <ButtonIconL url="/proyectos" icon="">
            Volver al portafolio
          </ButtonIconL>

        </div>
      </section>
    );
  }


  const mainImage = project.homeImage || project.img;


  return (
    <main className="section">

      <div className="container pt-6">


        {/* =====================================
            NAVEGACIÓN
        ===================================== */}

        <Link
          href="/proyectos/"
          className="inline-flex items-center gap-2 text-sm mb-8 hover:opacity-60 transition"
        >
          <i className="bi bi-arrow-left" aria-hidden="true" />
          Todos los proyectos
        </Link>


        {/* =====================================
            ENCABEZADO
        ===================================== */}

        <header className="max-w-3xl mb-10">

          <p className="text-sm text-[var(--accent)] mb-3">
            {project.category || project.type}
          </p>

          <h1 className="text-4xl md:text-6xl tracking-tight mb-4">
            {project.title}
          </h1>

          <p className="text-lg leading-relaxed text-neutral-600 mb-6">
            {project.description}
          </p>

          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-accent"
            >
              Visitar sitio web
              <i
                className="bi bi-arrow-up-right ms-2"
                aria-hidden="true"
              />
            </a>
          )}

        </header>


        {/* =====================================
            MOCKUP PRINCIPAL
        ===================================== */}

        {mainImage && (

          <div
            className="
              relative
              w-full
              aspect-[5/3]
              bg-[var(--surface-muted)]
              rounded-xl
              overflow-hidden
              border border-black/10
            "
          >

            <Image
              src={mainImage}
              alt={`${project.title} - Proyecto desarrollado por Flat Latte`}
              fill
              loading="eager"
              sizes="(max-width: 768px) 100vw, 1152px"
              className="object-contain"
            />

          </div>

        )}


        {/* =====================================
            SOBRE EL PROYECTO
        ===================================== */}

        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 lg:gap-14 mt-12 md:mt-16">

          {/* Información principal */}
          <div className="md:col-span-3 space-y-8">

            {project.challenge && (
              <div>

                <h2 className="text-2xl md:text-3xl mb-3">
                  El reto
                </h2>

                <p className="leading-relaxed text-neutral-600">
                  {project.challenge}
                </p>

              </div>
            )}


            <div>

              <h2 className="text-2xl md:text-3xl mb-3">
                Nuestra solución
              </h2>

              <p className="leading-relaxed text-neutral-600">
                {project.solution ||
                  project.longDescription ||
                  project.description}
              </p>

            </div>

          </div>


          {/* Funcionalidades del proyecto */}
          <div className="md:col-span-2">

            <div className="bg-white border border-black/10 rounded-xl p-6">

              {project.features?.length > 0 && (

                <div>

                  <h2 className="text-xl mb-5">
                    ¿Qué incluye?
                  </h2>

                  <ul className="space-y-4">

                    {project.features.map((feature, index) => (

                      <li
                        key={index}
                        className="flex items-start gap-3 text-sm leading-relaxed"
                      >

                        <i
                          className="bi bi-check2 text-[var(--accent)]"
                          aria-hidden="true"
                        />

                        <span>{feature}</span>

                      </li>

                    ))}

                  </ul>

                </div>

              )}


              {/* Tecnologías */}

              {project.tags?.length > 0 && (

                <div className="mt-6 pt-6 border-t border-black/10">

                  <h3 className="text-sm font-semibold mb-3">
                    Tecnologías utilizadas
                  </h3>

                  <div className="flex flex-wrap gap-2">

                    {project.tags.map((tech, index) => (

                      <span
                        key={index}
                        className="
                          text-xs
                          bg-[var(--surface-muted)]
                          px-3 py-1.5
                          rounded-full
                        "
                      >
                        {tech}
                      </span>

                    ))}

                  </div>

                </div>

              )}


              {project.githubUrl && (

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm mt-6"
                >
                  <i className="bi bi-github" aria-hidden="true" />
                  Ver código
                </a>

              )}

            </div>

          </div>

        </div>


        {/* =====================================
            GALERÍA DEL PROYECTO
        ===================================== */}

        {project.gallery?.length > 0 && (

          <section className="mt-16">

            <h2 className="text-2xl md:text-3xl mb-6">
              Un vistazo al proyecto
            </h2>

            <div
              className={`grid gap-6 ${
                project.gallery.length > 1
                  ? "grid-cols-1 md:grid-cols-2"
                  : "grid-cols-1 max-w-2xl mx-auto"
              }`}
            >

              {project.gallery.map((img, index) => (

                <div
                  key={index}
                  className="
                    relative
                    w-full
                    aspect-square
                    bg-[var(--surface-muted)]
                    rounded-xl
                    overflow-hidden
                    border border-black/10
                  "
                >

                  <Image
                    src={img}
                    alt={`${project.title} - Vista del proyecto ${index + 1}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-contain"
                  />

                </div>

              ))}

            </div>

          </section>

        )}


        {/* =====================================
            CTA COMERCIAL
        ===================================== */}

        <section className="mt-16 bg-[var(--surface-muted)] rounded-xl px-6 py-12 md:py-16 text-center">

          <h2 className="subtitle">

            {project.productId === "catalogo-whatsapp"
              ? "Tus productos también merecen ser vistos."
              : "Tu proyecto puede ser el siguiente."}

          </h2>

          <p className="max-w-xl mx-auto mb-6">
            Cuéntanos qué necesita tu negocio. Nosotros nos
            encargamos de convertirlo en una solución digital
            simple, bonita y funcional.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-3">

            <Link
              href="/precios/"
              className="btn btn-accent"
            >
              Cotizar mi proyecto
              <i className="bi bi-arrow-right ms-2" aria-hidden="true" />
            </Link>

            <Link
              href="/#contact"
              className="btn btn-primary"
            >
              Hablemos
            </Link>

          </div>

        </section>


        {/* =====================================
            VOLVER AL PORTAFOLIO
        ===================================== */}

        <div className="mt-10 pt-6 border-t border-black/10">

          <ButtonIconL url="/proyectos" icon="">
            Volver al portafolio
          </ButtonIconL>

        </div>

      </div>

    </main>
  );
}