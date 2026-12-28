"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  Bookmark,
  ShieldCheck,
  ShoppingCart,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { faqItems } from "@/config/pre-release-content";

export const WISHLIST_URL = "https://www.usebonde.com/#waitlist";
export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="design-eyebrow">
      <span aria-hidden="true" />
      {children}
    </p>
  );
}
export function Acquisition({ className = "" }: { className?: string }) {
  return (
    <a className={`design-button ${className}`} href={WISHLIST_URL}>
      Join the waitlist <ArrowRight size={16} aria-hidden="true" />
    </a>
  );
}
export function StoreActions() {
  const stores = [
    {
      name: "Google Play",
      url: siteConfig.links.playStore,
      art: "google-play",
    },
    { name: "App Store", url: siteConfig.links.appStore, art: "app-store" },
  ];
  return (
    <div className="store-actions">
      {stores.map((store) =>
        store.url ? (
          <a
            key={store.name}
            className="store-badge"
            href={store.url}
            rel="noopener noreferrer"
            target="_blank"
          >
            <Image
              src={`/design/${store.art}.webp`}
              width={188}
              height={54}
              alt={store.name}
            />
          </a>
        ) : (
          <span
            key={store.name}
            className="store-badge"
            aria-label={`${store.name}, coming soon`}
          >
            <Image
              src={`/design/${store.art}.webp`}
              width={188}
              height={54}
              alt={store.name}
            />
            <small>Coming soon</small>
          </span>
        ),
      )}
    </div>
  );
}
export function FigmaHero() {
  return (
    <section className="design-hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="meet-badge">
          <strong>Meet BONDE</strong>
          <span>A smarter way to manage your money</span>
        </p>
        <h1 id="hero-title">
          The AI Wallet
          <br />
          <span>Protects Your Money</span>
        </h1>
        <p className="hero-description">
          Let AI handle your finances, make secure payments, and manage your
          spending,
          <br className="desktop-break" /> while you stay in control of every
          decision
        </p>
        <StoreActions />
      </div>
      <picture className="hero-art">
        <source
          media="(max-width: 600px)"
          srcSet="/design/hero-art-mobile.webp"
        />
        <img
          src="/design/hero-art.webp"
          width="1420"
          height="448"
          alt="Bonde Home, AI assistant and virtual cards app previews"
          fetchPriority="high"
        />
      </picture>
    </section>
  );
}
const steps = [
  [
    "Tell us what you need",
    "Describe a purchase or spending goal. Your AI assistant turns intent into a clear plan.",
  ],
  [
    "Choose how to pay",
    "Choose an eligible virtual card or create one when available, then review the payment details",
  ],
  [
    "Purchase made safely",
    "Review the amount and merchant, approve the supported payment and check its status in the app",
  ],
];
export function RequestToDone() {
  return (
    <section
      id="how-it-works"
      className="design-section steps-section"
      aria-labelledby="steps-title"
    >
      <div className="section-intro">
        <div>
          <Eyebrow>SIMPLE 3-STEP SETUP</Eyebrow>
          <h2 id="steps-title">From Request to Done</h2>
        </div>
        <p>
          From first instruction to final payment, Bonde helps you get things
          done with less effort and more control
        </p>
      </div>
      <ol className="steps-grid">
        {steps.map(([title, description], i) => (
          <li key={title}>
            <span className="step-number" aria-hidden="true">
              <Image
                src={`/design/step-${i + 1}.png`}
                width={109}
                height={128}
                alt=""
                unoptimized
              />
            </span>
            <h3>{title}</h3>
            <p>{description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
export function WalletFeatures() {
  return (
    <section
      id="features"
      className="design-section features-section"
      aria-labelledby="features-title"
    >
      <Eyebrow>DESIGNED TO DO MORE</Eyebrow>
      <h2 id="features-title">More Than a Wallet</h2>
      <div className="feature-panels">
        <article className="feature-panel rules-panel">
          <span className="feature-label">01 / CARDS</span>
          <h3>Cards that follow your rules</h3>
          <p>
            Create virtual cards with specific spending rules, limits, and
            restrictions for different purposes, where supported
          </p>
          <Image
            className="rule-art"
            src="/design/rules-card.webp"
            width={375}
            height={229}
            alt="Illustrative time-locked virtual card"
          />
          <p className="feature-note">
            <ShieldCheck size={14} aria-hidden="true" />
            Monthly limit $2,500 · Online payments only
          </p>
        </article>
        <article className="feature-panel assistant-panel">
          <div>
            <span className="feature-label">02 / AI ASSISTANT</span>
            <h3>AI that gets things done</h3>
            <p>
              Describe what you need, review supported options and approve the
              next step
            </p>
          </div>
          <Image
            src="/design/assistant-feature.webp"
            width={340}
            height={483}
            alt="Illustrative Bonde AI concept preview"
          />
        </article>
        <article className="feature-panel">
          <span className="feature-label">03 / BUDGETING</span>
          <h3>Every naira, accounted for</h3>
          <p>
            Set a monthly spending limit, allocate budgets to your cards, and
            keep track of what you’ve spent and what remains
          </p>
          <Image
            className="wide-art"
            src="/design/budget.webp"
            width={546}
            height={91}
            alt="Illustrative monthly spending limit and remaining balance"
          />
        </article>
        <article className="feature-panel">
          <span className="feature-label">04 / CONTROL</span>
          <h3>You’re always in control</h3>
          <p>
            Set your rules, approve transactions and pause or manage your cards
            whenever you need it
          </p>
          <Image
            className="wide-art"
            src="/design/approval.webp"
            width={550}
            height={115}
            alt="Illustrative renewal approval. Decline and Approve are part of the preview image"
          />
        </article>
      </div>
      <p className="illustration-note">
        Illustrative app concepts and sample dollar amounts. Card controls depend
        on availability. Pictured automated-transfer tools are concepts, not
        available services.
      </p>
    </section>
  );
}
const offerings = [
  {
    title: "Standard Card",
    text: "A regular virtual card for everyday payments, giving you a simple and convenient way to spend from your wallet",
    art: "standard",
    label: "Standard",
  },
  {
    title: "Self-Destruct Card",
    text: "Create cards that automatically deactivate after a set number of uses, keeping your payments more controlled",
    art: "self-destruct",
    label: "Self-Destruct",
  },
  {
    title: "Merchant-Locked Card",
    text: "Restrict a card to a specific merchant so it can only be used where and how you want it to be used",
    art: "merchant-locked",
    label: "Merchant-Locked",
  },
  {
    title: "Time-Locked Card",
    text: "Set when your card becomes active and when it expires, so payments stay within your chosen timeframe",
    art: "time-locked",
    label: "Time-Locked",
  },
  {
    title: "Category-Locked Card",
    text: "Limit a card to selected spending categories, helping you keep purchases focused on what matters",
    art: "category-locked",
    label: "Category-Locked",
  },
  {
    title: "Budget-Locked Card",
    text: "Set a spending limit for each card and keep purchases within budget, with a clear view of what remains",
    art: "budget-locked",
    label: "Budget-Locked",
  },
];
export function PurposeCards() {
  const track = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () =>
      setEdges({
        start: el.scrollLeft < 2,
        end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2,
      });
    const observer = new ResizeObserver(update);
    observer.observe(el);
    update();
    return () => observer.disconnect();
  }, []);
  const move = (direction: number) => {
    const el = track.current;
    if (el)
      el.scrollBy({
        left:
          direction *
            (el.firstElementChild?.getBoundingClientRect().width ?? 360) +
          direction * (Number.parseFloat(getComputedStyle(el).columnGap) || 0),
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
  };
  return (
    <section
      className="design-section purpose-section"
      aria-labelledby="cards-title"
    >
      <div className="section-intro">
        <div>
          <Eyebrow>DESIGNED TO DO MORE</Eyebrow>
          <h2 id="cards-title">
            One Wallet.
            <br />
            Cards With Purpose
          </h2>
        </div>
        <div className="carousel-actions">
          <button
            type="button"
            aria-label="Previous cards"
            aria-controls="purpose-cards"
            disabled={edges.start}
            onClick={() => move(-1)}
          >
            <ArrowLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Next cards"
            aria-controls="purpose-cards"
            disabled={edges.end}
            onClick={() => move(1)}
          >
            <ArrowRight aria-hidden="true" />
          </button>
        </div>
      </div>
      <ul
        id="purpose-cards"
        ref={track}
        className="purpose-track"
        aria-label="Card types"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
            event.preventDefault();
            move(event.key === "ArrowRight" ? 1 : -1);
          } else if (event.key === "Home" || event.key === "End") {
            event.preventDefault();
            const el = track.current;
            el?.scrollTo({
              left: event.key === "Home" ? 0 : el.scrollWidth,
              behavior: "instant",
            });
          }
        }}
        onScroll={() => {
          const el = track.current;
          if (el)
            setEdges({
              start: el.scrollLeft < 2,
              end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2,
            });
        }}
      >
        {offerings.map((card) => (
          <li key={card.title} className="purpose-card">
            <Image
              src={`/design/${card.art}.webp`}
              width={629}
              height={360}
              unoptimized
              alt={`${card.label} card illustration`}
            />
            <h3>{card.title}</h3>
            <p>{card.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
export function AiSection() {
  const rows = [
    {
      icon: Bookmark,
      title: "Your subscription, with assistance",
      text: "Explore supported subscription and bill-payment options, review the details and choose whether to continue",
    },
    {
      icon: Bell,
      title: "Review what happens next",
      text: "Review available service orders and payment details before deciding what to do next. Stay in control of supported actions",
    },
    {
      icon: ShoppingCart,
      title: "Tell Bonde what to buy",
      text: "Describe what you need, compare supported merchant options and review the details before approving the next step",
    },
  ];
  return (
    <section
      id="ai"
      className="design-section ai-section"
      aria-labelledby="ai-title"
    >
      <div>
        <Eyebrow>YOUR AI WALLET</Eyebrow>
        <h2 id="ai-title">
          Beyond Manual
          <br />
          Payment
        </h2>
        <ul>
          {rows.map((row) => (
            <li key={row.title}>
              <span>
                <row.icon size={22} aria-hidden="true" />
              </span>
              <div>
                <h3>{row.title}</h3>
                <p>{row.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <figure className="ai-illustration">
        <Image
          src="/design/ai-phone.webp"
          width={525}
          height={965}
          alt="Illustrative Bonde AI concept, with some planned features"
        />
        <figcaption className="illustration-note">
          Concept preview: automated transfers, flight booking and price watching
          are illustrative ideas, not available services. Supported assistance is
          shown in the app.
        </figcaption>
      </figure>
    </section>
  );
}
export function FaqSection() {
  return (
    <section
      id="faq"
      className="design-section faq-section"
      aria-labelledby="faq-title"
    >
      <div>
        <Eyebrow>GOOD QUESTIONS. CLEAR ANSWERS.</Eyebrow>
        <h2 id="faq-title">
          A few things
          <br />
          worth knowing.
        </h2>
        <p>
          Still have a question? Our team is here to help you find your way.
        </p>
        <Link className="design-button" href="/contact">
          Let’s talk
        </Link>
      </div>
      <div className="faq-questions">
        {faqItems.map((item, i) => (
          <details key={item.question} open={i === 0}>
            <summary>
              {item.question}
              <span aria-hidden="true" className="faq-indicator" />
            </summary>
            <div>
              <p>
                {item.answer}
                {i === 3 && (
                  <>
                    {" "}
                    <Link href="/security">Security and control</Link>.
                  </>
                )}
              </p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
export function ClosingCta() {
  return (
    <section className="closing-section" aria-labelledby="closing-title">
      <div className="closing-panel">
        <div>
          <Eyebrow>MAKE ROOM FOR WHAT’S NEXT.</Eyebrow>
          <h2 id="closing-title">
            Your finances, in your hand.
            <br />
            Your future, on your terms.
          </h2>
          <StoreActions />
          <Acquisition />
        </div>
        <picture className="closing-art">
          <source
            media="(max-width: 767px)"
            srcSet="/design/cta-phone-mobile.webp"
          />
          <img
            src="/design/cta-phone-cutout.webp"
            width={550}
            height={447}
            alt="Bonde Home app preview"
          />
        </picture>
      </div>
    </section>
  );
}
