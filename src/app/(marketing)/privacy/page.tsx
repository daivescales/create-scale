import { LegalLayout } from "@/components/LegalLayout";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <LegalLayout title="Privacy">
      <p>EDIT: insert your real Privacy Policy here. Do not publish this placeholder.</p>
      <p>EDIT: list account, payment, and analytics data.</p>
      <p>EDIT: describe processors and retention.</p>
    </LegalLayout>
  );
}
