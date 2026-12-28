import type { ReactNode } from "react";
import Link from "next/link";
import { Eyebrow, Acquisition } from "./figma-sections";

export function InformationHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="information-hero">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1>{title}</h1>
      <p>{description}</p>
    </section>
  );
}
export function InformationPage({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <>
      <InformationHero
        eyebrow={eyebrow}
        title={title}
        description={description}
      />
      <section className="information-content">{children}</section>
    </>
  );
}
export function InformationCard({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <article className="information-card">
      <h2>{title}</h2>
      {children}
    </article>
  );
}
export function InformationActions() {
  return (
    <div className="information-actions">
      <Acquisition />
      <Link className="design-secondary-button" href="/contact">
        Contact the team
      </Link>
    </div>
  );
}
