import "bootstrap-icons/font/bootstrap-icons.css";
import Link from "next/link";
import ButtonHighlight from "../ui/ButtonHighlight";

export default function Footer() {
  const footerLinks = [
    {
      title: "Conoce Flat Latte",
      url: "/nosotros/"
    },
    {
      title: "Proyectos",
      url: "/proyectos/"
    },
    {
      title: "Precios",
      url: "/precios/"
    },
    {
      title: "Socios",
      url: "/socios/"
    },
    {
      title: "Contacto",
      url: "/#contact"
    }
  ];

  return (
    <footer className="bg-[var(--bg)] mt-16 border-t border-black/10">

      <div className="container py-10">

        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">

          {/* Identidad de marca */}
          <Link
            href="/"
            className="font-bold relative inline-block group py-1 text-center lg:text-left"
          >
            <h4 className="relative z-10">
              Flat Latte
            </h4>

            <p className="text-xs relative z-10">
              Hecho con café y código
            </p>

            <span className="absolute bottom-0 left-0 w-0 py-3 bg-yellow-200 opacity-60 -rotate-1 transition-all duration-300 group-hover:w-full z-0" />
          </Link>

          {/* Navegación */}
          <nav
            aria-label="Navegación del pie de página"
            className="flex flex-wrap justify-center items-center gap-x-5 gap-y-3 text-sm"
          >
            {footerLinks.map((item) => (
              <ButtonHighlight
                key={item.url}
                url={item.url}
              >
                {item.title}
              </ButtonHighlight>
            ))}
          </nav>

          {/* WhatsApp */}
          <div className="flex items-center justify-center">

            <a
              href="https://wa.me/529223400366?text=Hola%21%20Me%20gustar%C3%ADa%20informaci%C3%B3n"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contactar a Flat Latte por WhatsApp"
              className="relative inline-block group text-3xl"
            >
              <i
                className="bi bi-whatsapp relative z-10 py-1 px-2"
                aria-hidden="true"
              />

              <span className="absolute bottom-0 left-0 w-0 py-4 bg-yellow-200 opacity-60 -rotate-1 transition-all duration-300 group-hover:w-full z-0" />

            </a>

          </div>

        </div>

        {/* Información inferior */}
        <div className="border-t border-black/10 mt-8 pt-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs opacity-70">

          <p>
            © {new Date().getFullYear()} Flat Latte.
          </p>

          <p>
            Desde Veracruz para todo México.
          </p>

        </div>

      </div>

    </footer>
  );
}