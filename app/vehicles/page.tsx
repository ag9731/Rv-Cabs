import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { fleet } from "@/content/vehicles";
import { buildMetadata } from "@/lib/seo";
import { whatsappUrl } from "@/lib/whatsapp";
import { Breadcrumbs, CtaBand, SectionHeading } from "@/components/sections/shared";
import { EnquiryForm } from "@/components/enquiry/EnquiryForm";
import { VehicleArt } from "@/components/vehicle/VehicleArt";
import { WhatsAppIcon } from "@/components/ui/icons";

export const metadata: Metadata = buildMetadata({
  title: "Our Vehicles | Cars, Innova, Tempo Traveller & Bus Rental Bangalore",
  description:
    "Compare vehicles for hire in Bangalore — Innova, Tempo Traveller, Force Urbania, mini bus, SUV, sedan, hatchback and luxury cars — and find the right fit.",
  path: "/vehicles",
});

const compare = [
  { name: "Hatchback", seats: "Up to 4", luggage: "Light", best: "Quick city errands", href: "/vehicles/hatchback" },
  { name: "Sedan", seats: "Up to 4", luggage: "2–3 suitcases", best: "Airport, business, short trips", href: "/vehicles/sedan" },
  { name: "SUV / 7-seater", seats: "6–7", luggage: "Limited with all rows", best: "Families, hill roads", href: "/vehicles/suv" },
  { name: "Innova Crysta / Hycross", seats: "6–7", luggage: "Limited with all rows", best: "Long-distance family travel", href: "/innova" },
  { name: "Tempo Traveller", seats: "9–14 options", luggage: "Rear area / roof", best: "Group trips, pilgrimages", href: "/tempo-traveller" },
  { name: "Force Urbania", seats: "By variant", luggage: "Rear area", best: "Comfort-focused groups", href: "/vehicles/force-urbania" },
  { name: "Mini Bus / Bus", seats: "Large groups", luggage: "Varies by bus", best: "Weddings, events, tours", href: "/vehicles/mini-bus" },
  { name: "Luxury car", seats: "Up to 4", luggage: "Model dependent", best: "VIPs, weddings, occasions", href: "/vehicles/luxury" },
];

export default function VehiclesPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="route-dots pointer-events-none absolute inset-y-0 right-0 w-1/2 text-white/[0.07] [mask-image:linear-gradient(to_left,black,transparent)]" />
        <div className="relative mx-auto max-w-7xl px-4 pt-8 pb-16 sm:px-6 lg:px-8 lg:pt-10 lg:pb-20">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Vehicles", path: "/vehicles" }]} />
          <h1 className="mt-8 max-w-3xl text-4xl leading-[1.05] font-extrabold sm:text-5xl lg:text-6xl">
            Every vehicle you need, from a city hatchback to a full-size bus
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-white/80">
            All vehicles come with a driver. Group travel is our focus — Innova, Tempo Traveller, Force Urbania and buses —
            with cars available for smaller groups and special occasions.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24" aria-labelledby="fleet-title">
        <SectionHeading id="fleet-title" eyebrow="Fleet" title="Browse by vehicle type" />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {fleet.map((v) => (
            <li
              key={v.slug}
              className={`group relative flex flex-col rounded-[var(--radius-card)] bg-white p-5 ring-1 transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)] ${
                v.priority ? "ring-leaf/40" : "ring-line"
              }`}
            >
              {v.priority ? (
                <span className="absolute top-4 right-4 rounded-full bg-lime px-2.5 py-0.5 text-xs font-bold text-ink">
                  Most booked
                </span>
              ) : null}
              <VehicleArt kind={v.art} tone="light" className="mt-4 h-auto w-full" />
              <span className="mt-4 text-sm font-semibold text-leaf-600">{v.seats}</span>
              <h3 className="mt-1 font-display text-xl font-bold">
                <Link
                  href={v.href}
                  data-track="vehicle_cta_click"
                  data-location="vehicles_grid"
                  data-vehicle={v.track}
                  className="after:absolute after:inset-0 after:content-['']"
                >
                  {v.name}
                </Link>
              </h3>
              <p className="mt-2 flex-1 text-sm text-muted">{v.summary}</p>
              <a
                href={whatsappUrl(v.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                data-location="vehicles_grid"
                data-vehicle={v.track}
                className="relative z-10 mt-4 inline-flex w-fit items-center gap-2 text-sm font-semibold text-whatsapp hover:underline"
              >
                <WhatsAppIcon className="size-4" /> Enquire
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-labelledby="compare-title">
        <SectionHeading
          id="compare-title"
          eyebrow="Compare"
          title="Which vehicle suits your trip?"
          intro="A quick comparison to narrow things down. Seat counts and luggage space vary by vehicle — we confirm specifics when you enquire."
        />
        <div className="mt-8 overflow-x-auto rounded-[var(--radius-card)] ring-1 ring-line">
          <table className="w-full min-w-[44rem] bg-white text-left">
            <thead className="bg-ink text-white">
              <tr>
                {["Vehicle", "Passengers", "Luggage", "Best for"].map((h) => (
                  <th key={h} scope="col" className="px-5 py-4 font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {compare.map((r) => (
                <tr key={r.name} className="hover:bg-sand/60">
                  <th scope="row" className="px-5 py-4">
                    <Link href={r.href} className="inline-flex items-center gap-1.5 font-semibold text-ink hover:text-leaf-700">
                      {r.name} <ArrowRight className="size-3.5" aria-hidden="true" />
                    </Link>
                  </th>
                  <td className="px-5 py-4 text-muted">{r.seats}</td>
                  <td className="px-5 py-4 text-muted">{r.luggage}</td>
                  <td className="px-5 py-4 text-muted">{r.best}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_460px] lg:px-8 lg:py-24">
        <div>
          <SectionHeading
            eyebrow="Not sure?"
            title="Tell us your group size. We'll do the matching."
            intro="Share how many people are travelling, how much luggage you have and where you're headed. We'll recommend a vehicle and confirm availability for your date."
          />
        </div>
        <div id="enquire">
          <EnquiryForm defaultVehicle="Not sure — please suggest" location="/vehicles" />
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8 lg:pb-28">
        <CtaBand location="/vehicles#cta" />
      </div>
    </>
  );
}
