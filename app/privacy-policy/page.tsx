import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { LegalPage } from "@/components/sections/LegalPage";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy | RV Cabs",
  description: "How RV Cabs collects, uses and protects the information you share when you enquire about a booking.",
  path: "/privacy-policy",
});

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" path="/privacy-policy">
      <p>
        This policy explains what information {site.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) collects when you use this
        website or contact us about a booking, and how that information is used.
      </p>

      <h2>Information you share with us</h2>
      <p>
        When you call us, message us on WhatsApp or use the enquiry form, you may share your name, mobile number, pickup
        and destination details, travel dates, number of passengers and any requirements you choose to include.
      </p>
      <p>
        The enquiry form on this website does not store your details on our website. When you submit it, your details are
        placed into a WhatsApp message on your own device, and they are sent to us only if you choose to send that message.
        Messages sent through WhatsApp are also subject to WhatsApp&apos;s own privacy policy.
      </p>

      <h2>How we use your information</h2>
      <ul>
        <li>To respond to your enquiry and share vehicle availability and fares</li>
        <li>To arrange and manage your booking, including sharing trip details with the assigned driver</li>
        <li>To contact you about your booking</li>
      </ul>
      <p>We do not sell your personal information.</p>

      <h2>Analytics and advertising</h2>
      <p>
        This website may use Google Analytics, Google Tag Manager and Google Ads conversion tracking to understand how
        visitors use the site and to measure the performance of our advertising. These services may use cookies or similar
        technologies and collect information such as pages visited, device and browser type, approximate location and
        interactions such as clicks on call or WhatsApp buttons. You can learn more at{" "}
        <a href="https://policies.google.com/technologies/partner-sites" className="font-semibold text-leaf-700 underline" target="_blank" rel="noopener noreferrer">
          How Google uses information from sites that use its services
        </a>
        , and you can control cookies through your browser settings.
      </p>

      <h2>Data retention</h2>
      <p>
        We keep enquiry and booking information only for as long as needed to provide our service and meet legal or
        accounting obligations.
      </p>

      <h2>Your choices</h2>
      <p>
        You may ask us to access, correct or delete personal information you have shared with us by contacting us through
        the details on our <Link href="/contact" className="font-semibold text-leaf-700 underline">contact page</Link>.
      </p>

      <h2>Changes to this policy</h2>
      <p>We may update this policy from time to time. The current version will always be available on this page.</p>
    </LegalPage>
  );
}
