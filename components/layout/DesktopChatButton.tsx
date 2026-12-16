import { Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/icons";
import { formatPhone, telHref } from "@/lib/site";
import { defaultWhatsappMessage, whatsappUrl } from "@/lib/whatsapp";

/**
 * Vertically centered floating WhatsApp & Call round icon buttons on the
 * right edge for desktop viewports (`lg:` and up). Hidden on mobile and
 * tablet so those layouts remain unchanged.
 */
export function DesktopChatButton() {
  const phoneLabel = formatPhone();

  return (
    <aside
      aria-label="Quick contact"
      className="fixed top-1/2 right-5 z-40 hidden -translate-y-1/2 flex-col items-center gap-3.5 lg:flex"
    >
      <a
        href={whatsappUrl(defaultWhatsappMessage)}
        target="_blank"
        rel="noopener noreferrer"
        data-location="floating_dock"
        aria-label="Chat with us on WhatsApp"
        title="Chat on WhatsApp"
        className="group relative inline-flex size-12 items-center justify-center rounded-full bg-whatsapp text-white shadow-[0_10px_24px_-6px_rgb(15_122_64/0.55)] transition-transform duration-200 hover:scale-110 hover:bg-whatsapp-dark active:scale-95"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full bg-whatsapp/40 motion-safe:animate-ping"
        />
        <WhatsAppIcon className="relative size-6 transition-transform duration-200 group-hover:rotate-6" />
        <span className="sr-only">(opens WhatsApp)</span>
      </a>

      <a
        href={telHref()}
        data-location="floating_dock"
        aria-label={`Call ${phoneLabel}`}
        title={`Call ${phoneLabel}`}
        className="group relative inline-flex size-12 items-center justify-center rounded-full bg-blue-600 text-white shadow-[0_10px_24px_-6px_rgb(37_99_235/0.55)] transition-transform duration-200 hover:scale-110 hover:bg-blue-700 active:scale-95"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full bg-blue-600/35 motion-safe:animate-pulse"
        />
        <Phone
          className="relative size-5 transition-transform duration-200 group-hover:-rotate-12"
          aria-hidden="true"
        />
      </a>
    </aside>
  );
}
