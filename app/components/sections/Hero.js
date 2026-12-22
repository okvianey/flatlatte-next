"use client";

import { usePricing } from "@/components/pricing/PricingProvider";
import Image from "next/image";
import Link from "next/link";
import "bootstrap-icons/font/bootstrap-icons.css";

import imgHero from "@/public/assets/img/hero-flatlatte.webp";

export default function Hero() {
  const { products } = usePricing();

  const whatsappMessage = encodeURIComponent(
    "Hola, me gustaría recibir asesoría sobre qué solución digital necesita mi negocio."
  );

  return (
    <section
      id="home"
      className="
        bg-[var(--bg)]
        min-h-svh
        flex items-center
        pt-28 pb-12
        lg:pt-28 lg:pb-16
      "
    >

      <div className="container">

        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] items-center gap-10 lg:gap-16">

          {/* Contenido principal */}
          <div>

            <p className="text-sm font-medium text-[var(--accent)] mb-4">
              Desarrollo web para pequeños negocios
            </p>

            <h1 className="
              text-5xl
              sm:text-6xl
              lg:text-7xl
              tracking-tight
              leading-[1.05]
            ">
              Tu negocio tiene algo que merece ser visto.
            </h1>

            <p className="
              mt-6
              max-w-xl
              text-base
              md:text-lg
              leading-relaxed
              text-neutral-600
            ">
              Creamos páginas web y catálogos digitales para que
              tus clientes te encuentren, conozcan tus productos
              y te contacten fácilmente.
            </p>


            {/* Botones */}
            <div className="mt-8 flex flex-col sm:flex-row gap-3">

              <Link
                href="/#product"
                className="btn btn-accent text-center"
              >
                Ver soluciones y precios

                <i
                  className="bi bi-arrow-right ms-2"
                  aria-hidden="true"
                />
              </Link>

              <a
                href={`https://wa.me/529223400366?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary text-center"
                data-analytics-location="hero"
              >

                <i
                  className="bi bi-whatsapp me-2"
                  aria-hidden="true"
                />

                Hablemos de tu negocio

              </a>

            </div>


            {/* Información de precios */}
            <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs md:text-sm text-neutral-600">

              <span>
                Desde <strong>${Math.min(...products.map(product => product.basePrice)).toLocaleString("en-US")} MXN</strong>
              </span>

              <span className="hidden sm:inline">·</span>

              <span>
                Sin mensualidades obligatorias
              </span>

            </div>

          </div>


          {/* Fotografía */}
          <div className="w-full max-w-[440px] mx-auto lg:ms-auto">

            <div className="
              relative
              w-full
              aspect-[3/4]
              rounded-xl
              overflow-hidden
              bg-[var(--surface-muted)]
            ">

              <Image
                src={imgHero}
                alt="Trabajando en el desarrollo de proyectos digitales de flat latte"
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(max-width: 640px) 100vw, 440px"
                className="object-cover object-center"
              />

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}