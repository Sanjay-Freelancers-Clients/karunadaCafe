declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

/** Sends an event to Google Tag Manager. Set up the matching trigger/tag inside GTM. */
export function track(event: string, params: Record<string, unknown> = {}) {
  (window.dataLayer ||= []).push({ event, ...params });
}
