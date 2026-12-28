import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { isWaitlistMode } from "@/config/site-mode";
import {
  InformationPage,
  InformationCard,
  InformationActions,
} from "@/components/marketing/information-page";
export const metadata: Metadata = {
  title: "About Bonde",
  description:
    "Get to know the pre-release Bonde wallet and its approach to AI assistance, virtual cards and spending control.",
};
export default function AboutPage() {
  if (isWaitlistMode()) redirect("/#waitlist");
  return (
    <InformationPage
      eyebrow="ABOUT BONDE"
      title="Your money. Your decisions."
      description="Bonde brings AI assistance, cards with purpose and spending control into one experience. We’re preparing for launch."
    >
      <div className="information-grid">
        <InformationCard title="Assistance, with your approval">
          <p>
            Describe what you need and review the details before deciding how to
            continue. The experience is designed around your choices.
          </p>
          <Link href="/#ai">Explore Bonde AI</Link>
        </InformationCard>
        <InformationCard title="Cards with purpose">
          <p>
            Explore card types designed for different spending needs, from
            everyday payments to specific merchants, categories and budgets.
          </p>
          <Link href="/#cards-title">Explore the cards</Link>
        </InformationCard>
        <InformationCard title="A clearer view of spending">
          <p>
            The app brings balances, spending limits, approvals and activity
            into a shared place so you can review what happens next.
          </p>
          <Link href="/guides">Read the getting-started guide</Link>
        </InformationCard>
      </div>
      <div className="information-callout">
        <h2>Be part of what’s next</h2>
        <p>
          Bonde is pre-release. Join the waitlist to hear about availability, or
          contact the team with your questions.
        </p>
        <InformationActions />
      </div>
    </InformationPage>
  );
}
