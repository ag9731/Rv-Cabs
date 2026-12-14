import Image from "next/image";
import { Check, Info } from "lucide-react";
import type { ReactNode } from "react";
import type { LandingContent } from "@/content/types";
import { serviceJsonLd } from "@/lib/seo";
import { EnquiryForm } from "@/components/enquiry/EnquiryForm";
import { CallButton, TrackedLink, WhatsAppButton, type TrackAttrs } from "@/components/ui/cta";
import { VehicleArt } from "@/components/vehicle/VehicleArt";
import { Breadcrumbs, CtaBand, FaqList, JsonLd, RelatedLinks, SectionHeading } from "@/components/sections/shared";

/**
 * Shared layout for every service, vehicle, Innova and Tempo Traveller
 * landing page. Each page supplies its own unique content; this template
 * keeps the conversion path consistent: hero → details with sticky
 * enquiry form → FAQs → related pages → final CTA.
 */
export function LandingTemplate({
  content: c,
  beforeBody,
  afterBody,
}: {
  content: LandingContent;
  /** Rendered between hero and body, e.g. a grid of sub-options on hub pages */
  beforeBody?: ReactNode;
  afterBody?: ReactNode;
}) {
  const track: TrackAttrs =
    c.track.kind === "vehicle"
      ? { location: "hero", vehicle: c.track.vehicle }
      : { location: "hero", service: c.track.service };
  const ctaEvent = c.track.kind === "vehicle" ? "vehicle_cta_click" : "service_enquiry_click";

  return (
    <>
      {c.serviceType ? (
        <JsonLd data={serviceJsonLd({ name: c.serviceType, description: c.meta.description, path: c.path })} />
      ) : null}

      {/* Hero */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="route-dots pointer-events-none absolute inset-y-0 right-0 w-1/2 text-white/[0.07] [mask-image:linear-gradient(to_left,black,transparent)]" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 pt-8 pb-14 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-12 lg:px-8 lg:pt-10 lg:pb-20">
          <div>
            <Breadcrumbs items={c.breadcrumbs} />
            <p className="mt-8 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-lime ring-1 ring-white/15">
              <span className="size-1.5 rounded-full bg-lime" aria-hidden="true" />
              {c.eyebrow}
            </p>
            <h1 className="mt-4 text-4xl leading-[1.05] font-extrabold sm:text-5xl lg:text-[3.4rem]">{c.h1}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/80">{c.intro}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <TrackedLink href="#enquire" event={ctaEvent} variant="light" size="lg" track={track}>
                {c.primaryCta}
              </TrackedLink>
              <WhatsAppButton message={c.whatsappMessage} size="lg" track={track} />
              <CallButton variant="outline-light" size="lg" track={track}>
                Call for Booking
              </CallButton>
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-[1.75rem] bg-gradient-to-b from-ink-2 to-ink-3/70 p-6 ring-1 ring-white/10 sm:p-8">
              {c.image ? (
                <Image
                  src={c.image.src}
                  alt={c.image.alt}
                  width={c.image.width}
                  height={c.image.height}
                  priority
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="h-auto w-full rounded-2xl object-cover"
                />
              ) : (
                <VehicleArt kind={c.art} className="h-auto w-full" />
              )}
              <dl className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {c.facts.map((f) => (
                  <div key={f.label} className="rounded-xl bg-white/[0.06] px-4 py-3 ring-1 ring-white/10">
                    <dt className="text-xs tracking-wide text-white/60 uppercase">{f.label}</dt>
                    <dd className="mt-1 font-semibold text-white">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {c.note ? (
        <div className="border-b border-line bg-lime-soft">
          <p className="mx-auto flex max-w-7xl items-start gap-2.5 px-4 py-3 text-sm text-ink-2 sm:px-6 lg:px-8">
            <Info className="mt-0.5 size-4 shrink-0 text-leaf-700" aria-hidden="true" />
            {c.note}
          </p>
        </div>
      ) : null}

      {beforeBody}

      {/* Body + sticky form */}
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_440px] lg:gap-16 lg:px-8 lg:py-24">
        <div className="min-w-0 space-y-14">
          {c.sections.map((s) => (
            <section key={s.heading} className="prose-rv">
              <h2 className="text-2xl font-bold text-ink sm:text-3xl">{s.heading}</h2>
              {s.body.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
              {s.bullets ? (
                <ul>
                  {s.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}

          {c.models && c.models.length > 0 ? (
            <section>
              <h2 className="text-2xl font-bold sm:text-3xl">Models in our fleet</h2>
              <ul className="mt-5 flex flex-wrap gap-2">
                {c.models.map((m) => (
                  <li key={m} className="rounded-full bg-white px-4 py-2 text-sm font-medium ring-1 ring-line">
                    {m}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-sm text-muted">Exact vehicle subject to availability on your date.</p>
            </section>
          ) : null}

          <section aria-labelledby="ideal-for">
            <h2 id="ideal-for" className="text-2xl font-bold sm:text-3xl">
              Ideal for
            </h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {c.idealFor.map((i) => (
                <li key={i.title} className="flex gap-4 rounded-[var(--radius-card)] border border-line bg-white p-5">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-lime-soft text-leaf-700">
                    <Check className="size-4.5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-display text-lg font-bold">{i.title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-muted">{i.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside id="enquire" aria-label="Enquiry form" className="lg:sticky lg:top-28 lg:self-start">
          <EnquiryForm
            defaultVehicle={c.formVehicle}
            defaultTravelType={c.formTravelType}
            location={c.path}
          />
        </aside>
      </div>

      {afterBody}

      <div className="mx-auto max-w-7xl space-y-20 px-4 pb-20 sm:px-6 lg:px-8 lg:pb-28">
        <section aria-labelledby="faq-title" className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading id="faq-title" eyebrow="Questions" title="Frequently asked questions" />
          <FaqList faqs={c.faqs} />
        </section>
        <RelatedLinks items={c.related} />
        <CtaBand whatsappMessage={c.whatsappMessage} location={`${c.path}#cta`} />
      </div>
    </>
  );
}
