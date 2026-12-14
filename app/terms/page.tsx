import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { LegalPage } from "@/components/sections/LegalPage";

export const metadata: Metadata = buildMetadata({
  title: "Terms & Conditions | RV Cabs",
  description: "Terms for enquiries and bookings made with RV Cabs, Bangalore, including fares, charges, changes and passenger responsibilities.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage title="Terms & Conditions" path="/terms">
      <p>
        These terms apply to the use of this website and to enquiries made with {site.name}. Specific booking terms,
        including fares, inclusions and cancellation conditions, are confirmed with you directly at the time of booking.
      </p>

      <h2>Website information</h2>
      <p>
        Information on this website about vehicles and services is provided as general guidance. Vehicle models, seating
        layouts, features and availability vary and are confirmed only when you enquire for a specific date.
      </p>

      <h2>Enquiries and bookings</h2>
      <p>
        Submitting an enquiry, sending a WhatsApp message or calling us does not by itself confirm a booking. A booking is
        confirmed only when we confirm the vehicle, date, fare and any advance payment terms with you directly.
      </p>

      <h2>Fares and charges</h2>
      <p>
        Fares are quoted per booking and depend on the vehicle, distance, duration and route. Charges such as tolls,
        parking, interstate permits and driver allowance are explained in your quote, including whether they are included
        or payable on actuals. Extra time or distance beyond the agreed booking is charged at the rates shared at booking.
      </p>

      <h2>Cancellations and changes</h2>
      <p>
        Cancellation and change terms are shared at the time of booking. Please contact us as early as possible if your
        plans change.
      </p>

      <h2>Passenger responsibilities</h2>
      <ul>
        <li>The number of passengers must not exceed the seating capacity of the vehicle.</li>
        <li>Passengers are responsible for their personal belongings during the trip.</li>
        <li>Any damage caused to the vehicle by passengers may be chargeable.</li>
        <li>Illegal items and activities are not permitted in the vehicle.</li>
      </ul>

      <h2>Contact</h2>
      <p>
        For questions about these terms, please reach us through our{" "}
        <Link href="/contact" className="font-semibold text-leaf-700 underline">contact page</Link>.
      </p>
    </LegalPage>
  );
}
