import { LegalCallout, LegalLayout } from "@/components/legal/LegalLayout";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy Policy" };

const UPDATED = "15 August 2026";

export default function PrivacyPage() {
  return (
    <LegalLayout title="Privacy Policy" updated={UPDATED}>
      <LegalCallout>
        <p className="mb-0">
          This policy describes what this site actually does. Have it reviewed against GDPR and CCPA
          obligations for your jurisdiction before launch. EDIT: your support email address is the contact
          for privacy requests.
        </p>
      </LegalCallout>

      <h2>What we collect</h2>
      <p>
        When you log in we receive the Whop account identifier, name, email address and profile picture
        returned by Whop OAuth. We also store lesson progress, and we keep standard server logs (IP address,
        user agent, timestamps) so the service can run.
      </p>

      <h2>What we don&apos;t collect</h2>
      <p>
        We never see or store your card details. Whop handles payment entirely. We do not run a signup form,
        and we do not collect an email address except through Whop when you log in.
      </p>

      <h2>Why we use it</h2>
      <p>
        To give you access to what you bought, to show your progress through the course, and to keep the
        service running.
      </p>

      <h2>Processors</h2>
      <ul>
        <li>Whop — payments and identity</li>
        <li>Discord — the paid community</li>
        <li>Vercel — hosting</li>
        <li>EDIT: Supabase if you did Prompt 11</li>
        <li>EDIT: your analytics provider if any</li>
      </ul>

      <h2>Retention</h2>
      <p>
        We keep this data for as long as you have access, plus whatever we are required to keep for tax and
        accounting.
      </p>

      <h2>Your rights</h2>
      <p>
        You can ask for access, correction, deletion, and portability of your data. Requests go to EDIT: your
        support email address. Deleting your data ends your access to the course and the Discord.
      </p>

      <h2>Cookies</h2>
      <p>
        We set a single httpOnly session cookie (`cs_session`) to keep you logged in. We do not currently run
        analytics cookies. EDIT: your analytics provider if any — update this sentence if that changes.
      </p>

      <h2>Children</h2>
      <p>This service is not for anyone under 18. We do not knowingly collect data from children.</p>

      <h2>Contact</h2>
      <p>EDIT: your support email address.</p>
    </LegalLayout>
  );
}
