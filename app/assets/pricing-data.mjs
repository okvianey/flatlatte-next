export const DEFAULT_PRICES = Object.freeze({
  "product:catalogo-whatsapp": 1900,
  "product:web-google-negocio": 4500,
  "extra:copy": 1200,
  "extra:optimizacion-seo": 1200,
  "extra:orders": 1200,
  "extra:domain": 1550,
  "extra:agenda": 2000,
  "bundle:autonomo": 1990,
  "bundle:mas-alcance": 2400,
  "renewal:flatlatte": 400,
  "renewal:custom": 1600,
  "partner:catalogo-whatsapp": 1700,
  "partner:pagina-web": 3700,
  "partner-example:catalogo-whatsapp": 2600,
  "partner-example:pagina-web": 5000,
  "partner-renewal:base": 300
});

// Validate the complete price table atomically. Never mix live and old rates.
export function validatePrices(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) throw new Error("Invalid price table");
  const keys = Object.keys(DEFAULT_PRICES);
  if (Object.keys(input).length !== keys.length) throw new Error("Incomplete price table");
  const out = {};
  for (const key of keys) {
    if (!Object.hasOwn(input, key) || !Number.isSafeInteger(input[key]) || input[key] < 0 || input[key] > 100000000) {
      throw new Error("Invalid price: " + key);
    }
    out[key] = input[key];
  }
  if (out["bundle:autonomo"] > out["extra:copy"] + out["extra:orders"] ||
      out["bundle:mas-alcance"] > out["extra:copy"] + out["extra:optimizacion-seo"] + out["extra:domain"]) {
    throw new Error("Bundle exceeds individual prices");
  }
  return out;
}

export const formatMXN = (amount) => amount.toLocaleString("en-US");

export function applyPrices(prices, { products, extras, bundles, mantenimientoPlans }) {
  const pricedExtras = extras.map(extra => ({ ...extra, price: prices["extra:" + extra.id] }));
  const pricedPlans = mantenimientoPlans.map((plan, i) => ({
    ...plan, price: prices[i === 0 ? "renewal:flatlatte" : "renewal:custom"]
  }));
  return {
    products: products.map(product => {
      const basePrice = prices["product:" + product.id];
      const renewal = pricedPlans[product.type === "whatsapp" ? 0 : 1].price;
      const label = product.type === "whatsapp" ? "enlace flat latte" : "dominio y hospedaje";
      return { ...product, basePrice, price: "Desde $" + formatMXN(basePrice) + " MXN",
        renewalNote: "Renovación del " + label + ": $" + formatMXN(renewal) + " MXN al año, a partir del segundo año. Sin cobros automáticos." };
    }),
    extras: pricedExtras,
    bundles: bundles.map(bundle => ({
      ...bundle,
      bundlePrice: prices["bundle:" + bundle.id],
      originalPrice: bundle.extras.reduce((sum, id) => sum + pricedExtras.find(extra => extra.id === id).price, 0)
    })),
    mantenimientoPlans: pricedPlans
  };
}
