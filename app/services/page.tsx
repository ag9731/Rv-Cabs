import type { Metadata } from "next";
import { servicePages } from "@/content/services";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs, CtaBand } from "@/components/sections/shared";
import { OptionGrid } from "@/components/sections/OptionGrid";

export const metadata: Metadata = buildMetadata({
  title: "Cab Services in Bangalore | Local, Outstation, Airport & Events",
  description:
    "Cab services from RV Cabs in Bangalore: local car rental, outstation trips, airport transfers, luxury cars, wedding transport and corporate travel.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <section className="bg-ink text-white">
        <div className="mx-auto max-w-7xl px-4 pt-8 pb-16 sm:px-6 lg:px-8 lg:pt-10 lg:pb-20">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Services", path: "/services" }]} />
          <h1 className="mt-8 max-w-3xl text-4xl leading-[1.05] font-extrabold sm:text-5xl lg:text-6xl">
            Cab services for every kind of trip
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-white/80">
            Whether it is a few hours in the city, a flight to catch, a wedding to plan or a tour across South India, pick
            the service that matches your plan.
          </p>
        </div>
      </section>
      <OptionGrid
        title="Our services"
        event="service_enquiry_click"
        options={Object.entries(servicePages).map(([slug, p]) => ({
          href: p.path,
          title: p.breadcrumbs.at(-1)!.name,
          text: p.intro.split(". ")[0] + ".",
          meta: p.eyebrow,
          art: p.art,
          track: slug,
        }))}
      />
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <CtaBand location="/services#cta" />
      </div>
    </>
  );
}
