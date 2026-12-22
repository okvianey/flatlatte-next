import { portfolioItems } from "@/assets/portfolio-items";
import CardProject from "@/components/ui/CardProject";
import Link from "next/link";

export default function LastProjects() {

  const showProjects = portfolioItems
    .filter(
      (item) =>
        item.showPortfolio !== false &&
        typeof item.showHome === "string" &&
        item.showHome.trim() !== ""
    )
    .sort(
      (a, b) => Number(a.showHome) - Number(b.showHome)
    );

  return (
    <section id="last-projects" className="section">

      <div className="container">

        {/* Encabezado */}
        <div className="text-center mb-10">

          <h2 className="subtitle">
            Proyectos recién molidos ☕
          </h2>

          <p className="max-w-2xl mx-auto text-neutral-600">
            Cada negocio es diferente. Descubre cómo convertimos
            sus necesidades en soluciones digitales.
          </p>

        </div>

        {/* Proyectos destacados */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {showProjects.map((project) => (
            <CardProject
              key={project.slug || project.href}
              {...project}
            />
          ))}

        </div>

        {/* CTA */}
        <div className="mt-10 text-center">

          <Link
            href="/proyectos"
            className="btn btn-primary"
          >
            Ver todos los proyectos
            <i
              className="bi bi-arrow-right ms-2"
              aria-hidden="true"
            />
          </Link>

        </div>

      </div>

    </section>
  );
}