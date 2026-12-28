import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/marketing/legal-page";
export const metadata: Metadata = {
  title: "AI Usage Policy",
  description:
    "Pre-release information about AI assistance, your decisions and supported actions in Bonde.",
};
export default function AiPolicyPage() {
  return (
    <LegalPage title="AI Usage Policy" updated="28 December 2026">
      <p>
        This page explains the role of AI assistance in the Bonde experience.
        Bonde is currently pre-release. The public website provides information
        and a waitlist; it does not execute purchases or connect bank accounts.
      </p>
      <h2>Your decisions and approval</h2>
      <p>
        AI assistance is intended to help turn your instructions into a proposed
        next step. Review the description, merchant, amount and any other
        relevant details before deciding whether to continue. Available services
        and approval steps are shown in the app.
      </p>
      <h2>Accuracy and limitations</h2>
      <p>
        AI-generated suggestions and insights can be incomplete or incorrect.
        Check important details yourself. As described in the Terms of Service,
        AI insights are for information and do not constitute financial advice;
        you remain responsible for your financial decisions.
      </p>
      <h2>Supported services</h2>
      <p>
        Illustrations on the website show the intended experience. They do not
        establish that every merchant, service, automation or integration is
        available. Do not assume a payment or order has completed until the app
        provides its status.
      </p>
      <h2>Information you provide</h2>
      <p>
        Provide only information relevant to your request. Do not enter
        passwords, passcodes or verification codes into an AI message. Follow
        the dedicated app steps when identity or banking information is needed.
        The <Link href="/privacy">Privacy Policy</Link> describes information
        handling.
      </p>
      <h2>Acceptable use</h2>
      <p>
        Use assistance lawfully and consistently with the{" "}
        <Link href="/terms">Terms of Service</Link>. Do not use it for
        fraudulent or harmful requests or to access another person’s account.
      </p>
      <h2>Questions</h2>
      <p>
        If an instruction, suggestion or result is unclear, stop and review it
        before taking another action. You can{" "}
        <Link href="/contact?topic=ai#contact-form">
          contact the team about AI assistance
        </Link>
        .
      </p>
    </LegalPage>
  );
}
