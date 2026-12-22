const getBundle = (base, bundles) =>
  bundles.find((b) => b.appliesTo === base.type);


// ========================================
// CAMBIAR PRODUCTO
// ========================================

export function selectProduct(current, product) {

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

export function togglePack(current, { bundles, extras }) {

  const bundle = getBundle(current.base, bundles);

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
    selectedExtras: [ ...selected.values() ],
  };
}


// ========================================
// AGREGAR O QUITAR EXTRA
// ========================================

export function changeExtra(current, extra, { bundles }) {

  if (!extra.availableFor.includes(current.base.type)) {
    return current;
  }

  const bundle = getBundle(current.base, bundles);

  const exists = current.selectedExtras.some(
    (e) => e.id === extra.id
  );

  return {
    ...current,

    selectedExtras: exists
      ? current.selectedExtras.filter(
        (e) => e.id !== extra.id
      )
      : [ ...current.selectedExtras, extra ],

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

export function calculateQuote(selection, { bundles, mantenimientoPlans }) {

  const {
    base,
    selectedExtras,
    bundleActive,
  } = selection;

  const bundle = getBundle(base, bundles);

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
    ? mantenimientoPlans[ 1 ]
    : mantenimientoPlans[ 0 ];


  return {
    total,
    discountAmount,
    originalTotal: total + discountAmount,
    renewalPlan,
    hasCustomDomain,
  };
}



export function refreshSelection(selection, { products, extras }) {
  const base = products.find(product => product.id === selection.base.id) || products[0];
  return { ...selection, base, selectedExtras: selection.selectedExtras.flatMap(previous => {
    const extra = extras.find(item => item.id === previous.id);
    return extra && extra.availableFor.includes(base.type) ? [extra] : [];
  }) };
}
