import type { Metadata } from "next";
import { Bus, CarFront, Compass, MessageSquareText, Route, Users } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs, CtaBand, RelatedLinks, SectionHeading } from "@/components/sections/shared";
import { VehicleArt } from "@/components/vehicle/VehicleArt";

export const metadata: Metadata = buildMetadata({
  title: "About RV Cabs | Cab Rental and Group Travel in Bangalore",
  description:
    "RV Cabs is a Bangalore cab rental service focused on family and group travel — Innova, Tempo Traveller, Force Urbania and buses for every kind of trip.",
  path: "/about",
});

const principles = [
  {
    icon: Users,
    title: "The right vehicle for the group",
    text: "We start with who is travelling — how many people, their ages, their luggage — and recommend a vehicle that fits, rather than whatever is easiest to send.",
  },
  {
    icon: MessageSquareText,
    title: "Clear quotes before you book",
    text: "Fares depend on distance, days and route charges. We explain what is included and what is payable on actuals before you confirm, so there are no surprises later.",
  },
  {
    icon: Compass,
    title: "Safety as the destination",
    text: "Our tagline is a promise we take seriously: a safe, comfortable journey matters more than arriving a few minutes early.",
  },
];

const offerings = [
  { icon: CarFront, title: "Innova Crysta & Hycross", text: "For families of five to seven on local and long-distance trips." },
  { icon: Bus, title: "Tempo Traveller, Urbania & buses", text: "For groups who want to travel together on one schedule." },
  { icon: Route, title: "Local, airport & outstation", text: "City packages, Kempegowda Airport transfers and tours across South India." },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 pt-8 pb-16 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:px-8 lg:pt-10 lg:pb-20">
          <div>
            <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "About", path: "/about" }]} />
            <p className="mt-8 text-sm font-semibold tracking-[0.14em] text-lime uppercase">About RV Cabs</p>
            <h1 className="mt-3 text-4xl leading-[1.05] font-extrabold sm:text-5xl lg:text-6xl">
              Getting families and groups where they&apos;re going, together
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/80">
              RV Cabs is a cab rental service based in Bangalore. We arrange chauffeur-driven vehicles for local use,
              airport transfers and outstation travel — with a particular focus on the trips where people want to travel
              together.
            </p>
          </div>
          <VehicleArt kind="urbania" className="h-auto w-full" />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="prose-rv">
            <h2 className="text-3xl font-bold text-ink sm:text-4xl">What we do</h2>
            <p>
              Most of our customers are planning something that matters to them: a family holiday to the hills, a
              pilgrimage with elderly parents, a wedding with guests arriving from across the country, or a team offsite.
              These trips go better when everyone travels in the right vehicle, on time, with a driver who knows the road.
            </p>
            <p>
              That is why our fleet is built around group travel. The Toyota Innova Crysta and Innova Hycross carry
              families in comfort. Tempo Travellers and Force Urbania vans keep larger groups together. Mini buses and
              buses move wedding parties, delegates and tour groups. Sedans, SUVs, hatchbacks and premium cars cover
              everything else.
            </p>
            <p>
              Booking is simple and personal. Message us on WhatsApp or call, tell us your plans, and we will suggest a
              vehicle, confirm availability and share the fare. No apps, no surge pricing surprises — just a direct
              conversation with the people arranging your trip.
            </p>
          </div>
          <ul className="grid gap-4 self-start">
            {offerings.map((o) => (
              <li key={o.title} className="flex gap-4 rounded-[var(--radius-card)] bg-white p-6 ring-1 ring-line">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-ink text-lime">
                  <o.icon className="size-6" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-display text-xl font-bold">{o.title}</span>
                  <span className="mt-1 block text-muted">{o.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-sand-2/60 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="How we work" title="What you can expect from us" />
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {principles.map((p) => (
              <li key={p.title} className="rounded-[var(--radius-card)] bg-white p-7 ring-1 ring-line">
                <p.icon className="size-8 text-leaf-600" aria-hidden="true" />
                <h3 className="mt-5 text-xl font-bold">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-20 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <RelatedLinks
          title="Explore our most booked vehicles"
          items={[
            { label: "Innova Crysta & Hycross", href: "/innova", description: "Comfort for families of five to seven." },
            { label: "Tempo Traveller", href: "/tempo-traveller", description: "Group trips with 9 to 14 seat options." },
            { label: "Mini Bus and Bus", href: "/vehicles/mini-bus", description: "For weddings, events and large groups." },
          ]}
        />
        <CtaBand location="/about#cta" />
      </div>
    </>
  );
}
