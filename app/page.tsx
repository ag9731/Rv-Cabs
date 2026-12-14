import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Briefcase, Gem, Heart, MapPinned, Plane, Route, ShieldCheck, Users } from "lucide-react";
import { fleet } from "@/content/vehicles";
import { serviceNav } from "@/content/services";
import type { Faq } from "@/content/types";
import { buildMetadata } from "@/lib/seo";
import { whatsappUrl } from "@/lib/whatsapp";
import { EnquiryForm } from "@/components/enquiry/EnquiryForm";
import { CallButton, TrackedLink, WhatsAppButton } from "@/components/ui/cta";
import { WhatsAppIcon } from "@/components/ui/icons";
import { VehicleArt } from "@/components/vehicle/VehicleArt";
import { CtaBand, FaqList, SectionHeading } from "@/components/sections/shared";

export const metadata: Metadata = buildMetadata({
  title: "Innova, Tempo Traveller & Bus Rental in Bangalore | RV Cabs",
  description:
    "Book Innova Crysta & Hycross, Tempo Traveller, Force Urbania and mini buses with driver in Bangalore for local, airport and outstation trips.",
  path: "/",
});

const serviceIcons = {
  "local-car-rental": MapPinned,
  "outstation-cab-booking": Route,
  "airport-transfer": Plane,
  "luxury-cab-booking": Gem,
  "wedding-car-rental": Heart,
  "corporate-cab-booking": Briefcase,
} as const;

const sizeGuide = [
  { people: "1–4", vehicle: "Sedan or hatchback", href: "/vehicles/sedan" },
  { people: "5–7", vehicle: "Innova Crysta or Hycross", href: "/innova" },
  { people: "8–14", vehicle: "Tempo Traveller", href: "/tempo-traveller" },
  { people: "Groups", vehicle: "Force Urbania (by variant)", href: "/vehicles/force-urbania" },
  { people: "15+", vehicle: "Mini bus or bus", href: "/vehicles/mini-bus" },
];

const destinations = [
  "Mysuru",
  "Coorg",
  "Chikmagalur",
  "Ooty",
  "Wayanad",
  "Sakleshpur",
  "Kodaikanal",
  "Hampi",
  "Gokarna",
  "Pondicherry",
  "Tirupati",
  "Dharmasthala",
];

const homeFaqs: Faq[] = [
  {
    q: "Which vehicle should I book for my group?",
    a: "As a guide: up to four people suit a sedan, five to seven an Innova, eight to fourteen a Tempo Traveller, and larger groups a Force Urbania, mini bus or bus. Share your group size and luggage, and we will recommend the right fit.",
  },
  {
    q: "How do I book a vehicle with RV Cabs?",
    a: "Send us your trip details on WhatsApp, call us, or fill in the enquiry form. We confirm vehicle availability and share the fare before the booking is confirmed.",
  },
  {
    q: "Do all bookings come with a driver?",
    a: "Yes. All our vehicles are provided with a driver, so you can relax while someone who knows the roads takes care of the journey.",
  },
  {
    q: "How is the fare calculated?",
    a: "Fares depend on the vehicle, the trip type (local package, airport transfer or outstation kilometres), the number of days, and route charges such as tolls, parking, interstate permits and driver allowance. We explain every part of the quote before you confirm.",
  },
  {
    q: "Can I book for an outstation trip that starts in Bangalore?",
    a: "Yes. Outstation trips from Bangalore across Karnataka and to neighbouring states are a core part of what we do — from weekend getaways to multi-day tours.",
  },
];

