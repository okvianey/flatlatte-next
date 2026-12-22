import Link from "next/link";
import Image from "next/image";
import logo from "@/public/assets/img/logo-black-a.png";

const footerLinks = [
  {
    title: "Beneficios",
    href: "/socios/#beneficios",
  },
  {
    title: "Tarifas",
    href: "/socios/#tarifas",
  },
  {
    title: "Cómo funciona",
    href: "/socios/#como-funciona",
  },
  {
    title: "Preguntas frecuentes",
    href: "/socios/#faq",
  },
];

const whatsappNumber =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "";

const whatsappMessage = encodeURIComponent(
  "¡Hola, Flat latte! Me interesa conocer más sobre su programa de colaboradores. ☕"
);

export default function FooterSocios() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#352920] text-white">

      <div className="container py-14 sm:py-16">

        <div className="grid gap-10 sm:grid-cols-2
          lg:grid-cols-[1.4fr_1fr_1fr]">

          {/* Marca */}
          <div>
            <Link
              href="/socios/"
              className="inline-flex items-center gap-3"
            >
              <Image
                src={logo}
                alt="Flat latte"
                width={50}
                height={50}
                className="h-auto w-[45px]
                  brightness-0 invert"
              />

              <div className="flex flex-col">
                <span className="brand text-white">
                  flat latte
                </span>

                <span className="mt-1 text-xs text-white/60">
                  Colaboradores
                </span>
              </div>
            </Link>

            <p className="mt-5 max-w-xs text-sm
              leading-relaxed text-white/70">
              Soluciones digitales para freelancers y agencias.
            </p>

          </div>

          {/* Navegación */}
          <div>
            <h3 className="mb-5 text-sm font-semibold text-white">
              Programa de colaboradores
            </h3>

            <ul className="space-y-3">

              {footerLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/70
                      transition-colors hover:text-white"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}

            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h3 className="mb-5 text-sm font-semibold text-white">
              Hablemos
            </h3>

            <p className="mb-5 max-w-xs text-sm
              leading-relaxed text-white/70">
              ¿Tienes un proyecto en mente?
              Cuéntanos cómo podemos colaborar.
            </p>

            <Link
               href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3
                rounded-[2px] border border-white/50
                px-5 py-3 text-sm text-white
                transition-colors hover:border-white
                hover:bg-white hover:text-[#352920]"
            >
              Quiero colaborar

              <i
                className="bi bi-arrow-up-right"
                aria-hidden="true"
              />
            </Link>
          </div>

        </div>

        {/* Footer inferior */}
        <div className="mt-12 flex flex-col gap-5
          border-t border-white/15 pt-6 text-xs
          text-white/60 sm:flex-row
          sm:items-center sm:justify-between">

          <p>
            © {year} flat latte
          </p>

          <Link
            href="/"
            className="inline-flex items-center gap-2
              transition-colors hover:text-white"
          >
            <i
              className="bi bi-arrow-left"
              aria-hidden="true"
            />

            Volver al sitio principal
          </Link>

        </div>

      </div>

    </footer>
  );
}