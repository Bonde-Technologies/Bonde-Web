import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { isWaitlistMode } from "@/config/site-mode";
import {
  InformationPage,
  InformationActions,
} from "@/components/marketing/information-page";
export const metadata: Metadata = {
  title: "What’s new",
  description: "Bonde pre-release availability and launch updates.",
};
export default function UpdatesPage() {
  if (isWaitlistMode()) redirect("/#waitlist");
  return (
    <InformationPage
      eyebrow="WHAT’S NEW"
      title="The next chapter is coming."
      description="Bonde is currently pre-release. This is where product and availability updates will appear."
    >
      <div className="information-callout">
        <span className="information-status">PRE-RELEASE</span>
        <h2>Stay in the loop</h2>
        <p>
          The public website is currently focused on information and the
          waitlist. App-store availability, release dates and any subscription
          plans have not been announced here.
        </p>
        <p>
          Join the waitlist for launch updates. For questions about the
          experience, <Link href="/contact">contact the team</Link>.
        </p>
        <InformationActions />
      </div>
    </InformationPage>
  );
}
