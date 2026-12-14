/**
 * Central business configuration.
 *
 * Every value the client may need to change (phone, WhatsApp, email,
 * address, hours, social links, domain) lives here. Values marked
 * PLACEHOLDER must be replaced with the client's genuine details before
 * launch. Structured data automatically leaves out anything that is still
 * a placeholder so search engines never receive invented information.
 */

const PLACEHOLDER_PHONE = "+910000000000";

function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export const site = {
  name: "RV Cabs",
  legalName: "RV Cabs",
  tagline: "Your Safety is Our Destination.",
  city: "Bangalore",
  region: "Karnataka",
  country: "IN",
  url: resolveSiteUrl(),
  logo: "/brand/rv-cabs-logo.png",

  contact: {
    /** E.164 format, used for tel: links. PLACEHOLDER */
    phone: process.env.NEXT_PUBLIC_PHONE ?? PLACEHOLDER_PHONE,
    /** Digits only with country code, used for wa.me links. PLACEHOLDER */
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "910000000000",
    /** PLACEHOLDER: set to the client's real enquiry email */
    email: process.env.NEXT_PUBLIC_EMAIL ?? "",
    /**
     * Street address. Leave empty until the client confirms it; pages and
     * structured data hide the address block while it is empty.
     */
    address: {
      street: "",
      locality: "",
      city: "Bangalore",
      region: "Karnataka",
      postalCode: "",
      country: "IN",
    },
    /** e.g. "Mon–Sun, 6:00 AM – 11:00 PM". Hidden while empty. */
    hours: "",
    /** Google Maps share link for the office, if any. */
    mapUrl: "",
  },

  social: [] as { label: string; href: string }[],
} as const;

export function isPlaceholderPhone(): boolean {
  return site.contact.phone === PLACEHOLDER_PHONE;
}

/** Human readable phone: +91 98765 43210 */
export function formatPhone(e164: string = site.contact.phone): string {
  const digits = e164.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
  }
  return e164;
}

export function telHref(e164: string = site.contact.phone): string {
  return `tel:${e164.replace(/[^\d+]/g, "")}`;
}

export function absoluteUrl(path = "/"): string {
  return `${site.url}${path === "/" ? "" : path}`;
}

export function hasAddress(): boolean {
  const a = site.contact.address;
  return Boolean(a.street && a.postalCode);
}
