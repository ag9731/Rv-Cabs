import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { servicePages } from "@/content/services";
import { buildMetadata } from "@/lib/seo";
import { LandingTemplate } from "@/components/landing/LandingTemplate";

export function generateStaticParams() {
  return Object.keys(servicePages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const page = servicePages[(await params).slug];
  if (!page) return {};
  return buildMetadata({ ...page.meta, path: page.path });
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const page = servicePages[(await params).slug];
  if (!page) notFound();
  return <LandingTemplate content={page} />;
}
