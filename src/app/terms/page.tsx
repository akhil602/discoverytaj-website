import type { Metadata } from "next";
import { LegalPage } from "@/components/common/LegalPage";
import { site } from "@/config/site";

export const metadata: Metadata = { title: "Terms" };

export default function TermsPage() {
  return (
    <LegalPage title="Terms of service" crumb="Terms" updated="6 December 2026">
      <section>
        <h2>Using this website</h2>
        <p>
          This website, run by {site.name}, gives information about our tours and services in India. Content may change without notice, and we take care to keep it accurate but cannot guarantee that it is complete or error-free.
        </p>
      </section>
      <section>
        <h2>Prices and availability</h2>
        <p>
          We do not publish fixed tour prices. Send an enquiry with your dates, group size and preferred hotel level and we will reply with a written quotation. The quotation confirms the final price and what is included.
        </p>
      </section>
      <section>
        <h2>AI Trip Planner and assistant</h2>
        <p>
          The planner and assistant use predefined data and simple rules to suggest ideas. Their suggestions are not an offer, and not professional travel, legal or financial advice. Our team confirms every itinerary in writing before it is booked.
        </p>
      </section>
      <section>
        <h2>Bookings and cancellations</h2>
        <p>
          A booking is confirmed only when we confirm it to you in writing. Payment, change and cancellation terms for your tour are set out in that written confirmation, so please read it before you pay.
        </p>
      </section>
      <section>
        <h2>Contact</h2>
        <p>
          Questions about these terms can be sent to {site.email}, or through the <a href="/contact/">contact page</a>.
        </p>
      </section>
    </LegalPage>
  );
}
