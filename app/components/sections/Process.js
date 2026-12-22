import Link from "next/link";
import "bootstrap-icons/font/bootstrap-icons.css";

const steps = [
  {
    number: "01",
    icon: "bi-chat-dots",
    title: "Platiquemos",
    description:
      "Conocemos tu negocio, escuchamos tus necesidades y te recomendamos la solución que realmente necesitas.",
  },
  {
    number: "02",
    icon: "bi-file-earmark-text",
    title: "Definimos tu proyecto",
    description:
      "Acordamos el precio, lo que incluye tu sitio, los materiales necesarios y los tiempos de entrega antes de comenzar.",
  },
  {
    number: "03",
    icon: "bi-code-slash",
    title: "Manos al código",
    description:
      "Diseñamos y desarrollamos tu sitio. Durante el proceso, revisamos contigo los detalles para que el resultado represente a tu negocio.",
  },
  {
    number: "04",
    icon: "bi-cup-hot",
    title: "Listo para servir",
    description:
      "Publicamos tu sitio, dejamos todo configurado y te explicamos cómo utilizarlo. Tu negocio ya está en línea.",
  },
];

const benefits = [
  "Conoces el precio antes de contratar",
  "Pago único de desarrollo",
  "Renovación anual informada desde el inicio",
];

export default function Process() {
  return (
    <section id="process" className="section bg-[var(--bg)]">
      <div className="container">

        {/* Encabezado */}
        <header className="text-center mb-12">
          <header className="text-center mb-12">
            <h2 className="subtitle">
              Tu negocio en versión digital
            </h2>

            <p className="max-w-2xl mx-auto mt-4">
              Tan fácil como charlar, diseñar y servirlo online.
              Sin complicaciones y con precios claros desde el inicio.
            </p>
          </header>
        </header>

        {/* Proceso */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => (
            <article
              key={step.number}
              className="p-6 bg-white rounded-lg shadow-sm border border-black/5 flex flex-col"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="text-sm font-medium text-neutral-400">
                  {step.number}
                </span>

                <i
                  className={`bi ${step.icon} text-3xl text-[var(--accent)]`}
                  aria-hidden="true"
                />
              </div>

              <h3 className="text-xl font-semibold mb-3">
                {step.title}
              </h3>

              <p className="text-sm leading-relaxed">
                {step.description}
              </p>
            </article>
          ))}
        </div>

        {/* Condiciones claras */}
        <div className="mt-8 p-5 border border-black/10 rounded-lg">
          <ul className="flex flex-col lg:flex-row lg:justify-center lg:items-center gap-4 lg:gap-8">
            {benefits.map((benefit) => (
              <li
                key={benefit}
                className="flex items-center gap-2 text-sm"
              >
                <i
                  className="bi bi-check-circle text-[var(--accent)]"
                  aria-hidden="true"
                />

                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* CTA */}
        <div className="mt-10 text-center">
          <Link href="/precios" className="btn btn-primary">
            Cotizar mi proyecto
          </Link>

          <p className="mt-3 text-sm text-neutral-500">
            El primer paso no implica ningún compromiso.
          </p>
        </div>

      </div>
    </section>
  );
}