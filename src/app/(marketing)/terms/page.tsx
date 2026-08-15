import { LegalLayout } from "@/components/LegalLayout";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms" };

export default function TermsPage() {
  return (
    <LegalLayout title="Terms">
      <p>EDIT: insert your real Terms of Service here. Do not publish this placeholder.</p>
      <p>EDIT: describe what buyers receive and for how long.</p>
      <p>EDIT: describe billing, refunds, and chargebacks.</p>
    </LegalLayout>
  );
}
