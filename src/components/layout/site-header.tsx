"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { isWaitlistMode } from "@/config/site-mode";
import { WISHLIST_URL } from "@/components/marketing/figma-sections";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const waitlist = isWaitlistMode();
  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        button.current?.focus();
      }
    };
    const media = matchMedia("(min-width: 768px)");
    const resize = () => {
      if (media.matches) setOpen(false);
    };
    document.addEventListener("keydown", close);
    media.addEventListener("change", resize);
    return () => {
      document.removeEventListener("keydown", close);
      media.removeEventListener("change", resize);
    };
  }, [open]);
  const links = waitlist
    ? []
    : [
        { label: "How it works", href: "/#how-it-works" },
        { label: "features", href: "/#features" },
        { label: "FAQ", href: "/#faq" },
      ];
  return (
    <header
      className={`design-header ${waitlist ? "wishlist-support-header" : ""}`}
    >
      <Link href="/" aria-label="Bonde home">
        <Image
          src="/bonde-logo.png"
          alt="Bonde"
          width={200}
          height={63}
          priority
        />
      </Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        {links.map((link) => (
          <Link key={link.href} href={link.href}>
            {link.label}
          </Link>
        ))}
      </nav>
      <a
        className="design-button header-cta"
        href={waitlist ? "/#waitlist" : WISHLIST_URL}
      >
        {waitlist ? "Join the waitlist" : "Get started"}
      </a>
      {!waitlist && (
        <button
          ref={button}
          className="mobile-nav-toggle"
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? (
            <X aria-hidden="true" size={20} />
          ) : (
            <Menu aria-hidden="true" size={20} />
          )}
        </button>
      )}
      {open && (
        <nav
          id="mobile-navigation"
          className="mobile-navigation"
          aria-label="Mobile navigation"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <a href={WISHLIST_URL}>Join the waitlist</a>
        </nav>
      )}
    </header>
  );
}
