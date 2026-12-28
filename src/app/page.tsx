import type { Metadata } from "next";
import { LandingPage } from "@/components/marketing/landing-page";
import { WaitlistPage } from "@/components/waitlist/waitlist-page";
import { getSiteMode } from "@/config/site-mode";

export const metadata: Metadata = {
  title:
    getSiteMode() === "waitlist"
      ? "Join the Bonde waitlist"
      : "The AI Wallet Protects Your Money",
  alternates: { canonical: "/" },
};

/**
 * The home route renders differently depending on `NEXT_PUBLIC_SITE_MODE`:
 * the pre-launch waitlist (default) or the full marketing landing page.
 */
export default function HomePage() {
  return getSiteMode() === "landing" ? <LandingPage /> : <WaitlistPage />;
}
