import { LegalLayout } from "@/components/LegalLayout";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms" };

export default function TermsPage() {
  return (
    <LegalLayout title="Terms">
      <p>EDIT: insert your real Terms of Service here. Do not publish this placeholder.</p>
      <h2 className="font-display text-2xl uppercase text-white">Access</h2>
      <p>EDIT: describe what buyers receive and for how long.</p>
      <h2 className="font-display text-2xl uppercase text-white">Payments</h2>
      <p>EDIT: describe billing, refunds, and chargebacks.</p>
    </LegalLayout>
  );
}
