import "bootstrap-icons/font/bootstrap-icons.css";

export default function About() {
  const benefits = [
    {
      icon: "bi-search",
      title: "Que te encuentren",
      description:
        "Facilita que nuevos clientes descubran tu negocio."
    },
    {
      icon: "bi-bag",
      title: "Que comprar sea fácil",
      description:
        "Muestra tus productos y recibe pedidos sin tantas vueltas."
    },
    {
      icon: "bi-shield-check",
      title: "Sin dramas técnicos",
      description:
        "Tú te encargas de tu negocio. Nosotros, de la tecnología."
    }
  ];

  return (
    <section id="about" className="section">
      <div className="container text-center">

        <h2 className="subtitle">
          Soluciones digitales tostadas a fuego lento.
        </h2>

        <p className="mx-auto max-w-3xl mb-6">
          Tu negocio no necesita herramientas complicadas. 
          Necesita soluciones que le ayuden a crecer, 
          ahorrar tiempo y conectar con sus clientes.
        </p>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="p-4 md:p-6 text-center"
            >
              <i
                className={`bi ${benefit.icon} text-5xl block mb-4`}
                aria-hidden="true"
              />

              <h3 className="font-semibold mb-2">
                {benefit.title}
              </h3>

              <p className="text-sm leading-relaxed opacity-80">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}