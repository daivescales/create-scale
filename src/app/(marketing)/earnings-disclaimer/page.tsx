import { LegalLayout } from "@/components/LegalLayout";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Earnings Disclaimer" };

export default function EarningsDisclaimerPage() {
  return (
    <LegalLayout title="Earnings Disclaimer">
      <p>
        EDIT: insert a real earnings disclaimer written by a human. Do not publish this
        placeholder.
      </p>
    </LegalLayout>
  );
}
