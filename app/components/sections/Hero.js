import Image from "next/image";
import Link from "next/link";
import imgHero from "@/public/assets/img/flatlatte-v.webp";

export default function Hero() {
  return (
    <section className="bg-[var(--bg)] pt-28 pb-12 lg:pt-32 lg:pb-20 xl:min-h-[90svh] flex items-center">
      <div className="container grid grid-cols-1 lg:grid-cols-2 items-center gap-10 lg:gap-12">

        {/* Contenido */}
        <div>

          <h1 className="text-4xl sm:text-6xl xl:text-7xl tracking-tight leading-[1.05]">
            Tu negocio tiene algo que merece ser visto
          </h1>

          <p className="mt-5 max-w-xl text-base md:text-lg leading-relaxed">
            Creamos páginas web y catálogos digitales para que
            tus clientes conozcan tus productos, te encuentren
            en Google y te contacten por WhatsApp.
          </p>

          {/* Botones */}
          <div className="mt-8 flex flex-col sm:flex-row gap-3">

            <Link
              href="/#product"
              className="btn btn-primary w-full sm:w-auto text-center"
            >
              Ver soluciones
            </Link>

            <Link
              href="/proyectos/"
              className="btn btn-accent w-full sm:w-auto text-center"
            >
              Ver proyectos
            </Link>

          </div>

          {/* Información comercial */}
          <p className="mt-5 text-sm opacity-70">
            Desde $1,900 MXN · Sin mensualidades obligatorias
          </p>
        </div>

        {/* Imagen */}
        <div className="relative w-full aspect-[4/3] lg:aspect-[4/5] xl:aspect-square rounded-lg overflow-hidden shadow-sm">
          <Image
            src={imgHero}
            alt="Flat Latte, estudio de desarrollo web para pequeños negocios"
            fill
            loading="eager"
            sizes="(max-width: 1023px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

      </div>
    </section>
  );
}