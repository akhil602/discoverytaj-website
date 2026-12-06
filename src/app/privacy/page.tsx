import type { Metadata } from "next";
import { LegalPage } from "@/components/common/LegalPage";
import { site } from "@/config/site";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy policy" crumb="Privacy Policy" updated="6 December 2026">
      <section>
        <h2>Who we are</h2>
        <p>
          This website is run by {site.name}, {site.address}. You can reach us at {site.email} or on {site.phone}.
        </p>
      </section>
      <section>
        <h2>What you send us</h2>
        <p>
          When you send an enquiry or subscribe to our newsletter, we receive the details you type into the form: your name, email address, phone number, travel dates, group size and message. We use them only to reply to you, prepare your quotation and arrange your tour. We do not sell your details.
        </p>
      </section>
      <section>
        <h2>What stays in your browser</h2>
        <p>The following is kept only in your own browser and is not sent to us:</p>
        <ul>
          <li>Your light or dark theme choice.</li>
          <li>Saved itineraries, if you choose &ldquo;Save locally&rdquo;.</li>
          <li>The assistant conversation for the current browser session.</li>
        </ul>
      </section>
      <section>
        <h2>Analytics and cookies</h2>
        <p>This website does not use analytics or advertising cookies.</p>
      </section>
      <section>
        <h2>How long we keep it</h2>
        <p>We keep enquiry emails for as long as needed to deal with your request and any booking that follows, and delete them on request.</p>
      </section>
      <section>
        <h2>Your rights</h2>
        <p>
          You can ask us at any time to see, correct or delete the details we hold about you, or to stop sending you our newsletter, by writing to {site.email}. You can clear locally saved data by removing this site&apos;s data in your browser settings.
        </p>
      </section>
    </LegalPage>
  );
}
