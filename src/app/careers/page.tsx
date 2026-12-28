import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { isWaitlistMode } from "@/config/site-mode";
import { InformationPage } from "@/components/marketing/information-page";
export const metadata: Metadata = {
  title: "Careers",
  description: "Contact Bonde about your interest in working with the team.",
};
export default function CareersPage() {
  if (isWaitlistMode()) redirect("/#waitlist");
  return (
    <InformationPage
      eyebrow="CAREERS"
      title="Help shape what comes next."
      description="Interested in working with Bonde? We’d like to hear what you could bring to the team."
    >
      <div className="information-callout">
        <h2>Start a conversation</h2>
        <p>
          This page does not list open positions. You can send an introduction
          through our contact form, including the kind of work you’re interested
          in and a link to your work if relevant.
        </p>
        <p>
          The form opens with a careers subject so your enquiry has the right
          context.
        </p>
        <Link
          className="design-button"
          href="/contact?topic=careers#contact-form"
        >
          Contact the team
        </Link>
      </div>
    </InformationPage>
  );
}
