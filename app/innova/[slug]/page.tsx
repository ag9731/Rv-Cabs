import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { innovaPages } from "@/content/innova";
import { buildMetadata } from "@/lib/seo";
import { LandingTemplate } from "@/components/landing/LandingTemplate";

export function generateStaticParams() {
  return Object.keys(innovaPages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/innova/[slug]">): Promise<Metadata> {
  const page = innovaPages[(await params).slug];
  if (!page) return {};
  return buildMetadata({ ...page.meta, path: page.path });
}

export default async function InnovaPage({ params }: PageProps<"/innova/[slug]">) {
  const page = innovaPages[(await params).slug];
  if (!page) notFound();
  return <LandingTemplate content={page} />;
}
