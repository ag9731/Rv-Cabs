import type { Metadata } from "next";
import { tempoHub, tempoPages } from "@/content/tempo";
import { buildMetadata } from "@/lib/seo";
import { LandingTemplate } from "@/components/landing/LandingTemplate";
import { OptionGrid } from "@/components/sections/OptionGrid";

export const metadata: Metadata = buildMetadata({ ...tempoHub.meta, path: tempoHub.path });

export default function TempoHubPage() {
  const entries = Object.entries(tempoPages);
  return (
    <LandingTemplate
      content={tempoHub}
      beforeBody={
        <OptionGrid
          title="Choose a size or configuration"
          intro="Each option has its own page with who it suits and what to consider. Exact layouts are confirmed when you enquire."
          columns={3}
          options={entries.map(([slug, p]) => ({
            href: p.path,
            title: p.h1.replace(" in Bangalore", "").replace(" Rental", "").replace(" Hire", ""),
            text: p.intro.split(". ")[0] + ".",
            meta: p.facts[1] ? `${p.facts[1].label}: ${p.facts[1].value}` : undefined,
            track: `tempo-traveller-${slug}`,
          }))}
        />
      }
    />
  );
}
