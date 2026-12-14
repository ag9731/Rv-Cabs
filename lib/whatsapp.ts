import { site } from "./site";

/** Standard wa.me link with an optional pre-filled message. Works on mobile and desktop. */
export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${site.contact.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const defaultWhatsappMessage =
  "Hi RV Cabs, I would like to enquire about a vehicle booking in Bangalore.";
