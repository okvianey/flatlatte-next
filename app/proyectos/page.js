import { portfolioItems } from "@/assets/portfolio-items";
import Image from "next/image";
import Link from "next/link";
import CardProject from "@/components/ui/CardProject";  
import { createPageMetadata } from "@/assets/seo";

export const metadata = createPageMetadata({
  title: "Proyectos de diseño y desarrollo web",

  description:
    "Conoce los proyectos de Flat Latte: páginas web, catálogos digitales y soluciones para pequeños negocios. Explora ejemplos reales de nuestro trabajo.",

  path: "/proyectos/",
});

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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {portfolioItems
            .filter((project) => project.showPortfolio !== false)
            .map((project) => (
              <CardProject
                key={project.slug || project.href}
                {...project}
              />
            ))
          }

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