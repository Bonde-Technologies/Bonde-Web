import type { ReactNode } from "react";
import Link from "next/link";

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
          <span title="Policy content not yet available">AI Usage Policy</span>
        </nav>
        <article className="legal-article" aria-labelledby="policy-title">
          <h2 id="policy-title">{title}</h2>
          <p className="legal-updated">Last updated: {updated}</p>
          <div className="legal-prose">{children}</div>
        </article>
      </div>
    </>
  );
}
