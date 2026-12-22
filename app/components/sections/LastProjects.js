import { portfolioItems } from "@/assets/portfolio-items";
import Link from "next/link";
import Image from "next/image";

export default function LastProjects() {
  const showProjects = portfolioItems
    .filter((item) => item.showHome?.length > 0)
    .sort((a, b) => Number(a.showHome) - Number(b.showHome));

  return (
    <section id="last-projects" className="section">
      <div className="container">

        {/* Encabezado */}
        <header className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="subtitle">
            Proyectos recién molidos ☕
          </h2>

          <p className="mt-4 text-neutral-600">
            Cada negocio es diferente. Descubre cómo convertimos
            sus necesidades en soluciones digitales.
          </p>
        </header>

        {/* Proyectos */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {showProjects.map((it) => (
            <Link
              key={it.href}
              href={it.href}
              className="group h-full flex flex-col bg-white border border-neutral-200 rounded-2xl overflow-hidden p-4 transition-all duration-300 hover:shadow-lg"
            >

              {/* Imagen */}
              <div className="relative w-full aspect-[5/3] rounded-xl overflow-hidden bg-neutral-100">
                <Image
                  src={it.homeImage || it.img}
                  alt={`Proyecto ${it.title} desarrollado por Flat Latte`}
                  fill
                  sizes="(max-width: 767px) 100vw, 33vw"
                  className={`${
                    it.homeImageFit === "contain"
                      ? "object-contain"
                      : "object-cover"
                  } transition-transform duration-500 group-hover:scale-[1.04]`}
                />
              </div>

              {/* Información */}
              <div className="pt-5 px-1 pb-2 flex flex-col flex-1">

                <p className="text-xs text-[var(--accent)] mb-2">
                  {it.category || it.type}
                </p>

                <h3 className="text-xl font-semibold mb-3">
                  {it.title}
                </h3>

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

        {/* Portafolio completo */}
        <div className="mt-10 text-center">
          <Link
            href="/proyectos/"
            className="btn btn-primary"
          >
            Ver todos los proyectos
          </Link>
        </div>

      </div>
    </section>
  );
}