import "bootstrap-icons/font/bootstrap-icons.css";

import Link from "next/link";
import ButtonHighlight from "../ui/ButtonHighlight";

import AnalyticsPreferences
  from "@/components/analytics/AnalyticsPreferences";

export default function Footer() {

  const serviceLinks = [
    {
      title: "Páginas web",
      url: "/servicios/paginas-web/",
    },
    {
      title: "Catálogos digitales",
      url: "/servicios/catalogo-whatsapp/",
    },
    {
      title: "Diseño web en Coatzacoalcos",
      url: "/diseno-web-coatzacoalcos/",
    },
    {
      title: "Precios",
      url: "/precios/",
    },
  ];

  const companyLinks = [
    {
      title: "Conoce Flat latte",
      url: "/nosotros/",
    },
    {
      title: "Proyectos",
      url: "/proyectos/",
    },
    {
      title: "Socios",
      url: "/socios/",
    },
    {
      title: "Contacto",
      url: "/#contact",
    },
  ];

  return (
    <footer className="bg-[var(--bg)] mt-16 border-t border-black/10">

      <div className="container py-10">

        <div className="grid grid-cols-2 lg:grid-cols-[2fr_1.5fr_1fr] gap-8 lg:gap-12">

          {/* Identidad de marca */}

          <div className="col-span-2 lg:col-span-1 text-center lg:text-left">

            <Link
              href="/"
              className="font-bold relative inline-block group py-1"
            >

              <h4 className="brand relative z-10">
                Flat latte
              </h4>

              <p className="text-xs relative z-10 mt-1">
                Hecho con café y código
              </p>

              <span className="absolute bottom-0 left-0 w-0 py-3 bg-yellow-200 opacity-60 -rotate-1 transition-all duration-300 group-hover:w-full z-0" />

            </Link>

            <p className="text-sm leading-relaxed mt-4 max-w-xs mx-auto lg:mx-0">
              Soluciones digitales para pequeños negocios.
            </p>

            {/* WhatsApp */}

            <div className="mt-4">

              <a
                href="https://wa.me/529223400366?text=Hola%21%20Me%20gustar%C3%ADa%20informaci%C3%B3n"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contactar a Flat latte por WhatsApp"
                className="relative inline-block group text-2xl"
                data-analytics-location="footer"
              >

                <i
                  className="bi bi-whatsapp relative z-10 py-1 px-2"
                  aria-hidden="true"
                />

                <span className="absolute bottom-0 left-0 w-0 py-4 bg-yellow-200 opacity-60 -rotate-1 transition-all duration-300 group-hover:w-full z-0" />

              </a>

            </div>

          </div>

          {/* Soluciones */}

          <nav aria-label="Servicios de Flat latte">

            <h4 className="text-base font-semibold mb-4">
              Soluciones
            </h4>

            <ul className="flex flex-col items-start gap-3 text-sm">

              {serviceLinks.map((item) => (
                <li key={item.url}>

                  <ButtonHighlight url={item.url}>
                    {item.title}
                  </ButtonHighlight>

                </li>
              ))}

            </ul>

          </nav>

          {/* Información de Flat latte */}

          <nav aria-label="Información de Flat latte">

            <h4 className="text-base font-semibold mb-4">
              Flat latte
            </h4>

            <ul className="flex flex-col items-start gap-3 text-sm">

              {companyLinks.map((item) => (
                <li key={item.url}>

                  <ButtonHighlight url={item.url}>
                    {item.title}
                  </ButtonHighlight>

                </li>
              ))}

            </ul>

          </nav>

        </div>

        {/* Información inferior */}

        <div className="border-t border-black/10 mt-10 pt-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs opacity-70">

          <p>
            © {new Date().getFullYear()} Flat latte.
          </p>

          <AnalyticsPreferences />

          <p>
            Desde Veracruz para todo México.
          </p>

        </div>

      </div>

    </footer>
  );
}