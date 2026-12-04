import type { Metadata } from "next";
import { LegalPage } from "@/components/common/LegalPage";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy policy" crumb="Privacy Policy" updated="20 November 2026">
      <section>
        <h2>What this site stores</h2>
        <p>In this build, the following is kept only in your own browser and never sent to a server:</p>
        <ul>
          <li>Your light/dark theme choice.</li>
          <li>Saved itineraries, if you choose &ldquo;Save locally&rdquo;.</li>
          <li>The assistant conversation for the current browser session.</li>
        </ul>
      </section>
      <section>
        <h2>Forms</h2>
        <p>Enquiry and newsletter forms are not connected to a server in this build. If you choose to email us, the details you provide are sent by your own email application.</p>
      </section>
      <section>
        <h2>Analytics and cookies</h2>
        <p>This build uses no analytics or advertising cookies. Update this section if you add them.</p>
      </section>
      <section>
        <h2>Your rights</h2>
        <p>Clear saved data at any time by removing this site&apos;s data in your browser settings.</p>
      </section>
    </LegalPage>
  );
}
