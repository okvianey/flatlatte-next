import { portfolioItems } from "@/assets/portfolio-items";
import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Proyectos | Flat Latte",
  description:
    "Conoce las páginas web, catálogos digitales y aplicaciones que hemos desarrollado en Flat Latte."
};

export default function Proyectos() {
  const projects = [...portfolioItems].sort((a, b) => {
    const orderA = a.showHome?.length
      ? Number(a.showHome)
      : Infinity;

    const orderB = b.showHome?.length
      ? Number(b.showHome)
      : Infinity;

    if (orderA === orderB) return 0;

    return orderA - orderB;
  });

  return (
    <section
      id="portfolio"
      className="pt-32 pb-20"
    >
      <div className="container">

        {/* Encabezado */}
        <header className="max-w-3xl mx-auto text-center mb-12">

          <h1 className="title">
            Proyectos recién molidos ☕
          </h1>

          <p className="text-neutral-600 leading-relaxed">
            Distintos negocios, distintas necesidades.
            Un mismo propósito: crear soluciones digitales
            que realmente funcionen.
          </p>

        </header>

        {/* Proyectos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {projects.map((it) => (
            <Link
              key={it.href}
              href={it.href}
              className="group h-full flex flex-col bg-white border border-neutral-200 rounded-2xl p-4 transition-all duration-300 hover:shadow-lg"
            >

              {/* Imagen */}
              <div className="relative w-full aspect-[5/3] rounded-xl overflow-hidden bg-neutral-100">

                <Image
                  src={it.homeImage || it.img}
                  alt={`Proyecto ${it.title}`}
                  fill
                  sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  className={`${
                    it.homeImage
                      ? "object-cover"
                      : "object-contain"
                  } transition-transform duration-500 group-hover:scale-[1.04]`}
                />

              </div>

              {/* Contenido */}
              <div className="flex flex-col flex-1 px-1 pt-5 pb-2">

                <p className="text-xs text-[var(--accent)] mb-2">
                  {it.category || it.type}
                </p>

                <h2 className="text-xl font-semibold mb-3">
                  {it.title}
                </h2>

                <p className="text-sm text-neutral-600 leading-relaxed mb-5">
                  {it.description}
                </p>

                <div className="mt-auto flex items-center gap-2 text-sm font-medium">

                  Ver proyecto

                  <span
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-1"
                  >
                    →
                  </span>

                </div>

              </div>

            </Link>
          ))}

        </div>

        {/* Contacto */}
        <div className="mt-16 pt-10 border-t border-neutral-200 text-center max-w-2xl mx-auto">

          <h2 className="text-2xl mb-4">
            El siguiente proyecto podría ser el tuyo.
          </h2>

          <p className="text-neutral-600 mb-6">
            Cuéntanos qué necesitas y encontremos una
            solución digital para tu negocio.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-3">

            <Link
              href="/#contact"
              className="btn btn-accent"
            >
              Hablemos de tu proyecto
            </Link>

            <Link
              href="/"
              className="btn btn-primary"
            >
              Volver al inicio
            </Link>

          </div>

        </div>

      </div>
    </section>
  );
}