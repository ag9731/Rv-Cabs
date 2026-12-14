import type { Metadata } from "next";
import { innovaHub, innovaPages } from "@/content/innova";
import { buildMetadata } from "@/lib/seo";
import { LandingTemplate } from "@/components/landing/LandingTemplate";
import { OptionGrid } from "@/components/sections/OptionGrid";

export const metadata: Metadata = buildMetadata({ ...innovaHub.meta, path: innovaHub.path });

const comparison = [
  { label: "Character", crysta: "Sturdy, proven highway cruiser", hycross: "Newer, quieter and more car-like" },
  { label: "Passengers", crysta: "6–7 plus driver", hycross: "6–7 plus driver" },
  { label: "Rear AC", crysta: "Yes", hycross: "Yes" },
  { label: "Choose it for", crysta: "Long trips and rough roads", hycross: "A refined, modern ride" },
];

export default function InnovaHubPage() {
  return (
    <LandingTemplate
      content={innovaHub}
      beforeBody={
        <>
          <OptionGrid
            title="Choose your Innova"
            intro="Pick a model, or tell us how you plan to use it."
            columns={4}
            options={Object.entries(innovaPages).map(([slug, p]) => ({
              href: p.path,
              title: p.breadcrumbs.at(-1)!.name,
              text: p.meta.description.split(". ")[0] + ".",
              meta: p.eyebrow,
              track: `innova-${slug}`,
            }))}
          />
          <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8" aria-labelledby="compare-title">
            <h2 id="compare-title" className="text-2xl font-bold sm:text-3xl">
              Crysta vs Hycross at a glance
            </h2>
            <div className="mt-6 overflow-x-auto rounded-[var(--radius-card)] ring-1 ring-line">
              <table className="w-full min-w-[34rem] bg-white text-left">
                <thead className="bg-ink text-white">
                  <tr>
                    <th scope="col" className="px-5 py-4 font-semibold">
                      <span className="sr-only">Feature</span>
                    </th>
                    <th scope="col" className="px-5 py-4 font-display text-lg">Innova Crysta</th>
                    <th scope="col" className="px-5 py-4 font-display text-lg">Innova Hycross</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {comparison.map((r) => (
                    <tr key={r.label}>
                      <th scope="row" className="px-5 py-4 font-semibold text-ink-2">{r.label}</th>
                      <td className="px-5 py-4 text-muted">{r.crysta}</td>
                      <td className="px-5 py-4 text-muted">{r.hycross}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </>
      }
    />
  );
}
