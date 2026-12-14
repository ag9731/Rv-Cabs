import type { Metadata } from "next";
import Link from "next/link";
import { buttonClass, WhatsAppButton } from "@/components/ui/cta";
import { VehicleArt } from "@/components/vehicle/VehicleArt";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center px-4 py-20 text-center sm:px-6 lg:py-28">
      <VehicleArt kind="sedan" tone="light" className="h-auto w-72" />
      <p className="mt-8 text-sm font-semibold tracking-[0.14em] text-leaf-600 uppercase">404</p>
      <h1 className="mt-2 text-4xl font-extrabold sm:text-5xl">Looks like a wrong turn</h1>
      <p className="mt-4 text-lg text-muted">
        The page you were looking for isn&apos;t here. Head back home, browse our vehicles, or message us directly.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/" className={buttonClass("primary")}>
          Back to home
        </Link>
        <Link href="/vehicles" className={buttonClass("outline")}>
          View vehicles
        </Link>
        <WhatsAppButton track={{ location: "404" }} />
      </div>
    </section>
  );
}
