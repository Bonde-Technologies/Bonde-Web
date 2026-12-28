import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/contact/contact-form";
import { InformationHero } from "@/components/marketing/information-page";
import {
  InstagramIcon,
  LinkedInIcon,
  XIcon,
} from "@/components/marketing/social-icons";
import { siteConfig } from "@/config/site";
import { contactTopics } from "@/config/pre-release-content";
import { isWaitlistMode } from "@/config/site-mode";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact the Bonde team about support, the pre-release experience or working together.",
  alternates: { canonical: "/contact" },
};
export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ topic?: string | string[] }>;
}) {
  const params = await searchParams;
  const topic =
    typeof params.topic === "string" &&
    Object.hasOwn(contactTopics, params.topic)
      ? (params.topic as keyof typeof contactTopics)
      : undefined;
  const subject = topic ? contactTopics[topic] : "";
  return (
    <>
      <InformationHero
        eyebrow="CONTACT / SUPPORT"
        title="Let’s talk."
        description="Questions, feedback or an introduction? Get in touch with the Bonde team."
      />
      <section className="information-content contact-layout">
        <div id="contact-form" className="contact-surface">
          <h2>{subject || "Send us a message"}</h2>
          <p>
            Leave your contact details and a message so the team can respond.
          </p>
          <ContactForm key={subject} initialSubject={subject} />
        </div>
        <aside className="contact-aside">
          <div className="information-card">
            <h2>Prefer email?</h2>
            <p>
              <a href={`mailto:${siteConfig.supportEmail}`}>
                {siteConfig.supportEmail}
              </a>
            </p>
          </div>
          <div className="information-card">
            <h2>A helpful starting point</h2>
            <p>
              {!isWaitlistMode() && (
                <>
                  <Link href="/guides">Read the guides</Link> or{" "}
                </>
              )}
              <Link href="/security">learn about security and control</Link>.
              For AI assistance,{" "}
              <Link href="/ai-policy">read the AI Usage Policy</Link>.
            </p>
            <p>
              For account issues, describe what happened without including
              passcodes or verification codes.
            </p>
          </div>
          <div className="information-card">
            <h2>Follow along</h2>
            <div className="footer-socials">
              {[
                {
                  name: "X (Twitter)",
                  href: siteConfig.links.twitter,
                  Icon: XIcon,
                },
                {
                  name: "Instagram",
                  href: siteConfig.links.instagram,
                  Icon: InstagramIcon,
                },
                {
                  name: "LinkedIn",
                  href: siteConfig.links.linkedin,
                  Icon: LinkedInIcon,
                },
              ].map(({ name, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  aria-label={name}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </aside>
      </section>
    </>
  );
}
