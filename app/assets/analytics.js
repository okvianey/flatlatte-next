export const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export const CONSENT_KEY =
  "flatlatte_analytics_consent";

export function isAnalyticsHost() {
  if (typeof window === "undefined") return false;

  return [
    "flatlatte.com",
    "www.flatlatte.com",
  ].includes(window.location.hostname);
}

export function trackEvent(eventName, params = {}) {
  if (typeof window === "undefined") return;
  if (!GA_ID) return;
  if (!isAnalyticsHost()) return;
  if (!window.flatLatteAnalyticsAllowed) return;
  if (typeof window.gtag !== "function") return;

  window.gtag("event", eventName, {
    ...params,
    send_to: GA_ID,
  });
}