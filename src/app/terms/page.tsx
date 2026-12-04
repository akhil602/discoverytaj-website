import type { Metadata } from "next";
import { LegalPage } from "@/components/common/LegalPage";

export const metadata: Metadata = { title: "Terms" };

export default function TermsPage() {
  return (
    <LegalPage title="Terms of service" crumb="Terms" updated="20 November 2026">
      <section>
        <h2>Using this website</h2>
        <p>This website provides information about tours and an interactive planning demo. Content is provided as-is and may change without notice.</p>
      </section>
      <section>
        <h2>Prices and availability</h2>
        <p>No fixed tour prices are published on this website. A written quotation confirms the final price and inclusions for any booking.</p>
      </section>
      <section>
        <h2>AI Trip Planner and assistant</h2>
        <p>The planner and assistant are demonstrations that use predefined data and simple rules. They are not professional travel, legal or financial advice and do not form an offer.</p>
      </section>
      <section>
        <h2>Bookings and cancellations</h2>
        <p>Booking and cancellation terms will be set out in your written confirmation. Add your policy here.</p>
      </section>
      <section>
        <h2>Contact</h2>
        <p>Questions about these terms can be sent through the contact page.</p>
      </section>
    </LegalPage>
  );
}
