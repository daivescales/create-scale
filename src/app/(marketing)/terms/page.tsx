import { LegalCallout, LegalLayout } from "@/components/legal/LegalLayout";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Terms of Service" };

const UPDATED = "15 August 2026";

export default function TermsPage() {
  return (
    <LegalLayout title="Terms of Service" updated={UPDATED}>
      <p>
        These Terms are a binding agreement between you and EDIT: your legal name or company name
        (&quot;Create&Scale&quot;, &quot;we&quot;, &quot;us&quot;) governing your purchase and use of the Create&Scale course, the
        Create&Scale Discord community, and this website.
      </p>
      <p>
        By purchasing or using Create&Scale you agree to these Terms. If you do not agree, do not purchase.
      </p>

      <h2>1. What you are buying</h2>
      <p>Create&Scale is a digital educational product. A single purchase gives you:</p>
      <ul>
        <li>
          unlimited access to the Create&Scale course for as long as we operate it, including material added later;
        </li>
        <li>
          access to the paid Create&Scale Discord community and to direct mentorship from Daive within that community.
        </li>
      </ul>
      <p>Access is personal to you. It is not transferable, shareable, or resellable.</p>

      <h2>2. All sales are final — no refunds</h2>
      <LegalCallout>
        <p className="mb-0 font-semibold">
          All sales are final. We do not offer refunds, partial refunds, credits, or exchanges for any reason,
          including change of mind, lack of time, lack of results, or failure to use the product.
        </p>
      </LegalCallout>
      <p>
        You receive the complete product the moment your payment clears — every module and immediate entry to
        the Discord. There is nothing to return, and access cannot be un-delivered. Please watch the free
        video in full and read these Terms before you buy.
      </p>
      <p>
        <strong>Statutory exception.</strong> If you are a consumer in the European Union, the European Economic Area, or
        the United Kingdom, you have a statutory right to withdraw from your purchase within 14 days. We
        honour that right where it applies by law. This is the only circumstance in which a refund is issued.
      </p>
      <p>
        <strong>Chargebacks.</strong> Initiating a chargeback or payment dispute outside the statutory exception above is a
        breach of these Terms. We will supply our payment processor with your access logs and these Terms as
        evidence, and your access to the course and the Discord will be terminated immediately and permanently
        with no refund.
      </p>

      <h2>3. Payment and access</h2>
      <p>
        Payments are processed by Whop. Your purchase is also subject to Whop&apos;s own buyer terms, and payment
        disputes at the payment layer are handled by Whop directly.
      </p>
      <p>
        You access the course by logging in with the same Whop account you purchased with. We identify you by
        that account. If you lose access to your Whop account, recovering it is between you and Whop —
        we cannot grant access to a different account without evidence that the purchase was yours.
      </p>
      <p>
        Prices are in EDIT: USD and are shown before purchase. We may change the price at any time; changes do
        not affect purchases already made.
      </p>

      <h2>4. Licence and intellectual property</h2>
      <p>
        All course material — videos, written lessons, templates, scripts, prompts, and anything shared in the
        paid Discord — is our property or is licensed to us, and is protected by copyright.
      </p>
      <p>
        You receive a limited, personal, non-exclusive, non-transferable licence to view and use the material
        for your own business. You may use the templates, scripts and prompts in your own commercial work.
      </p>
      <p>
        <strong>You may not:</strong>
      </p>
      <ul>
        <li>share, resell, sublicense, republish, or redistribute any part of the material;</li>
        <li>share your login, screen-record, download and circulate, or otherwise give access to anyone else;</li>
        <li>use the material to build or market a competing course, cohort, or coaching programme;</li>
        <li>use the material to train a machine-learning model.</li>
      </ul>
      <p>
        Breach of this section terminates your access immediately without refund, and we reserve all other
        legal remedies.
      </p>

      <h2>5. The Discord community</h2>
      <p>
        Membership in the paid Discord is part of what you buy and is subject to these Terms and to Discord&apos;s
        own terms of service. In the community you must not:
      </p>
      <ul>
        <li>harass, threaten, demean, or discriminate against any member;</li>
        <li>post spam, scams, unsolicited promotion, or affiliate links;</li>
        <li>share other members&apos; private information or leak private conversations outside the server;</li>
        <li>share paid material with non-members.</li>
      </ul>
      <p>
        We may remove any member for conduct that damages the community, at our discretion and without refund.
      </p>
      <p>
        Mentorship inside the Discord is guidance, not a managed service. We answer questions and review work;
        we do not run your business, guarantee response times, or act on your behalf.
      </p>

      <h2>6. No guarantee of results</h2>
      <LegalCallout>
        <p className="mb-0 font-semibold">
          Nothing in Create&Scale is a promise, projection, or guarantee of income. Your results depend
          entirely on your own effort, skill, judgement, market conditions, and factors outside our control.
          Many people who buy an educational product never apply it and earn nothing.
        </p>
      </LegalCallout>
      <p>
        Any figures, examples, or case studies shown are illustrative of what has been possible, not what you
        should expect. Create&Scale is educational content only. It is not financial, legal, tax, investment,
        or professional advice, and we are not your advisor, agent, employer, or business partner. You are
        solely responsible for your own business decisions and for complying with the laws and tax obligations
        that apply to you.
      </p>

      <h2>7. Availability and changes</h2>
      <p>
        We aim to keep the course and community available continuously but do not guarantee uninterrupted
        access. We may update, restructure, add to, or remove course material at any time, and we may
        discontinue the product entirely — in which case we will give reasonable notice where practical. None
        of this entitles you to a refund.
      </p>
      <p>
        We may amend these Terms. The current version is always at this URL with the date it was last updated.
        Continued use after a change means you accept the amended Terms.
      </p>

      <h2>8. Eligibility</h2>
      <p>
        You must be at least 18 years old, or the age of majority where you live, to purchase. By buying you
        confirm that you are.
      </p>

      <h2>9. Termination</h2>
      <p>
        We may suspend or terminate your access immediately, without refund, if you breach these Terms —
        including sharing access, redistributing material, initiating a chargeback outside the statutory
        exception, or conduct that harms the community. You may stop using the product at any time; no refund
        follows.
      </p>

      <h2>10. Disclaimers and limitation of liability</h2>
      <p>
        The product is provided &quot;as is&quot; and &quot;as available&quot;. To the fullest extent permitted by law we
        disclaim all warranties, express or implied, including merchantability, fitness for a particular
        purpose, and non-infringement.
      </p>
      <p>
        To the fullest extent permitted by law, our total aggregate liability to you for any claim arising out
        of or relating to Create&Scale is limited to the amount you actually paid us. We are not liable for
        indirect, incidental, special, consequential, or punitive damages, or for lost profits, lost revenue,
        lost business, or lost data, however caused.
      </p>
      <p>
        Nothing here excludes liability that cannot be excluded by law, including liability for fraud or for
        death or personal injury caused by negligence. If you are a consumer, your statutory rights are
        unaffected.
      </p>

      <h2>11. Indemnity</h2>
      <p>
        You agree to indemnify us against any claim, loss, liability, or expense arising from your breach of
        these Terms, your misuse of the material, or your own business activities.
      </p>

      <h2>12. Privacy</h2>
      <p>
        Our handling of your personal data is described in our <Link href="/privacy">Privacy Policy</Link>.
      </p>

      <h2>13. Governing law</h2>
      <p>
        These Terms are governed by the laws of EDIT: your state / country, and the courts of that
        jurisdiction have exclusive jurisdiction over any dispute, without regard to conflict-of-laws rules.
      </p>

      <h2>14. General</h2>
      <p>
        If any provision is found unenforceable, the rest remains in force. Our failure to enforce a provision
        is not a waiver of it. These Terms, together with the Privacy Policy and the Earnings Disclaimer, are
        the entire agreement between us regarding Create&Scale.
      </p>

      <h2>15. Contact</h2>
      <p>Questions about these Terms: EDIT: your support email address.</p>
    </LegalLayout>
  );
}
