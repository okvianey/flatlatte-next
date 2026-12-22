"use client";

import { usePricing } from "@/components/pricing/PricingProvider";

export default function Faq() {
  const { products, mantenimientoPlans } = usePricing();

  const catalogo = products.find(
    (product) => product.type === "whatsapp"
  );

  const web = products.find(
    (product) => product.type === "web"
  );

  const enlaceFlatlatte = mantenimientoPlans[ 0 ];

  const enlacePersonalizado = mantenimientoPlans[ 1 ];

  const formatPrice = (price) =>
    `$${price.toLocaleString("en-US")} MXN`;


  const faqs = [

    {
      q: "¿Qué solución necesito para mi negocio?",

      a: `Depende de lo que quieras lograr.

Si vendes productos por WhatsApp y necesitas mostrarlos de forma organizada, nuestro Catálogo de Ventas es un excelente punto de partida.

Si ofreces servicios, quieres transmitir confianza o necesitas que más personas encuentren tu negocio en internet, te recomendamos la Página Web Profesional + Google.

Si todavía no sabes qué elegir, podemos ayudarte a encontrar una solución sin compromiso y sin hacerte gastar de más.`,
    },


    {
      q: "¿Qué incluye el Catálogo de Ventas por WhatsApp?",

      a: `Desde ${formatPrice(catalogo.basePrice)}, tendrás un espacio digital para mostrar tus productos y facilitar los pedidos por WhatsApp.

Incluye:

• Hasta 2 secciones.
• Catálogo de hasta 10 productos.
• Botón directo a WhatsApp.
• Enlace flat latte durante el primer año.
• 2 revisiones incluidas.
• Diseño adaptable a celulares.

Si necesitas más funcionalidades, podemos personalizar tu proyecto.`,
    },


    {
      q: "¿Qué incluye la Página Web Profesional + Google?",

      a: `Desde ${formatPrice(web.basePrice)}, desarrollamos una página web que permite presentar tu negocio, generar confianza y facilitar el contacto con nuevos clientes.

Incluye:

• Hasta 5 secciones.
• Configuración y optimización de tu Perfil de Empresa en Google, cuando tu negocio cumple los requisitos.
• Conexión con WhatsApp.
• Dominio personalizado y hospedaje por un año.
• 3 revisiones incluidas.
• Diseño adaptable a celulares.

El objetivo es construir una presencia digital profesional que represente tu negocio.`,
    },


    {
      q: "¿Puedo vender sin usar pasarelas de pago?",

      a: `¡Claro! No necesitas contratar una tienda en línea tradicional para comenzar a vender.

Puedes mostrar tus productos y recibir solicitudes o pedidos por WhatsApp, mientras continúas cobrando como normalmente lo haces: transferencia, efectivo, terminal bancaria u otro método que utilices.

Si necesitas un carrito de pedidos, pagos en línea u otras funcionalidades adicionales, podemos evaluar su integración y cotizarlas según tu proyecto.`,
    },


    {
      q: "¿Puedo actualizar mis productos, precios o imágenes por mi cuenta?",

      a: `Nuestros productos base no incluyen un panel de administración.

Si necesitas realizar cambios frecuentes en tus productos, precios, fotografías o textos, podemos evaluar la integración de un panel de control y cotizarlo por separado.

También puedes solicitarnos cambios puntuales cuando los necesites. Te confirmaremos su costo antes de realizarlos.

La idea es que tengas una solución adecuada a tu negocio, sin pagar por herramientas que no utilizas.`,
    },


    {
      q: "¿Qué son los extras y los packs?",

      a: `Los extras son funcionalidades o servicios adicionales que puedes incorporar según las necesidades de tu negocio.

Por ejemplo:

• Redacción de los textos de tu página.
• Configuración de tu Perfil de Empresa en Google.
• Dominio personalizado.
• Sistema de pedidos por WhatsApp.
• Sistema de reservas en línea.

Los packs agrupan algunos de estos extras con un precio preferencial.

Puedes conocer las opciones compatibles con cada producto y calcular su precio directamente en nuestro cotizador.`,
    },


    {
      q: "¿Mi página aparecerá en Google?",

      a: `Trabajamos para que tu sitio pueda ser encontrado por los buscadores y, cuando tu servicio lo incluye y tu negocio reúne los requisitos, configuramos u optimizamos tu Perfil de Empresa en Google.

Sin embargo, aparecer en los primeros resultados depende de factores como tu ubicación, competencia, contenido y tiempo de posicionamiento.

No prometemos primeros lugares en Google. Nuestro objetivo es ayudarte a construir una presencia digital bien preparada para que nuevos clientes puedan encontrarte.`,
    },


    {
      q: "¿Tengo que pagar una mensualidad?",

      a: `No. El desarrollo de tu proyecto se realiza mediante un pago único, de acuerdo con las características que hayas contratado.

El primer año de enlace o de dominio y hospedaje está incluido, según el producto elegido.

A partir del segundo año, únicamente tendrás que realizar una renovación anual si deseas mantener activo tu proyecto con nosotros.

No hay mensualidades obligatorias ni cobros automáticos.`,
    },


    {
      q: "¿Cuánto cuesta la renovación anual?",

      a: `La renovación corresponde a los servicios técnicos necesarios para mantener tu proyecto en línea después del primer año.

Enlace flat latte: ${formatPrice(enlaceFlatlatte.price)} al año.

• Enlace activo (tunegocio.flatlatte.com).
• Mantenimiento técnico.
• Respaldo de seguridad.

Enlace personalizado: ${formatPrice(enlacePersonalizado.price)} al año.

• Dominio personalizado y hospedaje.
• Mantenimiento técnico.
• Respaldo de seguridad.

El pago es anual, no mensual, y no se realiza automáticamente.

En nuestro cotizador puedes consultar la renovación correspondiente a tu proyecto antes de contratar.`,
    },


    {
      q: "¿Qué pasa si decido no renovar mi proyecto?",

      a: `No estás obligado a renovar.

Si decides no continuar con nosotros, tu sitio podrá permanecer en línea hasta el vencimiento de los servicios contratados.

Después de esa fecha, el enlace, dominio u hospedaje que administramos dejará de mantenerse activo.

Si deseas trasladar tu proyecto a otro proveedor, podemos revisar las opciones de acuerdo con las características y condiciones de tu sitio.`,
    },


    {
      q: "¿La renovación anual incluye cambios en mi página?",

      a: `La renovación anual incluye los servicios técnicos necesarios para mantener tu proyecto en línea, así como el mantenimiento técnico y los respaldos correspondientes.

No incluye rediseños, nuevas funcionalidades, cambios de contenido ni actualizaciones de productos.

Si necesitas realizar algún cambio después de la entrega, puedes solicitarlo y te compartiremos su costo antes de comenzar.`,
    },


    {
      q: "¿Cuánto tiempo toma entregar mi proyecto?",

      a: `Los tiempos estimados dependen del tipo de solución que necesites.

• Catálogo de Ventas por WhatsApp: desde 48 horas.
• Página Web Profesional: entre 2 y 4 semanas.

El plazo también depende de los materiales disponibles, las funcionalidades contratadas y las revisiones.

Siempre acordamos una fecha estimada de entrega antes de comenzar el desarrollo.`,
    },


    {
      q: "¿Qué necesito para comenzar mi proyecto?",

      a: `Lo primero es conocer tu negocio y lo que quieres lograr.

Generalmente necesitaremos:

• Nombre e información de tu negocio.
• Logo, si ya cuentas con uno.
• Fotografías de tus productos o servicios.
• Textos e información de contacto.

Si todavía no tienes todos los materiales, no te preocupes. Podemos orientarte y evaluar qué servicios adicionales necesitas.

Antes de comenzar, confirmaremos contigo el alcance, precio y condiciones de contratación.`,
    },


    {
      q: "¿Puedo agregar más funcionalidades después?",

      a: `Por supuesto. Tu negocio puede crecer y tu sitio también.

Puedes comenzar con una solución sencilla y posteriormente agregar nuevas secciones, productos, sistemas de pedidos, reservas u otras funcionalidades.

Evaluaremos cada ampliación y te compartiremos una cotización antes de realizar cualquier cambio.

No tienes que contratarlo todo desde el principio.`,
    },

  ];


  return (

    <section
      id="faq"
      className="section bg-[var(--bg)]"
    >

      <div className="container">

        <h2 className="subtitle-left">
          Preguntas frecuentes
        </h2>


        <p className="mb-8 text-neutral-600 max-w-2xl">

          Todo lo que necesitas saber antes de llevar
          tu negocio a internet.

        </p>


        <div className="space-y-3">

          {faqs.map((faq, i) => (

            <details
              key={i}
              className="bg-white p-4 md:p-5 rounded shadow group"
            >

              <summary
                className="
                  cursor-pointer
                  font-medium
                  flex justify-between
                  items-center
                  gap-4
                  list-none
                  [&::-webkit-details-marker]:hidden
                "
              >

                <span className="text-base md:text-lg">

                  {faq.q}

                </span>


                <span
                  aria-hidden="true"
                  className="
                    text-sm opacity-60
                    shrink-0
                    group-open:rotate-180
                    transition-transform
                    duration-300
                  "
                >

                  ↓

                </span>

              </summary>


              <p className="
                mt-4 pt-4
                border-t border-black/5
                text-sm
                leading-relaxed
                text-neutral-600
                whitespace-pre-line
              ">

                {faq.a}

              </p>

            </details>

          ))}

        </div>

      </div>

    </section>

  );

}