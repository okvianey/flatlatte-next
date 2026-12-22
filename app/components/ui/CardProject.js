import Image from "next/image";
import Link from "next/link";
import "bootstrap-icons/font/bootstrap-icons.css";

export default function CardProject({
  title,
  href,
  img,
  homeImage,
  type,
  category,
  description,
}) {
  const projectImage = homeImage || img;

  return (
    <Link
      href={href}
      className="
        group flex h-full flex-col
        bg-white rounded-xl
        border border-black/10
        overflow-hidden
        transition-all duration-300
        hover:shadow-lg
        hover:-translate-y-1
      "
    >
      {/* Mockup del proyecto */}
      <div className="relative w-full aspect-[5/3] bg-[var(--surface-muted)] overflow-hidden">

        <Image
          src={projectImage}
          alt={`Proyecto ${title} desarrollado por flat latte`}
          fill
          sizes="
            (max-width: 640px) 100vw,
            (max-width: 1024px) 50vw,
            33vw
          "
          className="object-contain"
        />

      </div>

      {/* Información del proyecto */}
      <div className="p-5 flex flex-col flex-1">

        <p className="text-xs text-[var(--accent)] mb-2">
          {category || type}
        </p>

        <h3 className="text-xl font-semibold mb-2">
          {title}
        </h3>

        {description && (
          <p className="text-sm leading-relaxed text-neutral-600 mb-5">
            {description}
          </p>
        )}

        <div className="mt-auto pt-4 border-t border-black/10 flex items-center justify-between">

          <span className="text-sm font-medium">
            Ver proyecto
          </span>

          <i
            className="bi bi-arrow-up-right transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            aria-hidden="true"
          />

        </div>

      </div>
    </Link>
  );
}