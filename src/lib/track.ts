// Conversion tracking. Works with Google Analytics / Google Ads (gtag), Meta Pixel (fbq)
// and Google Tag Manager (dataLayer). Nothing happens if those scripts are not installed.

type AnyFn = (...args: unknown[]) => void;
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: AnyFn;
    fbq?: AnyFn;
  }
}

function safe(fn: () => void) {
  try {
    fn();
  } catch {
    /* tracking must never break the page */
  }
}

/** Call when a form is sent successfully. */
export function trackFormConversion(formName: string) {
  safe(() => {
    window.dataLayer?.push({ event: "generate_lead", form_name: formName });
    window.gtag?.("event", "generate_lead", { form_name: formName });
    // Google Ads conversion: replace with your real ID/label, e.g. "AW-123456789/AbCdEf"
    // window.gtag?.("event", "conversion", { send_to: "AW-XXXXXXXXX/XXXXXXXXXXXX" });
    window.fbq?.("track", "Lead", { content_name: formName });
  });
}

/** Call when someone taps a phone link. */
export function trackCallClick() {
  safe(() => {
    window.dataLayer?.push({ event: "click_to_call" });
    window.gtag?.("event", "click_to_call", { event_category: "contact" });
    window.fbq?.("track", "Contact");
  });
}
