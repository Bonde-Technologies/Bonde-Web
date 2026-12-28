import Image from "next/image";
import Link from "next/link";
import { InstagramIcon, XIcon } from "@/components/marketing/social-icons";
import { siteConfig } from "@/config/site";
import { isWaitlistMode } from "@/config/site-mode";

export function SiteFooter() {
  const waitlist = isWaitlistMode();
  return (
    <footer className={`design-footer ${waitlist ? "support-footer" : ""}`}>
      <div className="footer-grid">
        <div className="footer-brand">
          <Link href="/" aria-label="Bonde home">
            <Image src="/bonde-logo.png" width={200} height={63} alt="Bonde" />
          </Link>
          <p>
            AI-powered money management,
            <br />
            on your own terms
          </p>
          <div className="footer-socials">
            <a
              href={siteConfig.links.twitter}
              aria-label="X (Twitter)"
              target="_blank"
              rel="noopener noreferrer"
            >
              <XIcon />
            </a>
            <span
              aria-label="Facebook, coming soon"
              role="img"
              title="Facebook — coming soon"
            >
              <b aria-hidden="true">f</b>
            </span>
            <a
              href={siteConfig.links.instagram}
              aria-label="Instagram"
              target="_blank"
              rel="noopener noreferrer"
            >
              <InstagramIcon />
            </a>
          </div>
        </div>
        {!waitlist && (
          <nav aria-label="Explore">
            <h2>Explore</h2>
            <Link href="/#how-it-works">How it works</Link>
            <Link href="/#features">Features</Link>
            <Link href="/#faq">FAQs</Link>
          </nav>
        )}
        <nav aria-label="Company and Support">
          <h2>Company &amp; Support</h2>
          {!waitlist && <Link href="/about">About BONDE</Link>}
          <Link href="/contact">Contact / support</Link>
          {!waitlist && (
            <>
              <span title="Coming soon">Guides</span>
              <span title="Coming soon">What’s new</span>
            </>
          )}
        </nav>
        <nav aria-label="Legal">
          <h2>Legal</h2>
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms of service</Link>
          {!waitlist && (
            <>
              <span title="Coming soon">Careers</span>
              <span title="Coming soon">Security</span>
            </>
          )}
        </nav>
      </div>
      <p className="footer-copyright">
        © {new Date().getFullYear()} {siteConfig.legalName}. All rights
        reserved.
      </p>
    </footer>
  );
}
