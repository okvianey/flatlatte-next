"use client";

import { usePricing } from "@/components/pricing/PricingProvider";
import ProductCard from "@/components/ui/ProductCard";
import Link from "next/link";

export default function ProductsSection() {
  const { products } = usePricing();
  return (
    <section id="product" className="section">
      <div className="container">
        <header className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="subtitle">
            La solución que tu negocio necesita, sin pagar de más.
          </h2>
        </header>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {products.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
        {/* Acceso al cotizador */}
        <div className="mt-10 md:mt-12 text-center max-w-xl mx-auto">
          <h3 className="text-lg font-semibold mb-3">
            ¿Necesitas algo más personalizado?
          </h3>

          <p className="text-sm text-neutral-600 mb-5">
            Configura tu proyecto y conoce el precio antes de contratar.
          </p>

          <Link href="/precios/#cotizador" className="btn btn-accent">
            Personalizar mi proyecto
          </Link>
        </div>

      </div>
    </section>
  );
}
