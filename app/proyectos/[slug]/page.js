import { portfolioItems } from "@/assets/portfolio-items";
import { products } from "@/assets/products";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";


// Obtener slug desde la ruta existente
function getSlugFromHref(href) {
  return href
    .replace(/^\/proyectos\//, "")
    .replace(/\/+$/, "");
}


// Buscar un proyecto
function getPortfolioItem(slug) {
  return portfolioItems.find(
    (item) =>
      item.slug === slug ||
      getSlugFromHref(item.href) === slug
  );
}


// Generación estática
export async function generateStaticParams() {
  return portfolioItems.map((item) => ({
    slug: item.slug || getSlugFromHref(item.href)
  }));
}


// SEO individual
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const item = getPortfolioItem(slug);

  if (!item) {
    return {
      title: "Proyecto no encontrado | Flat Latte"
    };
  }

  return {
    title: `${item.title} | Proyectos Flat Latte`,
    description:
      item.description ||
      `Conoce el proyecto ${item.title}, desarrollado por Flat Latte.`,

    alternates: {
      canonical: `https://flatlatte.com${item.href}`
    }
  };
}


// Página individual
export default async function PortfolioPage({ params }) {
  const { slug } = await params;

  const portfolioItem = getPortfolioItem(slug);

  if (!portfolioItem) {
    notFound();
  }

  // Producto relacionado
  const relatedProduct = products.find(
    (product) => product.id === portfolioItem.productId
  );

  // Imagen principal
  const mainImage =
    portfolioItem.homeImage || portfolioItem.img;

  // Mensaje personalizado
  const message = encodeURIComponent(
    `Hola, vi el proyecto ${portfolioItem.title} en su portafolio y me gustaría tener una solución similar para mi negocio.${
      relatedProduct
        ? ` Me interesa el servicio de ${relatedProduct.name}.`
        : ""
    }`
  );

  const whatsappUrl =
    `https://wa.me/529223400366?text=${message}`;

  return (
    <main className="pt-28 md:pt-32 pb-20">
      <div className="container max-w-5xl">

        {/* Navegación */}
        <Link
          href="/proyectos/"
          className="inline-flex items-center gap-2 text-sm opacity-70 hover:opacity-100 transition mb-8"
        >
          <span aria-hidden="true">←</span>
          Todos los proyectos
        </Link>

        {/* INTRO DEL PROYECTO */}
        <header className="max-w-3xl mb-8">

          <p className="text-sm text-[var(--accent)] mb-3">
            {portfolioItem.category || portfolioItem.type}
          </p>

          <h1 className="text-4xl md:text-6xl tracking-tight mb-5">
            {portfolioItem.title}
          </h1>

          <p className="text-lg md:text-xl leading-relaxed text-neutral-600">
            {portfolioItem.description}
          </p>

        </header>

        {/* IMAGEN PRINCIPAL */}
        {mainImage && (
          <div className="relative w-full aspect-[5/3] rounded-2xl overflow-hidden bg-neutral-100">

            <Image
              src={mainImage}
              alt={`Diseño web desarrollado para ${portfolioItem.title}`}
              fill
              sizes="(max-width: 768px) 100vw, 1000px"
              loading="eager"
              className={
                portfolioItem.homeImage
                  ? "object-cover"
                  : "object-contain"
              }
            />

          </div>
        )}

        {/* BOTONES PRINCIPALES */}
        <div className="mt-6 flex flex-col sm:flex-row gap-3">

          {portfolioItem.url && (
            <a
              href={portfolioItem.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary text-center"
            >
              Ver sitio funcionando ↗
            </a>
          )}

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-accent text-center"
          >
            Quiero algo similar
          </a>

        </div>

        {/* SOBRE EL PROYECTO */}
        {(portfolioItem.challenge ||
          portfolioItem.solution ||
          portfolioItem.longDescription) && (

          <section className="mt-16 md:mt-20">

            <h2 className="text-3xl tracking-tight mb-8">
              Sobre el proyecto
            </h2>

            <div
              className={`grid grid-cols-1 gap-8 ${
                portfolioItem.challenge &&
                (portfolioItem.solution ||
                  portfolioItem.longDescription)
                  ? "md:grid-cols-2"
                  : ""
              }`}
            >

              {portfolioItem.challenge && (
                <div>

                  <h3 className="text-xl mb-3">
                    La necesidad
                  </h3>

                  <p className="leading-relaxed text-neutral-600">
                    {portfolioItem.challenge}
                  </p>

                </div>
              )}

              {(portfolioItem.solution ||
                portfolioItem.longDescription) && (

                <div>

                  <h3 className="text-xl mb-3">
                    La solución
                  </h3>

                  <p className="leading-relaxed text-neutral-600">
                    {portfolioItem.solution ||
                      portfolioItem.longDescription}
                  </p>

                </div>

              )}

            </div>

          </section>

        )}

        {/* FUNCIONALIDADES */}
        {portfolioItem.features?.length > 0 && (

          <section className="mt-14">

            <h2 className="text-3xl tracking-tight mb-6">
              Funcionalidades desarrolladas
            </h2>

            <div className="bg-white border border-neutral-200 rounded-2xl p-6 md:p-8">

              <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">

                {portfolioItem.features.map((feature, index) => (

                  <li
                    key={index}
                    className="flex items-start gap-3"
                  >

                    <span
                      className="font-semibold text-[var(--accent)]"
                      aria-hidden="true"
                    >
                      ✓
                    </span>

                    <span>{feature}</span>

                  </li>

                ))}

              </ul>

            </div>

          </section>

        )}

        {/* GALERÍA */}
        {portfolioItem.gallery?.length > 0 && (

          <section className="mt-16">

            <h2 className="text-3xl tracking-tight mb-6">
              Conoce el proyecto
            </h2>

            <div
              className={`grid grid-cols-1 gap-6 ${
                portfolioItem.gallery.length > 1
                  ? "md:grid-cols-2"
                  : "max-w-2xl mx-auto"
              }`}
            >

              {portfolioItem.gallery.map((image, index) => (

                <div
                  key={index}
                  className="relative w-full aspect-square rounded-2xl overflow-hidden bg-neutral-100 border border-neutral-200"
                >

                  <Image
                    src={image}
                    alt={`${portfolioItem.title} - Vista ${index + 1}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-contain"
                  />

                </div>

              ))}

            </div>

          </section>

        )}

        {/* TECNOLOGÍAS */}
        {portfolioItem.tags?.length > 0 && (

          <section className="mt-12 pt-8 border-t border-neutral-200">

            <h2 className="text-lg font-semibold mb-4">
              Tecnologías utilizadas
            </h2>

            <div className="flex flex-wrap gap-2">

              {portfolioItem.tags.map((tech, index) => (

                <span
                  key={index}
                  className="px-3 py-1 bg-neutral-100 border border-neutral-200 rounded-full text-xs text-neutral-600"
                >
                  {tech}
                </span>

              ))}

            </div>

            {portfolioItem.githubUrl && (

              <a
                href={portfolioItem.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-sm underline mt-5"
              >
                Ver código del proyecto ↗
              </a>

            )}

          </section>

        )}

        {/* CONVERSIÓN */}
        <section className="mt-16 md:mt-20 bg-white rounded-2xl border border-neutral-200 p-8 md:p-12 text-center">

          {relatedProduct && (
            <p className="text-sm text-[var(--accent)] mb-4">
              {relatedProduct.name}
            </p>
          )}

          <h2 className="text-3xl md:text-4xl max-w-2xl mx-auto mb-5 tracking-tight">
            ¿Te gustaría tener algo así para tu negocio?
          </h2>

          <p className="text-neutral-600 leading-relaxed max-w-xl mx-auto mb-8">
            Cuéntanos qué necesitas y descubramos cómo
            podemos adaptar esta solución a tu negocio.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-3">

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-accent"
            >
              Hablemos de mi proyecto
            </a>

            <Link
              href="/precios/#cotizador"
              className="btn btn-primary"
            >
              Ver opciones y precios
            </Link>

          </div>

          <p className="text-xs text-neutral-500 mt-5">
            Cada proyecto se adapta a las necesidades de tu negocio.
          </p>

        </section>

        {/* VOLVER */}
        <div className="mt-10">

          <Link
            href="/proyectos/"
            className="inline-flex items-center gap-2 text-sm hover:opacity-60 transition"
          >
            ← Volver al portafolio
          </Link>

        </div>

      </div>
    </main>
  );
}