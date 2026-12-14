import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { vehiclePages } from "@/content/vehicles";
import { buildMetadata } from "@/lib/seo";
import { LandingTemplate } from "@/components/landing/LandingTemplate";

export function generateStaticParams() {
  return Object.keys(vehiclePages).map((category) => ({ category }));
}

export async function generateMetadata({ params }: PageProps<"/vehicles/[category]">): Promise<Metadata> {
  const page = vehiclePages[(await params).category];
  if (!page) return {};
  return buildMetadata({ ...page.meta, path: page.path });
}

export default async function VehicleCategoryPage({ params }: PageProps<"/vehicles/[category]">) {
  const page = vehiclePages[(await params).category];
  if (!page) notFound();
  return <LandingTemplate content={page} />;
}
