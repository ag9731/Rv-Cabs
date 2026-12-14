import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { VehicleArtKind } from "@/content/types";
import { VehicleArt } from "@/components/vehicle/VehicleArt";

export type Option = {
  href: string;
  title: string;
  text: string;
  meta?: string;
  art?: VehicleArtKind;
  track: string;
};

/** Grid of sub-pages for hub pages (Innova, Tempo Traveller, Vehicles, Services). */
export function OptionGrid({
  title,
  intro,
  options,
  columns = 3,
  event = "vehicle_cta_click",
}: {
  title: string;
  intro?: string;
  options: Option[];
  columns?: 2 | 3 | 4;
  event?: "vehicle_cta_click" | "service_enquiry_click";
}) {
  const cols = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" }[columns];
  const dataKey = event === "vehicle_cta_click" ? "data-vehicle" : "data-service";
  return (
    <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8 lg:pt-24" aria-labelledby="options-title">
      <h2 id="options-title" className="text-3xl font-bold sm:text-4xl">
        {title}
      </h2>
      {intro ? <p className="mt-3 max-w-2xl text-lg text-muted">{intro}</p> : null}
      <ul className={`mt-10 grid gap-5 ${cols}`}>
        {options.map((o) => (
          <li key={o.href}>
            <Link
              href={o.href}
              data-track={event}
              data-location="hub_grid"
              {...{ [dataKey]: o.track }}
              className="group flex h-full flex-col rounded-[var(--radius-card)] bg-white p-6 ring-1 ring-line transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]"
            >
              {o.art ? <VehicleArt kind={o.art} tone="light" className="mb-4 h-auto w-full" /> : null}
              {o.meta ? <span className="text-sm font-semibold text-leaf-600">{o.meta}</span> : null}
              <span className="mt-1 font-display text-xl font-bold">{o.title}</span>
              <span className="mt-2 flex-1 text-muted">{o.text}</span>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-leaf-700">
                View details
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
