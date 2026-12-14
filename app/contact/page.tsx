import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { formatPhone, hasAddress, site, telHref } from "@/lib/site";
import { defaultWhatsappMessage, whatsappUrl } from "@/lib/whatsapp";
import { Breadcrumbs } from "@/components/sections/shared";
import { EnquiryForm } from "@/components/enquiry/EnquiryForm";
import { WhatsAppIcon } from "@/components/ui/icons";

export const metadata: Metadata = buildMetadata({
  title: "Contact RV Cabs | Call or WhatsApp for Cab Booking in Bangalore",
  description:
    "Contact RV Cabs to book an Innova, Tempo Traveller, Force Urbania, bus or car in Bangalore. Call, message on WhatsApp or send an enquiry.",
  path: "/contact",
});

export default function ContactPage() {
  const a = site.contact.address;
  const card =
    "group flex items-center gap-4 rounded-[var(--radius-card)] bg-white p-5 ring-1 ring-line transition-shadow hover:shadow-[var(--shadow-card)]";
  return (
    <>
      <section className="bg-ink text-white">
        <div className="mx-auto max-w-7xl px-4 pt-8 pb-16 sm:px-6 lg:px-8 lg:pt-10 lg:pb-20">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }]} />
          <h1 className="mt-8 max-w-3xl text-4xl leading-[1.05] font-extrabold sm:text-5xl lg:text-6xl">
            Let&apos;s plan your trip
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-white/80">
            The quickest way to book is WhatsApp or a phone call. Share your dates, pickup point, destination and group
            size, and we&apos;ll confirm availability and the fare.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-8 lg:py-24">
        <div>
          <h2 className="text-2xl font-bold sm:text-3xl">Contact details</h2>
          <ul className="mt-6 grid gap-4">
            <li>
              <a href={telHref()} data-location="contact_page" className={card}>
                <span className="grid size-12 place-items-center rounded-2xl bg-ink text-lime">
                  <Phone className="size-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm text-muted">Call for booking</span>
                  <span className="font-display text-xl font-bold">{formatPhone()}</span>
                </span>
              </a>
            </li>
            <li>
              <a
                href={whatsappUrl(defaultWhatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                data-location="contact_page"
                className={card}
              >
                <span className="grid size-12 place-items-center rounded-2xl bg-whatsapp text-white">
                  <WhatsAppIcon className="size-6" />
                </span>
                <span>
                  <span className="block text-sm text-muted">Book on WhatsApp</span>
                  <span className="font-display text-xl font-bold">Start a chat</span>
                  <span className="sr-only"> (opens WhatsApp)</span>
                </span>
              </a>
            </li>
            {site.contact.email ? (
              <li>
                <a href={`mailto:${site.contact.email}`} className={card}>
                  <span className="grid size-12 place-items-center rounded-2xl bg-ink text-lime">
                    <Mail className="size-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-sm text-muted">Email</span>
                    <span className="font-display text-lg font-bold break-all">{site.contact.email}</span>
                  </span>
                </a>
              </li>
            ) : null}
            {hasAddress() ? (
              <li className={card}>
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-ink text-lime">
                  <MapPin className="size-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm text-muted">Office</span>
                  <address className="font-semibold not-italic">
                    {a.street}, {a.locality ? `${a.locality}, ` : ""}
                    {a.city}, {a.region} {a.postalCode}
                  </address>
                  {site.contact.mapUrl ? (
                    <a
                      href={site.contact.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-block text-sm font-semibold text-leaf-700 hover:underline"
                    >
                      Open in Google Maps
                    </a>
                  ) : null}
                </span>
              </li>
            ) : null}
            {site.contact.hours ? (
              <li className={card}>
                <span className="grid size-12 place-items-center rounded-2xl bg-ink text-lime">
                  <Clock className="size-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm text-muted">Booking hours</span>
                  <span className="font-semibold">{site.contact.hours}</span>
                </span>
              </li>
            ) : null}
          </ul>

          <div className="mt-10 rounded-[var(--radius-card)] bg-lime-soft p-6">
            <h3 className="text-lg font-bold">To get a quote faster, include:</h3>
            <ul className="prose-rv">
              <li>Travel date and pickup time</li>
              <li>Pickup location and destination</li>
              <li>Number of passengers and bags</li>
              <li>Preferred vehicle, AC or Non-AC</li>
              <li>Return date for outstation trips</li>
            </ul>
          </div>
        </div>

        <div id="enquire">
          <EnquiryForm location="/contact" heading="Send an enquiry" />
        </div>
      </section>
    </>
  );
}
