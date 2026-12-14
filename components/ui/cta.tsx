import Link from "next/link";
import { Phone } from "lucide-react";
import type { ReactNode } from "react";
import { formatPhone, site, telHref } from "@/lib/site";
import { defaultWhatsappMessage, whatsappUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./icons";

type Variant = "primary" | "whatsapp" | "outline" | "outline-light" | "light";
type Size = "md" | "lg" | "sm";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-[background-color,color,box-shadow,transform] duration-200 active:scale-[0.98] whitespace-nowrap";

const variants: Record<Variant, string> = {
  primary: "bg-leaf-600 text-white hover:bg-leaf-700 shadow-[0_8px_20px_-10px_rgb(47_112_64/0.8)]",
  whatsapp: "bg-whatsapp text-white hover:bg-whatsapp-dark shadow-[0_8px_20px_-10px_rgb(18_140_74/0.8)]",
  outline: "border border-ink/20 text-ink hover:border-ink hover:bg-white",
  "outline-light": "border border-white/30 text-white hover:bg-white/10 hover:border-white/60",
  light: "bg-lime text-ink hover:bg-white",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-4 text-sm",
  md: "h-12 px-5 text-[0.95rem]",
  lg: "h-14 px-7 text-base",
};

export function buttonClass(variant: Variant = "primary", size: Size = "md", extra = "") {
  return `${base} ${variants[variant]} ${sizes[size]} ${extra}`;
}

/** Analytics attributes read by <TrackingListener>. */
export type TrackAttrs = {
  location: string;
  vehicle?: string;
  service?: string;
};

function dataAttrs(t?: TrackAttrs) {
  if (!t) return {};
  return {
    "data-location": t.location,
    ...(t.vehicle ? { "data-vehicle": t.vehicle } : {}),
    ...(t.service ? { "data-service": t.service } : {}),
  };
}

export function WhatsAppButton({
  message = defaultWhatsappMessage,
  children = "Book on WhatsApp",
  variant = "whatsapp",
  size = "md",
  className = "",
  track,
}: {
  message?: string;
  children?: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  track: TrackAttrs;
}) {
  return (
    <a
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={buttonClass(variant, size, className)}
      {...dataAttrs(track)}
    >
      <WhatsAppIcon className="size-5 shrink-0" />
      {children}
      <span className="sr-only">(opens WhatsApp)</span>
    </a>
  );
}

export function CallButton({
  children,
  variant = "outline",
  size = "md",
  className = "",
  track,
}: {
  children?: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  track: TrackAttrs;
}) {
  return (
    <a href={telHref()} className={buttonClass(variant, size, className)} {...dataAttrs(track)}>
      <Phone className="size-[1.1rem] shrink-0" aria-hidden="true" />
      {children ?? <>Call {formatPhone(site.contact.phone)}</>}
    </a>
  );
}

/**
 * Internal booking CTA, e.g. "Book Now" scrolling to the enquiry form or a
 * vehicle page. Fires vehicle_cta_click / service_enquiry_click.
 */
export function TrackedLink({
  href,
  children,
  event,
  variant = "primary",
  size = "md",
  className,
  track,
}: {
  href: string;
  children: ReactNode;
  event: "vehicle_cta_click" | "service_enquiry_click";
  variant?: Variant;
  size?: Size;
  /** Overrides button styling entirely when provided */
  className?: string;
  track: TrackAttrs;
}) {
  const cls = className ?? buttonClass(variant, size);
  const attrs = { "data-track": event, ...dataAttrs(track) };
  if (href.startsWith("#")) {
    return (
      <a href={href} className={cls} {...attrs}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...attrs}>
      {children}
    </Link>
  );
}
