import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { innovaNav } from "@/content/innova";
import { serviceNav } from "@/content/services";
import { tempoNav } from "@/content/tempo";
import { vehicleNav } from "@/content/vehicles";
import { formatPhone, hasAddress, site, telHref } from "@/lib/site";
import { defaultWhatsappMessage, whatsappUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/icons";

function Col({ title, links }: { title: string; links: readonly { href: string; label: string }[] }) {
  return (
    <div>
      <h2 className="font-display text-sm font-bold tracking-[0.14em] text-lime uppercase">{title}</h2>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-white/75 transition-colors hover:text-white">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  const a = site.contact.address;
  return (
    <footer className="bg-ink pb-24 text-white md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <div className="inline-block rounded-2xl bg-white p-3">
              <Image src={site.logo} alt={`${site.name} logo`} width={655} height={286} sizes="160px" className="h-14 w-auto" />
            </div>
            <p className="mt-5 max-w-sm text-white/75">
              Cab rental in Bangalore with a focus on group and family travel — Innova, Tempo Traveller, Force Urbania and
              buses for local trips, airport transfers and outstation tours.
            </p>
            <ul className="mt-6 space-y-3 text-white/85">
              <li>
                <a href={telHref()} data-location="footer" className="inline-flex items-center gap-3 hover:text-white">
                  <Phone className="size-4 text-lime" aria-hidden="true" />
                  {formatPhone()}
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl(defaultWhatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-location="footer"
                  className="inline-flex items-center gap-3 hover:text-white"
                >
                  <WhatsAppIcon className="size-4 text-lime" />
                  Chat on WhatsApp
                </a>
              </li>
              {site.contact.email ? (
                <li>
                  <a href={`mailto:${site.contact.email}`} className="inline-flex items-center gap-3 hover:text-white">
                    <Mail className="size-4 text-lime" aria-hidden="true" />
                    {site.contact.email}
                  </a>
                </li>
              ) : null}
              {hasAddress() ? (
                <li className="flex items-start gap-3">
                  <MapPin className="mt-1 size-4 shrink-0 text-lime" aria-hidden="true" />
                  <address className="not-italic">
                    {a.street}, {a.locality ? `${a.locality}, ` : ""}
                    {a.city} {a.postalCode}
                  </address>
                </li>
              ) : null}
              {site.contact.hours ? (
                <li className="flex items-center gap-3">
                  <Clock className="size-4 text-lime" aria-hidden="true" />
                  {site.contact.hours}
                </li>
              ) : null}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
            <Col
              title="Services"
              links={serviceNav.map((s) => ({ href: `/services/${s.slug}`, label: s.label }))}
            />
            <Col title="Vehicles" links={vehicleNav} />
            <Col title="Innova" links={innovaNav} />
            <Col title="Tempo Traveller" links={tempoNav} />
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {site.name}. {site.tagline}
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <Link href="/about" className="hover:text-white">About</Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white">Contact</Link>
            </li>
            <li>
              <Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-white">Terms &amp; Conditions</Link>
            </li>
          </ul>
        </div>

        <p className="mt-6 text-center text-xs text-white/50 sm:text-left">
          Designed, Developed &amp; Maintained by{" "}
          <a
            href="http://parvidigital.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-white/80 underline-offset-4 transition-colors hover:text-white hover:underline"
          >
            Parvi Digital
          </a>
        </p>
      </div>
    </footer>
  );
}
