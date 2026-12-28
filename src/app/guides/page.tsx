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
  title: "Guides",
  description:
    "Getting started with Bonde: waitlist, account setup and reviewing AI-assisted spending.",
};
export default function GuidesPage() {
  if (isWaitlistMode()) redirect("/#waitlist");
  return (
    <InformationPage
      eyebrow="GUIDES"
      title="A little guidance. More control."
      description="A starting point for understanding Bonde and preparing for the app."
    >
      <div className="information-grid">
        <InformationCard title="01 / Join the waitlist">
          <p>
            Use the separate waitlist to register your first name, last name,
            email and phone number. Joining does not create a funded wallet or
            begin a paid subscription.
          </p>
        </InformationCard>
        <InformationCard title="02 / Set up when available">
          <p>
            When the app becomes available to you, follow the in-app account,
            verification and security steps. Complete identity and banking
            details only through the appropriate app flow.
          </p>
        </InformationCard>
        <InformationCard title="03 / Review before continuing">
          <p>
            Read the proposed purchase, card or payment details and decide
            whether to continue. Manage your limits and check activity in the
            app.
          </p>
        </InformationCard>
      </div>
      <div className="information-callout">
        <h2>Find your next step</h2>
        <p>
          <Link href="/security">Understand security and control</Link>,{" "}
          <Link href="/ai-policy">read about AI assistance</Link>, or contact
          the team for help.
        </p>
        <InformationActions />
      </div>
    </InformationPage>
  );
}
