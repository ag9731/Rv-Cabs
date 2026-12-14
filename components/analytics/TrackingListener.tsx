"use client";

import { useEffect } from "react";
import { trackEvent, TrackingEvent, type TrackingEventName } from "@/lib/analytics";

/**
 * One delegated click listener for the whole site, so call/WhatsApp/CTA
 * links can stay in Server Components. Reads data-* attributes set by the
 * CTA helpers in components/ui/cta.tsx.
 */
export function TrackingListener() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const target = e.target as Element | null;
      const a = target?.closest?.("a");
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      const params = {
        link_location: a.dataset.location,
        vehicle: a.dataset.vehicle,
        service: a.dataset.service,
      };

      if (href.startsWith("tel:")) {
        trackEvent(TrackingEvent.PhoneClick, params);
      } else if (href.startsWith("https://wa.me/")) {
        trackEvent(TrackingEvent.WhatsappClick, params);
      } else if (a.dataset.track) {
        trackEvent(a.dataset.track as TrackingEventName, params);
      }
    }
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
