import Image from "next/image";
import Link from "next/link";
import "bootstrap-icons/font/bootstrap-icons.css";

export default function AboutMe() {
  const values = [
    {
      icon: "bi-people",
      title: "Equipo pequeño",
      description:
        "Comunicación directa y atención cercana durante todo tu proyecto."
    },
    {
      icon: "bi-code-slash",
      title: "Tecnología útil",
      description:
        "Desarrollamos lo que tu negocio necesita, sin complicaciones innecesarias."
    },
    {
      icon: "bi-cup-hot",
      title: "Hecho con cuidado",
      description:
        "Cuidamos cada detalle, desde el diseño hasta el funcionamiento."
    }
  ];

  return (
    <section className="bg-[var(--bg)] pt-32 pb-20">
      <div className="container max-w-5xl mx-auto">

        {/* Presentación del estudio */}
        <header className="max-w-3xl mx-auto text-center mb-14">

          <h1 className="text-4xl md:text-6xl tracking-tight leading-tight mb-6">
            Un pequeño estudio. Grandes ganas de hacer las cosas bien.
          </h1>

          <p className="text-base md:text-lg leading-relaxed">
            Somos un estudio digital independiente que combina
            tecnología, diseño y comunicación para ayudar a
            pequeños negocios a crecer.
          </p>

        </header>

        {/* Sobre flat latte */}
        <div className="max-w-3xl mx-auto space-y-5 leading-relaxed mb-12">

          <p>
            flat latte nace de una idea sencilla: la tecnología
            debería facilitar las cosas, no complicarlas.
          </p>

          <p>
            Somos un equipo pequeño que desarrolla páginas web,
            catálogos digitales y herramientas pensadas para
            resolver necesidades reales de tu negocio.
          </p>

          <p>
            Trabajamos desde Coatzacoalcos, Veracruz, con negocios
            de todo México. Nos gusta mantener una comunicación
            cercana, cuidar los detalles y crear soluciones que
            tengan sentido para cada cliente.
          </p>

        </div>

        {/* Fundadora */}
        {/* <div className="max-w-3xl mx-auto bg-white border border-neutral-200 rounded-2xl p-6 md:p-8">

          <div className="flex items-center gap-5 mb-6">

            <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden shrink-0">
              <Image
                src="/assets/img/vianey.webp"
                alt="Vianey Marcelo, fundadora de flat latte"
                fill
                sizes="96px"
                className="object-cover"
              />
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-1">
                Vianey Marcelo
              </h2>

              <p className="text-sm text-neutral-500">
                Fundadora · Desarrollo web
              </p>
            </div>

          </div>

          <div className="space-y-4 text-sm md:text-base leading-relaxed">

            <p>
              Soy comunicóloga y desarrolladora web. Desde 2013
              trabajo con tecnología, comunicación y proyectos
              creativos.
            </p>

            <p>
              Mi experiencia en desarrollo web, producción
              multimedia y diseño instruccional influye en la
              forma en que trabajamos en flat latte: buscando
              que cada solución sea clara, funcional y fácil
              de utilizar.
            </p>

          </div>

        </div> */}

        {/* Filosofía */}
        <div className="mt-16 md:mt-24">

          <h2 className="subtitle text-center">
            Así trabajamos.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">

            {values.map((value) => (
              <div
                key={value.title}
                className="text-center p-4"
              >

                <i
                  className={`bi ${value.icon} text-4xl block mb-4`}
                  aria-hidden="true"
                />

                <h3 className="font-semibold mb-3">
                  {value.title}
                </h3>

                <p className="text-sm leading-relaxed opacity-80">
                  {value.description}
                </p>

              </div>
            ))}

          </div>

        </div>

        {/* Contacto */}
        <div className="max-w-2xl mx-auto mt-16 pt-12 border-t border-neutral-200 text-center">

          <h2 className="text-3xl md:text-4xl tracking-tight mb-4">
            ¿Nos tomamos un café?
          </h2>

          <p className="leading-relaxed mb-6">
            Cuéntanos sobre tu negocio y encontremos juntos
            una solución que realmente te sea útil.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-3">

            <a
              href="https://wa.me/529223400366?text=Hola%2C%20me%20gustar%C3%ADa%20platicar%20sobre%20mi%20negocio."
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <i className="bi bi-whatsapp me-2" />
              Hablemos
            </a>

            <Link
              href="/proyectos/"
              className="btn btn-accent"
            >
              Conoce nuestro trabajo
            </Link>

          </div>

        </div>

      </div>
    </section>
  );
}