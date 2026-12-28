import Link from "next/link";
import { InformationHero } from "@/components/marketing/information-page";
import { isWaitlistMode } from "@/config/site-mode";
export default function NotFound() {
  return (
    <>
      <InformationHero
        eyebrow="404"
        title="Let’s get you back on track."
        description="The page you’re looking for isn’t available at this address."
      />
      <section className="information-content not-found-actions">
        <Link className="design-button" href="/">
          {isWaitlistMode() ? "Back to the waitlist" : "Back to home"}
        </Link>
        <Link className="design-secondary-button" href="/contact">
          Get help
        </Link>
      </section>
    </>
  );
}
