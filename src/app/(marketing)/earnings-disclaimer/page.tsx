import { LegalCallout, LegalLayout } from "@/components/legal/LegalLayout";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Earnings Disclaimer" };

const UPDATED = "15 August 2026";

export default function EarningsDisclaimerPage() {
  return (
    <LegalLayout title="Earnings Disclaimer" updated={UPDATED}>
      <LegalCallout>
        <p className="mb-0 font-semibold">
          Create&Scale makes no guarantee of income, results, or return on your investment.
        </p>
      </LegalCallout>
      <p>
        Everything sold on this site is educational. Any income figures, screenshots, case studies, or student
        outcomes shown anywhere on this site or in the Discord are examples of what has been achieved by
        specific people under specific conditions. They are not typical, not average, and not a prediction of
        what you will earn. Most people who buy an online course do not build a business from it.
      </p>
      <p>
        Your outcome depends on your effort, your consistency, your existing skills, how much time you can
        give it, the market you operate in, and a large amount of chance. We have no control over any of that
        and accept no responsibility for it.
      </p>
      <p>
        Nothing here is financial, investment, tax, or legal advice. Speak to a qualified professional in your
        own jurisdiction before making financial decisions. Any business venture carries risk, including the
        risk of losing the money you put in — including what you paid for this course.
      </p>
      <p>By purchasing, you confirm you understand and accept this.</p>
      <p>Questions: EDIT: your support email address.</p>
    </LegalLayout>
  );
}
