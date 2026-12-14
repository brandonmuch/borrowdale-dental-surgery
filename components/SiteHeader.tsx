'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { practice } from "@/components/content";

const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Medical Aid", href: "/medical-aid" },
  { label: "Contact", href: "/contact" }
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="header-shell">
      <div className="header-bar">
        <Link href="/" className="brand-lockup" aria-label="Borrowdale Dental Surgery home">
          <span className="brand-lockup__name">Borrowdale</span>
          <span className="brand-lockup__descriptor">Dental Surgery</span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <a className="button header-booking" href={practice.whatsappHref} target="_blank" rel="noreferrer">
          WhatsApp appointments
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="menu-toggle__lines" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>
      </div>

      {open && (
        <div className="mobile-menu" id="mobile-navigation">
          <div className="mobile-menu__top">
            <Link href="/" className="brand-lockup brand-lockup--inverse" onClick={() => setOpen(false)}>
              <span className="brand-lockup__name">Borrowdale</span>
              <span className="brand-lockup__descriptor">Dental Surgery</span>
            </Link>
            <button className="mobile-menu__close" type="button" onClick={() => setOpen(false)} aria-label="Close menu">
              <span aria-hidden="true">×</span>
            </button>
          </div>
          <nav className="mobile-menu__links" aria-label="Mobile navigation">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <a className="mobile-menu__booking" href={practice.whatsappHref} target="_blank" rel="noreferrer">
            WhatsApp for appointments and urgent enquiries
          </a>
          <div className="mobile-menu__contact">
            <a href={practice.phoneHref}>{practice.phoneDisplay}</a>
            <a href={`mailto:${practice.email}`}>{practice.email}</a>
          </div>
        </div>
      )}
    </header>
  );
}
