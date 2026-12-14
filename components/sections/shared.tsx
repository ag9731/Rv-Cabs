import Link from "next/link";
import { ArrowUpRight, ChevronRight, Plus } from "lucide-react";
import type { Crumb, Faq, LinkCard } from "@/content/types";
import { breadcrumbJsonLd } from "@/lib/seo";
import { CallButton, WhatsAppButton } from "@/components/ui/cta";

export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function Breadcrumbs({ items, tone = "dark" }: { items: Crumb[]; tone?: "dark" | "light" }) {
  const muted = tone === "dark" ? "text-white/65 hover:text-white" : "text-muted hover:text-ink";
  const current = tone === "dark" ? "text-lime" : "text-ink";
  return (
    <>
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-1 text-sm">
          {items.map((c, i) => {
            const last = i === items.length - 1;
            return (
              <li key={c.path} className="flex items-center gap-1">
                {last ? (
                  <span aria-current="page" className={`font-medium ${current}`}>
                    {c.name}
                  </span>
                ) : (
                  <>
                    <Link href={c.path} className={`transition-colors ${muted}`}>
                      {c.name}
                    </Link>
                    <ChevronRight className={`size-3.5 ${tone === "dark" ? "text-white/40" : "text-muted/60"}`} aria-hidden="true" />
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd data={breadcrumbJsonLd(items)} />
    </>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  id,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
  id?: string;
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow ? (
        <p className="text-sm font-semibold tracking-[0.14em] text-leaf-600 uppercase">{eyebrow}</p>
      ) : null}
      <h2 id={id} className="mt-2 text-3xl font-bold sm:text-4xl">
        {title}
      </h2>
      {intro ? <p className="mt-3 text-lg text-muted">{intro}</p> : null}
    </div>
  );
}

/** FAQ accordion built on native <details>: accessible and zero JavaScript. */
export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="divide-y divide-line overflow-hidden rounded-[var(--radius-card)] border border-line bg-white">
      {faqs.map((f) => (
        <details key={f.q} className="group">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 px-5 py-5 font-semibold text-ink transition-colors hover:bg-sand/60 sm:px-7 [&::-webkit-details-marker]:hidden">
            <span className="text-[1.05rem]">{f.q}</span>
            <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-lime-soft text-leaf-700 transition-transform duration-300 group-open:rotate-45">
              <Plus className="size-4" aria-hidden="true" />
            </span>
          </summary>
          <p className="px-5 pb-6 leading-relaxed text-muted sm:px-7">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function RelatedLinks({ items, title = "Related options" }: { items: LinkCard[]; title?: string }) {
  return (
    <section aria-labelledby="related-title">
      <h2 id="related-title" className="text-2xl font-bold sm:text-3xl">
        {title}
      </h2>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((r) => (
          <li key={r.href}>
            <Link
              href={r.href}
              className="group flex h-full flex-col rounded-[var(--radius-card)] border border-line bg-white p-5 transition-[box-shadow,border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-leaf/40 hover:shadow-[var(--shadow-lift)]"
            >
              <span className="flex items-center justify-between gap-3 font-display text-lg font-bold">
                {r.label}
                <ArrowUpRight
                  className="size-5 text-leaf-600 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
              <span className="mt-1.5 text-sm text-muted">{r.description}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function CtaBand({
  title = "Tell us about your trip. We'll suggest the right vehicle.",
  text = "Share your dates, group size and route on WhatsApp or over a call. We confirm availability and the fare before anything is booked.",
  whatsappMessage,
  location,
}: {
  title?: string;
  text?: string;
  whatsappMessage?: string;
  location: string;
}) {
  return (
    <section className="relative overflow-hidden rounded-[1.75rem] bg-ink px-6 py-12 text-white sm:px-12 sm:py-16">
      <div className="route-dots pointer-events-none absolute -top-10 right-0 h-48 w-72 text-lime/25 [mask-image:radial-gradient(closest-side,black,transparent)]" />
      <div className="relative max-w-2xl">
        <h2 className="text-3xl font-bold sm:text-4xl">{title}</h2>
        <p className="mt-3 text-lg text-white/75">{text}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <WhatsAppButton message={whatsappMessage} size="lg" track={{ location }} />
          <CallButton variant="outline-light" size="lg" track={{ location }} />
        </div>
      </div>
    </section>
  );
}
