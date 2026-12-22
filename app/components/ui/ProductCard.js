import Link from "next/link";
import Image from "next/image";

export default function ProductCard({
  name,
  basePrice,
  audience,
  description,
  features,
  renewalNote,
  cta,
  ejemplo,
  image,
}) {
  const message = encodeURIComponent(
    `Hola, quiero información sobre el servicio de ${name}`
  );

  return (
    <article className="h-full p-5 md:p-6 rounded-2xl border border-neutral-200 bg-white flex flex-col gap-5">

      {/* Imagen del producto */}
      <div className="relative w-full aspect-[5/3] rounded-xl overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          sizes="(max-width: 767px) 100vw, 50vw"
          className="object-cover"
        />
      </div>

      {/* Público objetivo */}
      <p className="text-sm text-neutral-500">
        {audience}
      </p>

      {/* Nombre */}
      <h3 className="text-xl md:text-2xl font-semibold tracking-tight">
        {name}
      </h3>

      {/* Descripción */}
      <p className="text-neutral-600 leading-relaxed">
        {description}
      </p>

      {/* Precio */}
      <div>
        <div className="flex items-baseline gap-1.5">
          <span className="text-3xl md:text-4xl font-semibold tracking-tight">
            ${basePrice.toLocaleString("en-US")}
          </span>

          <span className="text-sm font-medium">
            MXN
          </span>
        </div>

        <p className="mt-2 text-sm text-neutral-500">
          Precio base de desarrollo
        </p>
      </div>

      <hr className="border-neutral-200" />

      {/* Características */}
      <ul className="space-y-3 text-sm flex-1">
        {features.map((feature, index) => (
          <li
            key={index}
            className="flex items-start gap-3"
          >
            <span
              className="text-[var(--accent)] font-semibold"
              aria-hidden="true"
            >
              ✓
            </span>

            <span>{feature}</span>
          </li>
        ))}
      </ul>

      {/* Renovación */}
      <div className="pt-4 border-t border-neutral-200">
        <p className="text-xs text-neutral-500 leading-relaxed">
          {renewalNote}
        </p>
      </div>

      {/* Botón principal */}
      <a
        href={`https://wa.me/529223400366?text=${message}`}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-primary text-center w-full"
      >
        {cta}
      </a>

      {/* Vista del proyecto */}
      <Link
        href={ejemplo}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm text-center font-medium underline underline-offset-4 hover:opacity-70 transition"
      >
        Ver ejemplo funcionando
      </Link>

    </article>
  );
}