import type { ReactNode } from "react";
import Link from "next/link";
import { FaqSection } from "./figma-sections";
import { isWaitlistMode } from "@/config/site-mode";

export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <>
      <section className="legal-design-hero">
        <h1>Legal &amp; Policies</h1>
        <p>Information about your rights, privacy, and use of BONDE</p>
      </section>
      <div className="legal-columns">
        <nav className="policy-nav" aria-label="Policies">
          <Link
            href="/privacy"
            aria-current={title === "Privacy Policy" ? "page" : undefined}
          >
            Privacy Policy
          </Link>
          <Link
            href="/terms"
            aria-current={title === "Terms of Service" ? "page" : undefined}
          >
            Terms of Service
          </Link>
          <Link
            href="/ai-policy"
            aria-current={title === "AI Usage Policy" ? "page" : undefined}
          >
            AI Usage Policy
          </Link>
        </nav>
        <article className="legal-article" aria-labelledby="policy-title">
          <h2 id="policy-title">{title}</h2>
          <p className="legal-updated">Last updated: {updated}</p>
          <div className="legal-prose">{children}</div>
        </article>
      </div>
      {!isWaitlistMode() && <FaqSection />}
    </>
  );
}
