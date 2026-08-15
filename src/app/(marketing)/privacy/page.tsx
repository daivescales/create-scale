import { LegalLayout } from "@/components/LegalLayout";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <LegalLayout title="Privacy">
      <p>EDIT: insert your real Privacy Policy here. Do not publish this placeholder.</p>
      <h2 className="font-display text-2xl uppercase text-white">Data we collect</h2>
      <p>EDIT: list account, payment, and analytics data.</p>
      <h2 className="font-display text-2xl uppercase text-white">How it is used</h2>
      <p>EDIT: describe processors (Supabase, Whop, Vercel) and retention.</p>
    </LegalLayout>
  );
}
