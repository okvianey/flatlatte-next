"use client";

import { useState, useMemo, useEffect } from "react";
import {
  products,
  extras,
  bundles,
  mantenimientoPlans,
} from "@/assets/products";

const formatPrice = (value) => value.toLocaleString("en-US");

const extraNames = {
  "optimizacion-seo": "Configuración de tu perfil de Google",
  agenda: "Sistema de reservas en línea",
};

const extraName = (extra) =>
  extraNames[extra.id] || extra.title;

const getBundle = (base) =>
  bundles.find((b) => b.appliesTo === base.type);


// ========================================
// CAMBIAR PRODUCTO
// ========================================

function selectProduct(current, product) {

  if (current.base.id === product.id) {
    return current;
  }

  return {
    base: product,
    selectedExtras: [],
    bundleActive: false,
  };
}


// ========================================
// AGREGAR O QUITAR PACK
// ========================================

function togglePack(current) {

  const bundle = getBundle(current.base);

  if (!bundle) return current;

  // Quitar únicamente los extras del pack
  if (current.bundleActive) {

    return {
      ...current,
      bundleActive: false,
      selectedExtras: current.selectedExtras.filter(
        (extra) => !bundle.extras.includes(extra.id)
      ),
    };

  }

  // Obtener los extras incluidos en el pack
  const bundleExtras = extras.filter(
    (extra) =>
      bundle.extras.includes(extra.id) &&
      extra.availableFor.includes(current.base.type)
  );

  if (bundleExtras.length !== bundle.extras.length) {
    return current;
  }

  // Conservar los extras seleccionados sin duplicarlos
  const selected = new Map(
    current.selectedExtras.map((extra) => [
      extra.id,
      extra,
    ])
  );

  bundleExtras.forEach((extra) =>
    selected.set(extra.id, extra)
  );

  return {
    ...current,
    bundleActive: true,
    selectedExtras: [...selected.values()],
  };
}


// ========================================
// AGREGAR O QUITAR EXTRA
// ========================================

function changeExtra(current, extra) {

  if (!extra.availableFor.includes(current.base.type)) {
    return current;
  }

  const bundle = getBundle(current.base);

  const exists = current.selectedExtras.some(
    (e) => e.id === extra.id
  );

  return {
    ...current,

    selectedExtras: exists
      ? current.selectedExtras.filter(
          (e) => e.id !== extra.id
        )
      : [...current.selectedExtras, extra],

    bundleActive:
      current.bundleActive &&
      exists &&
      bundle?.extras.includes(extra.id)
        ? false
        : current.bundleActive,
  };
}


// ========================================
// CALCULAR COTIZACIÓN
// ========================================

function calculateQuote(selection) {

  const {
    base,
    selectedExtras,
    bundleActive,
  } = selection;

  const bundle = getBundle(base);

  const activeBundle =
    bundleActive &&
    bundle &&
    bundle.extras.every((id) =>
      selectedExtras.some((extra) => extra.id === id)
    )
      ? bundle
      : null;


  // Extras que no están incluidos en el pack
  const additionalExtras = activeBundle
    ? selectedExtras.filter(
        (extra) => !activeBundle.extras.includes(extra.id)
      )
    : selectedExtras;


  // Total de desarrollo
  const total =
    base.basePrice +
    (activeBundle ? activeBundle.bundlePrice : 0) +
    additionalExtras.reduce(
      (sum, extra) => sum + extra.price,
      0
    );


  // Descuento del pack
  const discountAmount = activeBundle
    ? activeBundle.originalPrice - activeBundle.bundlePrice
    : 0;


  // Determinar si incluye dominio personalizado
  const hasCustomDomain =
    base.type === "web" ||
    selectedExtras.some(
      (extra) => extra.id === "domain"
    );


  // Obtener el plan de renovación desde products.js
  const renewalPlan = hasCustomDomain
    ? mantenimientoPlans[1]
    : mantenimientoPlans[0];


  return {
    total,
    discountAmount,
    originalTotal: total + discountAmount,
    renewalPlan,
    hasCustomDomain,
  };
}


// ========================================
// COMPONENTE PRINCIPAL
// ========================================