export default function HomePage() {
  const priority = fleet.filter((f) => f.priority);
  const supporting = fleet.filter((f) => !f.priority);

  return (
    <>
      {/* ---------------------------------------------------------------- Hero */}
      <section className="relative overflow-hidden bg-ink text-white">
        <svg
          className="pointer-events-none absolute -top-10 right-[-10%] hidden h-[34rem] w-[52rem] text-lime/30 lg:block"
          viewBox="0 0 800 500"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M20 470 C 180 120, 520 40, 780 160"
            stroke="currentColor"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray="0 26"
          />
        </svg>
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 pt-12 pb-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-8 lg:pt-20 lg:pb-24">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-lime ring-1 ring-white/15">
              <ShieldCheck className="size-4" aria-hidden="true" />
              Chauffeur-driven cabs in Bangalore
            </p>
            <h1 className="mt-5 text-[2.6rem] leading-[1.02] font-extrabold sm:text-6xl lg:text-[4.2rem]">
              Innova, Tempo Traveller &amp; Bus Rental in{" "}
              <span className="relative whitespace-nowrap text-lime">
                Bangalore
                <svg className="absolute -bottom-2 left-0 h-3 w-full" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M2 9 Q 100 1 198 7" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" />
                </svg>
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80 sm:text-xl">
              Family trips, group tours, weddings and airport runs — with the right vehicle for your group and a driver who
              knows the road. Tell us your plan and we&apos;ll confirm availability and the fare before you book.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <TrackedLink href="#enquire" event="service_enquiry_click" variant="light" size="lg" track={{ location: "home_hero" }}>
                Check Vehicle Availability
              </TrackedLink>
              <WhatsAppButton size="lg" track={{ location: "home_hero" }} />
              <CallButton variant="outline-light" size="lg" track={{ location: "home_hero" }}>
                Call for Booking
              </CallButton>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/70">
              {["Local · Airport · Outstation", "AC and Non-AC options", "Fare confirmed before booking"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-lime" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative motion-safe:animate-rise">
            <div className="relative rounded-[2rem] bg-gradient-to-br from-ink-2 via-ink-2 to-ink-3 p-6 ring-1 ring-white/10 sm:p-8">
              <VehicleArt kind="tempo" className="h-auto w-full" />
              <div className="-mt-4 ml-auto w-[68%]">
                <VehicleArt kind="mpv" className="h-auto w-full" />
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <Link
                  href="/innova"
                  className="rounded-xl bg-white/[0.06] px-4 py-3 ring-1 ring-white/10 transition-colors hover:bg-white/10"
                >
                  <span className="block text-white/60">Families of 5–7</span>
                  <span className="font-semibold">Innova Crysta / Hycross</span>
                </Link>
                <Link
                  href="/tempo-traveller"
                  className="rounded-xl bg-white/[0.06] px-4 py-3 ring-1 ring-white/10 transition-colors hover:bg-white/10"
                >
                  <span className="block text-white/60">Groups of 8–14</span>
                  <span className="font-semibold">Tempo Traveller</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------- Priority fleet */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28" aria-labelledby="fleet-title">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="fleet-title"
            eyebrow="Our fleet"
            title="Built for families and groups"
            intro="Our most requested vehicles are the ones that keep people together on the road."
          />
          <Link href="/vehicles" className="inline-flex items-center gap-2 font-semibold text-leaf-700 hover:text-ink">
            Compare all vehicles <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {priority.map((v, i) => (
            <li
              key={v.slug}
              className={`group relative flex flex-col overflow-hidden rounded-[1.75rem] p-6 sm:p-8 transition-shadow duration-300 hover:shadow-[var(--shadow-lift)] ${
                i === 0 ? "bg-ink text-white" : "bg-white ring-1 ring-line"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className={`text-sm font-semibold ${i === 0 ? "text-lime" : "text-leaf-600"}`}>{v.seats}</p>
                  <h3 className="mt-1 text-2xl font-bold sm:text-3xl">
                    <Link
                      href={v.href}
                      data-track="vehicle_cta_click"
                      data-location="home_fleet"
                      data-vehicle={v.track}
                      className="after:absolute after:inset-0 after:content-['']"
                    >
                      {v.name}
                    </Link>
                  </h3>
                </div>
                <span
                  className={`grid size-11 shrink-0 place-items-center rounded-full transition-transform duration-300 group-hover:-rotate-45 ${
                    i === 0 ? "bg-lime text-ink" : "bg-lime-soft text-leaf-700"
                  }`}
                  aria-hidden="true"
                >
                  <ArrowRight className="size-5" />
                </span>
              </div>
              <VehicleArt
                kind={v.art}
                tone={i === 0 ? "dark" : "light"}
                className="my-6 h-auto w-full transition-transform duration-500 group-hover:translate-x-2 motion-reduce:transform-none"
              />
              <p className={`${i === 0 ? "text-white/75" : "text-muted"}`}>{v.summary}</p>
              <a
                href={whatsappUrl(v.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                data-location="home_fleet"
                data-vehicle={v.track}
                className={`relative z-10 mt-5 inline-flex w-fit items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline ${
                  i === 0 ? "text-lime" : "text-whatsapp"
                }`}
              >
                <WhatsAppIcon className="size-4" /> Enquire on WhatsApp
              </a>
            </li>
          ))}
        </ul>

        <h3 className="mt-16 text-lg font-bold">Also available for smaller groups and special occasions</h3>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {supporting.map((v) => (
            <li key={v.slug}>
              <Link
                href={v.href}
                data-track="vehicle_cta_click"
                data-location="home_fleet_secondary"
                data-vehicle={v.track}
                className="group flex h-full flex-col rounded-[var(--radius-card)] bg-white p-5 ring-1 ring-line transition-[box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:shadow-[var(--shadow-card)]"
              >
                <VehicleArt kind={v.art} tone="light" className="h-auto w-full" />
                <span className="mt-3 font-display text-lg font-bold">{v.name}</span>
                <span className="text-sm text-muted">{v.seats}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* ------------------------------------------------------------ Services */}
      <section className="bg-sand-2/60 py-20 lg:py-28" aria-labelledby="services-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            id="services-title"
            eyebrow="Services"
            title="One call for every kind of trip"
            intro="From a two-hour city errand to a week-long tour, tell us what you have planned."
          />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {serviceNav.map((s) => {
              const Icon = serviceIcons[s.slug];
              return (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    data-track="service_enquiry_click"
                    data-location="home_services"
                    data-service={s.slug}
                    className="group flex h-full gap-4 rounded-[var(--radius-card)] bg-white p-6 ring-1 ring-line transition-[box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)]"
                  >
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-ink text-lime transition-colors group-hover:bg-leaf-600 group-hover:text-white">
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block font-display text-xl font-bold">{s.label}</span>
                      <span className="mt-1 block text-muted">{s.short}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ------------------------------------------- Size guide + enquiry form */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="grid gap-14 lg:grid-cols-[1fr_460px] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Quick guide"
              title="How many people are travelling?"
              intro="Start here. On long trips, leave a seat or two spare for luggage and comfort."
            />
            <ol className="mt-10 space-y-3">
              {sizeGuide.map((g) => (
                <li key={g.people}>
                  <Link
                    href={g.href}
                    className="group flex items-center gap-5 rounded-2xl bg-white p-4 ring-1 ring-line transition-colors hover:ring-leaf/50"
                  >
                    <span className="flex w-24 shrink-0 items-center gap-2 font-display text-xl font-bold text-leaf-700">
                      <Users className="size-5" aria-hidden="true" />
                      {g.people}
                    </span>
                    <span className="flex-1 font-semibold">{g.vehicle}</span>
                    <ArrowRight className="size-5 text-muted transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ol>

            <div className="mt-16">
              <h2 className="text-3xl font-bold sm:text-4xl">Booking takes three steps</h2>
              <ol className="mt-8 grid gap-6 sm:grid-cols-3">
                {[
                  ["Share your plan", "Dates, pickup point, destination, group size and luggage."],
                  ["Get vehicle & fare", "We confirm what is available and share a clear quote."],
                  ["Confirm and travel", "Driver details are shared ahead of your trip."],
                ].map(([title, text], i) => (
                  <li key={title} className="relative">
                    <span className="font-display text-5xl font-extrabold text-lime [-webkit-text-stroke:1.5px_var(--color-leaf-600)]">
                      0{i + 1}
                    </span>
                    <h3 className="mt-2 text-xl font-bold">{title}</h3>
                    <p className="mt-1 text-muted">{text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div id="enquire" className="lg:sticky lg:top-28 lg:self-start">
            <EnquiryForm location="home" />
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------- Destinations */}
      <section className="bg-ink py-20 text-white lg:py-24" aria-labelledby="dest-title">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:px-8">
          <div>
            <p className="text-sm font-semibold tracking-[0.14em] text-lime uppercase">Outstation</p>
            <h2 id="dest-title" className="mt-2 text-3xl font-bold sm:text-4xl">
              Popular weekend destinations from Bangalore
            </h2>
            <p className="mt-4 text-lg text-white/75">
              Hill stations, coffee country, temple towns and the coast — most are a comfortable day&apos;s drive in an
              Innova or Tempo Traveller.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <TrackedLink
                href="/services/outstation-cab-booking"
                event="service_enquiry_click"
                variant="light"
                track={{ location: "home_destinations", service: "outstation-cab-booking" }}
              >
                Plan an Outstation Trip
              </TrackedLink>
              <WhatsAppButton
                message="Hi RV Cabs, I want to plan an outstation trip from Bangalore."
                track={{ location: "home_destinations", service: "outstation-cab-booking" }}
              >
                Get a Quote
              </WhatsAppButton>
            </div>
          </div>
          <ul className="flex flex-wrap gap-2.5">
            {destinations.map((d) => (
              <li
                key={d}
                className="rounded-full bg-white/[0.07] px-5 py-2.5 font-medium ring-1 ring-white/15"
              >
                {d}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------------------------------------------------------------- FAQ */}
      <div className="mx-auto max-w-7xl space-y-20 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <section aria-labelledby="faq-title" className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading id="faq-title" eyebrow="Questions" title="Before you book" />
          <FaqList faqs={homeFaqs} />
        </section>
        <CtaBand location="home_cta" />
      </div>
    </>
  );
}
