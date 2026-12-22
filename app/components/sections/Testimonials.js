import Image from "next/image";
import Link from "next/link";
import "bootstrap-icons/font/bootstrap-icons.css";

import { testimonials } from "@/assets/testimonials";

export default function Testimonials() {

  const publishedTestimonials = testimonials.filter(
    (item) => item.published && item.quote?.trim()
  );

  // No mostrar la sección si todavía no hay testimonios
  if (publishedTestimonials.length === 0) {
    return null;
  }


  // Ajustar el grid según la cantidad de testimonios
  const gridClass =
    publishedTestimonials.length === 1
      ? "grid-cols-1 max-w-2xl"
      : publishedTestimonials.length === 2
        ? "grid-cols-1 md:grid-cols-2 max-w-4xl"
        : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";


  return (
    <section
      id="testimonials"
      className="section bg-[var(--surface-muted)]"
    >

      <div className="container">

        {/* Encabezado */}
        <header className="text-center mb-10">

          <h2 className="subtitle">
            Más que páginas web, relaciones de confianza.
          </h2>

          <p className="max-w-2xl mx-auto text-neutral-600">
            Conoce la experiencia de quienes han trabajado
            con nosotros.
          </p>

        </header>


        {/* Testimonios */}
        <div className={`grid gap-6 mx-auto ${gridClass}`}>

          {publishedTestimonials.map((item) => (

            <figure
              key={item.id}
              className="
                flex flex-col h-full
                bg-white
                rounded-xl
                border border-black/10
                p-6 md:p-8
                transition-shadow duration-300
                hover:shadow-md
              "
            >

              {/* Icono de cita */}
              <i
                className="bi bi-quote text-5xl text-[var(--accent)] opacity-40 mb-4"
                aria-hidden="true"
              />


              {/* Testimonio */}
              <blockquote className="flex-1">

                <p className="leading-relaxed text-neutral-700 text-base">
                  “{item.quote}”
                </p>

              </blockquote>


              {/* Información del cliente */}
              <figcaption className="mt-6 pt-5 border-t border-black/10">

                <div className="flex items-center gap-3">

                  {/* Foto, logo o inicial */}
                  <div
                    className="
                      relative
                      w-12 h-12
                      shrink-0
                      rounded-full
                      overflow-hidden
                      bg-[var(--surface-muted)]
                      flex items-center justify-center
                    "
                  >

                    {item.image ? (

                      <Image
                        src={item.image}
                        alt={item.name || item.business}
                        fill
                        sizes="48px"
                        className="object-cover"
                      />

                    ) : (

                      <span
                        className="text-lg font-semibold"
                        aria-hidden="true"
                      >
                        {(item.name || item.business).charAt(0)}
                      </span>

                    )}

                  </div>


                  <div>

                    {item.name && (
                      <p className="font-semibold text-sm">
                        {item.name}
                      </p>
                    )}

                    <p className={`text-sm ${
                      !item.name ? "font-semibold" : ""
                    }`}>
                      {item.business}
                    </p>

                    {item.category && (
                      <p className="text-xs text-neutral-500">
                        {item.category}
                      </p>
                    )}

                  </div>

                </div>


                {/* Enlace al proyecto */}
                {item.href && (

                  <Link
                    href={item.href}
                    className="
                      inline-flex items-center gap-2
                      mt-5 text-sm font-medium
                      hover:opacity-60 transition
                    "
                  >
                    Conoce el proyecto

                    <i
                      className="bi bi-arrow-up-right"
                      aria-hidden="true"
                    />

                  </Link>

                )}

              </figcaption>

            </figure>

          ))}

        </div>

      </div>

    </section>
  );
}