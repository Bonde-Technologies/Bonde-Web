import type { Metadata } from "next";
import Link from "next/link";
import {
  InformationPage,
  InformationCard,
} from "@/components/marketing/information-page";
export const metadata: Metadata = {
  title: "Security",
  description:
    "Practical guidance on access, approvals and contacting Bonde about a security concern.",
};
export default function SecurityPage() {
  return (
    <InformationPage
      eyebrow="SECURITY & CONTROL"
      title="Keep control at every step."
      description="Understand the app’s access and approval controls, and know where to ask for help."
    >
      <div className="information-grid">
        <InformationCard title="Protect access">
          <p>
            Use the app’s passcode and supported device biometrics. Keep your
            device locked and never share passcodes or verification codes.
          </p>
        </InformationCard>
        <InformationCard title="Review the details">
          <p>
            Check the merchant, amount and payment details before approving an
            action. Review card limits and activity, and use available card
            controls when your needs change.
          </p>
        </InformationCard>
        <InformationCard title="Get help safely">
          <p>
            Describe your concern without including passwords, verification
            codes, full card details or identity documents in a website message.
          </p>
          <Link href="/contact?topic=security#contact-form">
            Contact the team
          </Link>
        </InformationCard>
      </div>
      <div className="information-callout">
        <h2>Your information and AI assistance</h2>
        <p>
          <Link href="/privacy">Read the Privacy Policy</Link> for information
          handling, or <Link href="/ai-policy">read the AI Usage Policy</Link>{" "}
          for the role of assistance and approvals.
        </p>
      </div>
    </InformationPage>
  );
}
