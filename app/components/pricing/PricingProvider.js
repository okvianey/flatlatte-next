"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import * as catalog from "@/assets/products";
import { DEFAULT_PRICES, validatePrices, applyPrices } from "@/assets/pricing-data.mjs";

const PricingContext = createContext(null);
const endpoint = process.env.NEXT_PUBLIC_PRICING_API_URL;

export default function PricingProvider({ children }) {
  const [snapshot, setSnapshot] = useState({ prices: DEFAULT_PRICES, status: "loading" });

  useEffect(() => {
    let disposed = false;
    let currentController;
    const refresh = async () => {
      if (!endpoint) {
        setSnapshot(previous => ({ ...previous, status: "fallback" }));
        return;
      }
      currentController?.abort();
      const controller = new AbortController();
      currentController = controller;
      const timeout = setTimeout(() => controller.abort(), 8000);
      try {
        const response = await fetch(endpoint, { cache: "no-store", signal: controller.signal });
        if (!response.ok) throw new Error("Pricing API unavailable");
        const data = await response.json();
        if (data.ok !== true || data.version !== 1) throw new Error("Invalid pricing API response");
        const prices = validatePrices(data.prices);
        if (!disposed && currentController === controller) setSnapshot({ prices, status: "live" });
      } catch {
        if (!disposed && currentController === controller) {
          setSnapshot(previous => ({ ...previous, status: "fallback" }));
        }
      } finally {
        clearTimeout(timeout);
      }
    };
    const onFocus = () => { if (document.visibilityState === "visible") refresh(); };
    refresh();
    const interval = setInterval(onFocus, 60000);
    window.addEventListener("focus", onFocus);
    return () => {
      disposed = true;
      currentController?.abort();
      clearInterval(interval);
      window.removeEventListener("focus", onFocus);
    };
  }, []);

  const value = useMemo(() => ({
    ...applyPrices(snapshot.prices, catalog),
    ...snapshot
  }), [snapshot]);

  return <PricingContext.Provider value={value}>{children}</PricingContext.Provider>;
}

export function usePricing() {
  const value = useContext(PricingContext);
  if (!value) throw new Error("usePricing requiere PricingProvider");
  return value;
}
