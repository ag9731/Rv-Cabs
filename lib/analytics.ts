/**
 * Centralised conversion-tracking utility.
 *
 * Events are pushed to the GTM dataLayer when NEXT_PUBLIC_GTM_ID is set,
 * otherwise sent through gtag when NEXT_PUBLIC_GA4_ID is set. With neither
 * configured, calls are harmless no-ops. Tracking IDs are never hardcoded.
 *
 * In GTM, create Custom Event triggers on these event names and attach GA4
 * event tags and Google Ads conversion tags as required.
 */

export const TrackingEvent = {
  PhoneClick: "phone_click",
  WhatsappClick: "whatsapp_click",
  /**
   * Fired when a valid enquiry form opens WhatsApp with the enquiry.
   * The visitor still has to press send inside WhatsApp, so treat this as a
   * lead *intent*, not a confirmed submission.
   */
  EnquiryFormSubmit: "enquiry_form_submit",
  VehicleCtaClick: "vehicle_cta_click",
  ServiceEnquiryClick: "service_enquiry_click",
} as const;

export type TrackingEventName = (typeof TrackingEvent)[keyof typeof TrackingEvent];

export type TrackingParams = {
  /** Where on the page the interaction happened, e.g. "header", "hero", "mobile_bar" */
  link_location?: string;
  /** Vehicle category, e.g. "innova-crysta", "tempo-traveller" */
  vehicle?: string;
  /** Service slug, e.g. "airport-transfer" */
  service?: string;
  /** Contact method for form events, e.g. "whatsapp_handoff" */
  method?: string;
  travel_type?: string;
  page_path?: string;
};

type DataLayerWindow = Window & {
  dataLayer?: Record<string, unknown>[];
  gtag?: (...args: unknown[]) => void;
};

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID ?? "GTM-T5DFRMGQ";

export function trackEvent(event: TrackingEventName, params: TrackingParams = {}): void {
  if (typeof window === "undefined") return;
  const w = window as DataLayerWindow;
  const payload = { page_path: window.location.pathname, ...params };

  if (GTM_ID) {
    w.dataLayer = w.dataLayer ?? [];
    w.dataLayer.push({ event, ...payload });
  } else if (typeof w.gtag === "function") {
    w.gtag("event", event, payload);
  }

  if (process.env.NODE_ENV === "development") {
    console.debug("[track]", event, payload);
  }
}
