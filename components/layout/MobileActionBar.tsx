import Link from "next/link";
import { Phone, CalendarCheck } from "lucide-react";
import { telHref } from "@/lib/site";
import { defaultWhatsappMessage, whatsappUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/icons";

/**
 * Persistent booking bar on small screens. Call and WhatsApp are always one
 * tap away; "Enquire" goes to the contact page form.
 */
export function MobileActionBar() {
  const item = "flex flex-1 flex-col items-center justify-center gap-1 py-2.5 text-xs font-semibold";
  return (
    <nav
      aria-label="Quick booking"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <div className="flex">
        <a href={telHref()} data-location="mobile_bar" className={`${item} text-ink`}>
          <Phone className="size-5" aria-hidden="true" />
          Call
        </a>
        <a
          href={whatsappUrl(defaultWhatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          data-location="mobile_bar"
          className={`${item} bg-whatsapp text-white`}
        >
          <WhatsAppIcon className="size-5" />
          WhatsApp
        </a>
        <Link href="/contact#enquire" data-track="service_enquiry_click" data-location="mobile_bar" className={`${item} text-ink`}>
          <CalendarCheck className="size-5" aria-hidden="true" />
          Enquire
        </Link>
      </div>
    </nav>
  );
}
