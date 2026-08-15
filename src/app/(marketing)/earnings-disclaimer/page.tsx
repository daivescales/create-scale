import { LegalLayout } from "@/components/LegalLayout";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Earnings Disclaimer" };

export default function EarningsDisclaimerPage() {
  return (
    <LegalLayout title="Earnings Disclaimer">
      <p>
        EDIT: insert a real earnings disclaimer written by someone who is not an AI. Do not
        publish this placeholder.
      </p>
      <h2 className="font-display text-2xl uppercase text-white">No income claims</h2>
      <p>
        Results are not typical and not guaranteed. Nothing on this site is a promise of
        income.
      </p>
    </LegalLayout>
  );
}