export default function Cotizador() {

  const [selection, setSelection] = useState({
    base: products[0],
    selectedExtras: [],
    bundleActive: false,
  });

  const {
    base,
    selectedExtras,
    bundleActive,
  } = selection;

  const bundle = getBundle(base);


  // Eventos
  const handleBaseChange = (product) =>
    setSelection((current) =>
      selectProduct(current, product)
    );

  const handleTogglePack = () =>
    setSelection((current) =>
      togglePack(current)
    );

  const handleToggleExtra = (extra) =>
    setSelection((current) =>
      changeExtra(current, extra)
    );


  // Extras disponibles para cada producto
  const availableExtras = useMemo(
    () =>
      extras.filter((extra) =>
        extra.availableFor.includes(base.type)
      ),
    [base]
  );


  // Calcular precios
  const {
    total,
    discountAmount,
    originalTotal,
    renewalPlan,
    hasCustomDomain,
  } = useMemo(
    () => calculateQuote(selection),
    [selection]
  );


  // ========================================
  // EXPERIMENTO A/B DEL CTA
  // ========================================

  const [variant, setVariant] = useState("A");

  useEffect(() => {

    try {

      const saved = localStorage.getItem("cta_variant");

      if (saved === "A" || saved === "B") {

        setVariant(saved);

      } else {

        const v = Math.random() < 0.5 ? "A" : "B";

        localStorage.setItem("cta_variant", v);

        setVariant(v);
      }

    } catch {

      // El cotizador sigue funcionando si
      // localStorage está bloqueado.

    }

  }, []);


  // ========================================
  // MENSAJE DE WHATSAPP
  // ========================================

  const whatsappMessage = encodeURIComponent(

    `Hola 👋\n\n` +

    `Quiero cotizar un proyecto con estas características:\n\n` +

    `🧩 *Producto base:* ${base.name}\n` +

    `💼 *Incluye la base profesional completa*\n\n` +

    (
      bundleActive && bundle
        ? `🎁 *Pack aplicado:* ${bundle.title}\n`
        : ""
    ) +

    (
      selectedExtras.length
        ? `✨ *Extras seleccionados:*\n${selectedExtras
            .map((extra) => `- ${extraName(extra)}`)
            .join("\n")}\n\n`
        : "\n"
    ) +

    (
      discountAmount > 0
        ? `🏷️ *Descuento aplicado:* $${formatPrice(discountAmount)} MXN\n`
        : ""
    ) +

    `💰 *Pago único de desarrollo:* $${formatPrice(total)} MXN\n` +

    `🌐 *Renovación anual a partir del segundo año:* $${formatPrice(renewalPlan.price)} MXN (${renewalPlan.title}).\n` +

    `Primer año incluido. Sin cobros automáticos.\n\n` +

    `¿Me confirmas disponibilidad y los siguientes pasos?`

  );


  // ========================================
  // INTERFAZ
  // ========================================

  return (

    <section
      id="cotizador"
      className="bg-color-bg-light py-24"
    >

      <div className="max-w-xl mx-auto px-4 space-y-8">

        <h1 className="title text-center">
          Cotiza tu sitio en minutos
        </h1>

        <p className="text-center mb-6">
          Precio claro, sin letras chiquitas
        </p>


        {/* =====================================
            PRODUCTO BASE
        ===================================== */}

        <div className="bg-white rounded-2xl p-6 shadow-md mb-6">

          <ul className="space-y-2 mb-4">

            <li className="flex items-center gap-2 subtitle-cotizador">

              <span>1.</span>

              <h2>
                Elige tu producto
              </h2>

            </li>

          </ul>


          <div className="space-y-3">

            {products.map((product) => (

              <button

                key={product.id}
                type="button"

                aria-pressed={base.id === product.id}

                onClick={() =>
                  handleBaseChange(product)
                }

                className={`
                  w-full text-left p-5 rounded-2xl
                  border transition relative

                  ${
                    base.id === product.id
                      ? "border-black bg-gray-50 ring-2 ring-black"
                      : "border-gray-200 bg-white"
                  }
                `}
              >

                {product.highlight && (

                  <span className="inline-block mb-4 text-[10px] uppercase tracking-widest bg-black text-white px-2 py-2 rounded">

                    Ideal para empezar

                  </span>

                )}


                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">

                  <div>

                    <div className="flex items-center gap-2 mb-4">

                      <span className="text-lg leading-none">
                        {product.emoji}
                      </span>

                      <p className="font-semibold text-base leading-snug">
                        {product.name}
                      </p>

                    </div>


                    <p className="text-xs text-gray-500 mt-1">

                      {product.tagline}

                    </p>


                    <ul className="flex flex-wrap gap-2 mt-2 mb-2 text-[11px] text-gray-500">

                      {product.reassurance.map((r, i) => (

                        <li
                          key={i}
                          className="bg-neutral-100 px-2 py-0.5 rounded"
                        >

                          ✔ {r}

                        </li>

                      ))}

                    </ul>

                  </div>


                  <span className="font-bold shrink-0 whitespace-nowrap">

                    ${formatPrice(product.basePrice)} MXN

                  </span>

                </div>

              </button>

            ))}

          </div>

        </div>


        {/* =====================================
            QUÉ INCLUYE
        ===================================== */}

        <div className="bg-white border border-gray-200 shadow-md rounded-2xl p-6 mb-6">

          <p className="text-sm text-neutral-600 mb-5">

            Incluye todo lo necesario para que tu
            proyecto funcione desde el día uno:

          </p>


          <ul className="space-y-3 text-sm text-gray-700">

            {base.features.map((feature, i) => (

              <li
                key={i}
                className="flex gap-3 items-start"
              >

                <span className="mt-0.5 text-green-600 font-bold">

                  ✓

                </span>

                <span>{feature}</span>

              </li>

            ))}

          </ul>

        </div>


        {/* =====================================
            PACK RECOMENDADO
        ===================================== */}

        {bundle && (

          <div className="bg-white rounded-2xl p-5 shadow-sm mb-6">

            <ul className="space-y-2 mb-4">

              <li className="flex items-center gap-2 subtitle-cotizador">

                <span>2.</span>

                <h2>
                  Potencia tu proyecto
                </h2>

              </li>

            </ul>


            <div
              className={`
                border rounded-2xl p-4

                ${
                  bundleActive
                    ? "bg-gray-50 border-black ring-2 ring-black"
                    : "border-gray-200 bg-white"
                }
              `}
            >

              <p className="text-xs uppercase tracking-widest text-neutral-500 mb-2">

                Pack recomendado

              </p>


              <h3 className="font-semibold mb-2">

                {bundle.title}

              </h3>


              <ul className="text-sm text-gray-700 space-y-3 mb-4">

                {bundle.extras.map((id) => {

                  const extra = extras.find(
                    (e) => e.id === id
                  );

                  return (

                    <li
                      key={id}
                      className="flex gap-2 items-start"
                    >

                      <span className="text-green-600">
                        ✓
                      </span>

                      <span>
                        {extra ? extraName(extra) : null}
                      </span>

                    </li>

                  );

                })}

              </ul>


              {/* Precio y botón del pack */}

              <div className="flex justify-between items-center gap-2">

                <div>

                  <p className="font-bold">

                    ${formatPrice(bundle.bundlePrice)}

                    <span className="text-sm">
                      {" "}MXN
                    </span>

                  </p>


                  <p className="text-xs text-gray-500 line-through">

                    ${formatPrice(bundle.originalPrice)} MXN

                  </p>

                </div>


                <button

                  type="button"

                  aria-pressed={bundleActive}

                  onClick={handleTogglePack}

                  className="btn btn-primary"
                >

                  {bundleActive
                    ? "Quitar pack"
                    : "Agregar pack"}

                </button>

              </div>


              <p className="text-xs text-green-600 mt-2">

                Ahorras $
                {formatPrice(
                  bundle.originalPrice - bundle.bundlePrice
                )}{" "}MXN

              </p>


              {bundleActive && (

                <p className="mt-2 text-xs text-neutral-500">

                  Si quitas un extra incluido en el pack,
                  se pierde el descuento y los demás
                  extras se cotizan por separado.

                </p>

              )}

            </div>

          </div>

        )}


        {/* =====================================
            EXTRAS DISPONIBLES
        ===================================== */}

        {availableExtras.length > 0 && (

          <div className="bg-white rounded-2xl p-5 shadow-sm mb-28">

            <ul className="space-y-2 mb-4">

              <li className="flex items-center gap-2 subtitle-cotizador">

                <span>{bundle ? "3." : "2."}</span>

                <h2>
                  Personaliza tu proyecto
                </h2>

              </li>

            </ul>


            <div className="space-y-3">

              {availableExtras.map((extra) => {

                const isSelected = selectedExtras.some(
                  (e) => e.id === extra.id
                );

                const isIncludedInPack =
                  bundleActive &&
                  bundle?.extras.includes(extra.id);


                return (

                  <label

                    key={extra.id}

                    className={`
                      flex justify-between items-center
                      p-4 rounded-xl border cursor-pointer
                      focus-within:ring-2
                      focus-within:ring-black

                      ${
                        isSelected
                          ? "border-black bg-gray-50"
                          : "border-gray-200"
                      }
                    `}
                  >

                    <div>

                      <p>
                        {extraName(extra)}
                      </p>

                      <p className="text-sm text-gray-600 me-1">

                        {extra.description}

                      </p>

                    </div>


                    <div className="flex flex-col md:flex-row items-center gap-3">

                      <span className="font-semibold">

                        ${formatPrice(extra.price)}

                        <span className="text-xs">
                          {" "}MXN
                        </span>

                      </span>


                      <input

                        type="checkbox"

                        className="sr-only"

                        checked={isSelected}

                        onChange={() =>
                          handleToggleExtra(extra)
                        }

                      />


                      {isSelected && (

                        <span className="text-xs text-neutral-500">

                          {isIncludedInPack
                            ? "Incluido en pack"
                            : "Agregado"}

                        </span>

                      )}

                    </div>

                  </label>

                );

              })}

            </div>

          </div>

        )}


        {/* =====================================
            RESUMEN STICKY
        ===================================== */}

        <div className="
          sticky bottom-0
          bg-white border-t z-40
          shadow-[0_-4px_18px_rgba(0,0,0,0.05)]
        ">

          <div className="max-w-xl mx-auto px-4 py-4 space-y-2">


            {/* Precio de desarrollo */}

            <div className="flex flex-col min-[420px]:flex-row justify-between items-start gap-2">

              <div
                className="min-w-0 flex-1"
                aria-live="polite"
              >

                <p className="text-xs text-neutral-500">

                  Pago único de desarrollo

                </p>


                {/* Precio sin descuento */}

                {bundleActive && bundle && (

                  <p className="text-xs text-gray-400 line-through leading-tight">

                    ${formatPrice(originalTotal)} MXN

                  </p>

                )}


                {/* Precio final */}

                <p className="text-2xl font-bold leading-tight">

                  ${formatPrice(total)}

                  <span className="text-xs">
                    {" "}MXN
                  </span>

                </p>


                {/* Descuento aplicado */}

                {bundleActive && discountAmount > 0 && (

                  <p className="text-xs text-green-700 mt-0.5">

                    Descuento aplicado −$
                    {formatPrice(discountAmount)} MXN

                  </p>

                )}

              </div>


              {/* Botón de WhatsApp */}

              <a

                href={`https://wa.me/529223400366?text=${whatsappMessage}`}

                target="_blank"

                rel="noopener noreferrer"

                className="
                  btn btn-accent
                  px-6 py-3
                  text-center h-fit shrink-0
                  w-full min-[420px]:w-auto
                "

                data-variant={variant}

              >

                {variant === "A"
                  ? "Solicitar cotización →"
                  : "Recibir cotización →"}

              </a>

            </div>


            {/* =====================================
                RENOVACIÓN ANUAL
            ===================================== */}

            <div className="border-t border-gray-200 pt-3 flex items-start justify-between gap-3">

              <div className="min-w-0">

                <p className="text-xs font-medium">

                  Renovación anual

                </p>


                <p className="text-[11px] text-neutral-500">

                  {hasCustomDomain
                    ? "Dominio y hospedaje"
                    : "Enlace Flat latte"}

                </p>

              </div>


              <div className="text-right shrink-0">

                <p className="text-sm font-semibold whitespace-nowrap">

                  ${formatPrice(renewalPlan.price)} MXN/año

                </p>


                <p className="text-[11px] text-neutral-500">

                  A partir del segundo año

                </p>

              </div>

            </div>


            {/* Microcopy de confianza */}

            <p className="text-[11px] text-neutral-500 text-center">

              Primer año incluido · Sin cobros automáticos

            </p>

            <p className="text-[11px] text-neutral-500 text-center">

              Solicitar una cotización no implica contratar.

            </p>

          </div>

        </div>

      </div>

    </section>

  );
}