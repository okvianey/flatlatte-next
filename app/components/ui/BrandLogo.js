import Link from "next/link";
import BrandIcon from "./BrandIcon";

export default function BrandLogo({
  variant = "dark",
  socios = false,
  showText = true,
  compactMobile = false,
  eager = false,
  onClick,
  className = "",
}) {
  return (
    <Link
      href={socios ? "/socios/" : "/"}
      onClick={onClick}
      aria-label={
        socios
          ? "flat latte - colaboradores"
          : "flat latte - inicio"
      }
      className={`
        brand-logo
        brand-logo-${variant}
        ${compactMobile ? "brand-logo-compact" : ""}
        ${className}
      `}
    >

      {/* Isotipo */}

      <BrandIcon
        variant={variant}
        eager={eager}
        className="brand-logo-icon"
      />

      {/* Nombre */}

      {showText && (
        <span className="brand-logo-content">

          <span className="brand-logo-name">
            flat latte
          </span>

          {socios && (
            <span className="brand-logo-subtitle">
              colaboradores
            </span>
          )}

        </span>
      )}

    </Link>
  );
}