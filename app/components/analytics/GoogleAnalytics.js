"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

import {
  GA_ID,
  CONSENT_KEY,
  isAnalyticsHost,
  trackEvent,
} from "@/assets/analytics";

const CONSENT_DENIED = {
  analytics_storage: "denied",
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
};

const CONSENT_GRANTED = {
  ...CONSENT_DENIED,
  analytics_storage: "granted",
};

const normalizePath = (path = "") =>
  path.replace(/\/+$/, "") || "/";

/* ==================================
   ACTIVAR GOOGLE ANALYTICS
================================== */

function enableAnalytics() {
  if (!GA_ID || !isAnalyticsHost()) return;

  window[`ga-disable-${GA_ID}`] = false;
  window.flatLatteAnalyticsAllowed = true;

  window.dataLayer = window.dataLayer || [];

  window.gtag = window.gtag || function () {
    window.dataLayer.push(arguments);
  };

  if (window.flatLatteAnalyticsInitialized) {
    window.gtag("consent", "update", CONSENT_GRANTED);
    return;
  }

  window.gtag(
    "consent",
    "default",
    CONSENT_DENIED
  );

  window.gtag(
    "consent",
    "update",
    CONSENT_GRANTED
  );

  window.gtag("js", new Date());

  window.gtag("config", GA_ID, {
    send_page_view: true,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });

  if (!document.getElementById("flatlatte-ga4")) {
    const script = document.createElement("script");

    script.id = "flatlatte-ga4";
    script.async = true;
    script.src =
      `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;

    document.head.appendChild(script);
  }

  window.flatLatteAnalyticsInitialized = true;
}

/* ==================================
   DESACTIVAR GOOGLE ANALYTICS
================================== */

function disableAnalytics() {
  if (!GA_ID) return;

  window.flatLatteAnalyticsAllowed = false;
  window[`ga-disable-${GA_ID}`] = true;

  if (typeof window.gtag === "function") {
    window.gtag(
      "consent",
      "update",
      CONSENT_DENIED
    );
  }
}

/* ==================================
   IDENTIFICAR UBICACIÓN DEL ENLACE
================================== */

function getClickLocation(anchor) {
  return (
    anchor.dataset.analyticsLocation ||
    anchor.closest("footer")?.tagName.toLowerCase() ||
    anchor.closest("header")?.tagName.toLowerCase() ||
    anchor.closest("section[id]")?.id ||
    "page"
  );
}

/* ==================================
   IDENTIFICAR WHATSAPP DE FLAT LATTE
================================== */

function isFlatLatteWhatsapp(url) {
  const validHosts = [
    "wa.me",
    "api.whatsapp.com",
    "web.whatsapp.com",
  ];

  if (!validHosts.includes(url.hostname)) {
    return false;
  }

  const phone =
    url.hostname === "wa.me"
      ? url.pathname.replace(/\D/g, "")
      : (url.searchParams.get("phone") || "")
          .replace(/\D/g, "");

  return phone === "529223400366";
}

function readAmount(value) {
  if (value === undefined || value === "") {
    return undefined;
  }

  const amount = Number(value);

  return Number.isFinite(amount) && amount >= 0
    ? amount
    : undefined;
}

/* ==================================
   COMPONENTE PRINCIPAL
================================== */

export default function GoogleAnalytics() {
  const pathname = usePathname();

  const [ready, setReady] = useState(false);

  const [choice, setChoice] = useState(null);

  const [showPreferences, setShowPreferences] =
    useState(false);

  const lastTrackedPath = useRef(null);

  /* Leer preferencias guardadas */

  useEffect(() => {
    if (!GA_ID || !isAnalyticsHost()) return;

    try {
      const saved = localStorage.getItem(CONSENT_KEY);

      if (
        saved === "accepted" ||
        saved === "rejected"
      ) {
        setChoice(saved);
      } else {
        setShowPreferences(true);
      }
    } catch {
      setShowPreferences(true);
    }

    setReady(true);

    const openPreferences = () => {
      setShowPreferences(true);
    };

    window.addEventListener(
      "flatlatte:analytics-preferences",
      openPreferences
    );

    return () => {
      window.removeEventListener(
        "flatlatte:analytics-preferences",
        openPreferences
      );
    };

  }, []);

  /* Aplicar consentimiento */

  useEffect(() => {
    if (!ready) return;

    if (choice === "accepted") {
      enableAnalytics();
    } else {
      disableAnalytics();
      lastTrackedPath.current = null;
    }

  }, [ready, choice]);

  /* Medir entrada al cotizador */

  useEffect(() => {
    if (!ready || choice !== "accepted") return;

    const currentPath = normalizePath(pathname);

    if (
      currentPath === "/precios" &&
      lastTrackedPath.current !== currentPath
    ) {
      trackEvent("quote_view", {
        quote_page: "/precios/",
      });
    }

    lastTrackedPath.current = currentPath;

  }, [ready, choice, pathname]);

  /* Detectar clics de toda la web */

  useEffect(() => {
    if (!ready || choice !== "accepted") return;

    const handleClick = (event) => {
      if (!(event.target instanceof Element)) return;

      const anchor = event.target.closest("a[href]");

      if (!anchor) return;

      let url;

      try {
        url = new URL(
          anchor.href,
          window.location.origin
        );
      } catch {
        return;
      }

      const location = getClickLocation(anchor);

      const currentPath = normalizePath(
        window.location.pathname
      );

      /* Clics hacia el cotizador */

      if (
        url.origin === window.location.origin &&
        normalizePath(url.pathname) === "/precios" &&
        currentPath !== "/precios"
      ) {
        trackEvent("quote_open_click", {
          cta_location: location,
          source_page: currentPath,
        });
      }

      /* Clics hacia WhatsApp */

      if (!isFlatLatteWhatsapp(url)) return;

      const params = {
        cta_location: location,
        source_page: currentPath,
      };

      if (anchor.dataset.productId) {
        params.product_id =
          anchor.dataset.productId;
      }

      if (anchor.dataset.variant) {
        params.cta_variant =
          anchor.dataset.variant;
      }

      trackEvent("whatsapp_click", params);

      /* Cotización enviada hacia WhatsApp */

      if (location === "cotizador") {

        const quoteAmount = readAmount(
          anchor.dataset.quoteAmount
        );

        const renewalAmount = readAmount(
          anchor.dataset.renewalAmount
        );

        trackEvent("quote_whatsapp_click", {
          ...params,

          ...(quoteAmount !== undefined
            ? { quote_amount: quoteAmount }
            : {}),

          ...(renewalAmount !== undefined
            ? { renewal_amount: renewalAmount }
            : {}),

          currency: "MXN",

          bundle_id:
            anchor.dataset.bundleId || "none",
        });
      }
    };

    document.addEventListener(
      "click",
      handleClick,
      true
    );

    return () => {
      document.removeEventListener(
        "click",
        handleClick,
        true
      );
    };

  }, [ready, choice]);

  /* Guardar elección del visitante */

  function savePreference(value) {
    try {
      localStorage.setItem(CONSENT_KEY, value);
    } catch {
      // El sitio funciona aunque localStorage esté bloqueado.
    }

    if (value === "rejected") {
      disableAnalytics();
    }

    setChoice(value);
    setShowPreferences(false);
  }

  if (!GA_ID || !ready || !showPreferences) {
    return null;
  }

  return (
    <aside
      aria-label="Preferencias de estadísticas"
      className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:bottom-6 md:max-w-sm z-[100] bg-white border border-black/10 rounded-lg p-5 shadow-lg"
    >

      <div className="flex items-center gap-2 mb-3">
        <i
          className="bi bi-bar-chart text-xl"
          aria-hidden="true"
        />

        <h2 className="text-lg font-semibold">
          Preferencias de estadísticas
        </h2>
      </div>

      <p className="text-sm leading-relaxed text-neutral-600">
        Utilizamos Google Analytics para entender
        cómo se usa nuestro sitio y mejorar la
        experiencia. Tú decides si quieres
        compartir estas estadísticas.
      </p>

      <div className="grid grid-cols-2 gap-2 mt-4">

        <button
          type="button"
          onClick={() => savePreference("rejected")}
          className="btn btn-primary !px-3"
        >
          Rechazar
        </button>

        <button
          type="button"
          onClick={() => savePreference("accepted")}
          className="btn btn-primary !px-3"
        >
          Aceptar
        </button>

      </div>

    </aside>
  );
}