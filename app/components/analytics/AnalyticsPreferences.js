"use client";

import { useEffect, useState } from "react";

import {
  GA_ID,
  isAnalyticsHost,
} from "@/assets/analytics";

export default function AnalyticsPreferences() {

  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(Boolean(GA_ID && isAnalyticsHost()));
  }, []);

  if (!visible) return null;

  function openPreferences() {
    window.dispatchEvent(
      new Event("flatlatte:analytics-preferences")
    );
  }

  return (
    <button
      type="button"
      onClick={openPreferences}
      className="text-xs hover:underline"
    >
      Preferencias de estadísticas
    </button>
  );
}