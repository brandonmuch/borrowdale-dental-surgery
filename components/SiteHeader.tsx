'use client';

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { practice } from "@/components/content";

const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Medical Aid", href: "/medical-aid" },
  { label: "Contact", href: "/contact" }
];

const desktopLinks = links;

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>('button, a[href]')?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;
      const items = Array.from(panelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'));
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus();
    };
  }, [open]);

  useEffect(() => setOpen(false), [pathname]);

  const closeMenu = () => setOpen(false);

  return (
    <>
      <header className="header-shell">
        <div className="header-bar">
          <Link href="/" className="brand-name" aria-label="Borrowdale Dental Surgery home" onClick={closeMenu}>
            <Image
              src="/images/borrowdale-white-text-300x84.png"
              alt="Borrowdale Dental Surgery"
              width={180}
              height={50}
              priority
              className="site-logo site-logo--header"
            />
          </Link>

          <nav className="desktop-nav" aria-label="Main navigation">
            {desktopLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <a className="header-booking" href={practice.whatsappHref} target="_blank" rel="noreferrer">
            WhatsApp appointments
          </a>

          <button
            ref={toggleRef}
            className="menu-toggle"
            type="button"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="borrowdale-menu"
            onClick={() => setOpen((current) => !current)}
          >
            <span>{open ? "Close" : "Menu"}</span>
            <span className="menu-toggle-icon" aria-hidden="true"><i /><i /></span>
          </button>
        </div>
      </header>

      {open && (
        <div className="menu-overlay is-open" id="borrowdale-menu">
          <button className="menu-backdrop" type="button" onClick={closeMenu} aria-label="Close navigation menu" />
          <section ref={panelRef} className="menu-panel" role="dialog" aria-modal="true" aria-label="Site navigation">
            <div className="menu-visual">
              <Image src="/images/clinic-environment.jpeg" alt="" fill sizes="(max-width: 850px) 100vw, 48vw" />
              <div className="menu-visual-shade" />
              <div className="menu-visual-copy">
                <h2>Care that puts you first.</h2>
              </div>
            </div>
            <div className="menu-content">
              <div className="menu-topline">
                <button className="menu-close" type="button" onClick={closeMenu} aria-label="Close menu">
                  <span>Close</span><i aria-hidden="true" />
                </button>
              </div>
              <nav className="menu-links" aria-label="Full navigation">
                {links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={pathname === link.href ? "page" : undefined}
                    onClick={closeMenu}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
              <a className="menu-cta" href={practice.whatsappHref} target="_blank" rel="noreferrer" onClick={closeMenu}>
                WhatsApp appointments
              </a>
              <div className="menu-contact">
                <a href={practice.phoneHref}>{practice.phoneDisplay}</a>
                <a href={`mailto:${practice.email}`}>{practice.email}</a>
              </div>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
