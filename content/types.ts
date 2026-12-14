export type VehicleArtKind =
  | "hatchback"
  | "sedan"
  | "suv"
  | "mpv"
  | "luxury"
  | "tempo"
  | "urbania"
  | "bus";

export type Faq = { q: string; a: string };

export type LinkCard = { label: string; href: string; description: string };

export type ContentSection = {
  heading: string;
  body: string[];
  bullets?: string[];
};

export type Crumb = { name: string; path: string };

/** Content for any landing page rendered by <LandingTemplate>. */
export type LandingContent = {
  path: string;
  meta: { title: string; description: string };
  breadcrumbs: Crumb[];
  eyebrow: string;
  h1: string;
  intro: string;
  art: VehicleArtKind;
  /** Pre-filled WhatsApp message for this page's CTAs */
  whatsappMessage: string;
  /** Value pre-selected in the enquiry form's "Vehicle required" field */
  formVehicle: string;
  /** Value pre-selected in the enquiry form's "Travel type" field */
  formTravelType?: string;
  /** Analytics category for CTA clicks on this page */
  track: { kind: "vehicle"; vehicle: string } | { kind: "service"; service: string };
  primaryCta: string;
  facts: { label: string; value: string }[];
  sections: ContentSection[];
  idealFor: { title: string; text: string }[];
  /** Shown as a short notice under the hero, e.g. availability caveats */
  note?: string;
  faqs: Faq[];
  related: LinkCard[];
  /** schema.org Service name, emitted as Service structured data */
  serviceType?: string;
  /**
   * Vehicle models confirmed by the client for this category.
   * Rendered only when non-empty so nothing unconfirmed is shown.
   */
  models?: string[];
  /** Optional real photo; falls back to the illustration while absent. */
  image?: { src: string; alt: string; width: number; height: number };
};
