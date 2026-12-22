import Link from "next/link";
import "bootstrap-icons/font/bootstrap-icons.css";

export default function Contact() {
  const message = encodeURIComponent(
    "¡Hola, Flat Latte! Me gustaría platicar sobre mi negocio y conocer qué opciones tienen para mí."
  );

  const whatsappUrl = `https://wa.me/529223400366?text=${message}`;

  const benefits = [
    "Sin compromiso",
    "Trato directo",
    "Precios claros",
  ];

  return (
    <section id="contact" className="section bg-[var(--bg)]">
      <div className="container text-center">
        <div className="max-w-3xl mx-auto">

  

          {/* Encabezado */}
          <h2 className="subtitle mt-6">
            Hablemos de tu negocio.
            <span className="block">
              El café va por nuestra cuenta.
            </span>
          </h2>

          {/* Descripción */}
          <p className="max-w-2xl mx-auto mt-6 leading-relaxed">
            ¿Tienes una idea o no sabes por dónde empezar?
            Cuéntanos sobre tu negocio y te ayudamos a
            encontrar la solución digital que necesitas.
          </p>

          {/* Botones */}
          <div className="mt-8 flex flex-col sm:flex-row justify-center items-stretch sm:items-center gap-3">

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-accent text-center"
              data-analytics-location="contact"

            >
              <i
                className="bi bi-whatsapp me-2"
                aria-hidden="true"
              />
              Platiquemos por WhatsApp
            </a>

            <Link
              href="/precios"
              className="btn btn-primary text-center"
            >
              Cotizar mi proyecto
            </Link>

          </div>

          {/* Elementos de confianza */}
          <ul className="mt-6 flex flex-wrap justify-center items-center gap-x-6 gap-y-3">
            {benefits.map((benefit) => (
              <li
                key={benefit}
                className="flex items-center gap-2 text-sm"
              >
                <i
                  className="bi bi-check2 text-[var(--accent)]"
                  aria-hidden="true"
                />
                {benefit}
              </li>
            ))}
          </ul>

          {/* Alcance geográfico */}
          <div className="mt-12 pt-6 border-t border-black/10">
            <p className="text-sm text-neutral-500">
              <i
                className="bi bi-cup-hot me-2"
                aria-hidden="true"
              />
              Prometemos responder antes de que se te enfríe el café.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}