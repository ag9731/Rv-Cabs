import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { tempoPages } from "@/content/tempo";
import { buildMetadata } from "@/lib/seo";
import { LandingTemplate } from "@/components/landing/LandingTemplate";

export function generateStaticParams() {
  return Object.keys(tempoPages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/tempo-traveller/[slug]">): Promise<Metadata> {
  const page = tempoPages[(await params).slug];
  if (!page) return {};
  return buildMetadata({ ...page.meta, path: page.path });
}

export default async function TempoTravellerPage({ params }: PageProps<"/tempo-traveller/[slug]">) {
  const page = tempoPages[(await params).slug];
  if (!page) notFound();
  // Once the client confirms a configuration, its availability notice is hidden.
  return <LandingTemplate content={page.confirmed ? { ...page, note: undefined } : page} />;
}
