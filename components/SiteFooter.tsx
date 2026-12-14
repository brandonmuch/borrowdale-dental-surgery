import Link from "next/link";
import { openingHours, practice } from "@/components/content";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Medical Aid", href: "/medical-aid" },
  { label: "Contact", href: "/contact" }
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <Link href="/" className="brand-lockup brand-lockup--inverse" aria-label="Borrowdale Dental Surgery home">
            <span className="brand-lockup__name">Borrowdale</span>
            <span className="brand-lockup__descriptor">Dental Surgery</span>
          </Link>
          <p>Personalised family dental care, delivered with attention, care and consideration.</p>
          <a className="footer-booking" href={practice.whatsappHref} target="_blank" rel="noreferrer">Make an appointment</a>
        </div>

        <div className="footer-column">
          <h2>Visit the practice</h2>
          <address>{practice.address}</address>
          <a className="footer-text-link" href={practice.mapHref} target="_blank" rel="noreferrer">View Sam Levy's Village map</a>
        </div>

        <div className="footer-column">
          <h2>Contact</h2>
          <a href={practice.phoneHref}>{practice.phoneDisplay}</a>
          <a href={practice.whatsappHref} target="_blank" rel="noreferrer">{practice.whatsappDisplay} on WhatsApp</a>
          <a href={`mailto:${practice.email}`}>{practice.email}</a>
        </div>

        <div className="footer-column">
          <h2>Opening hours</h2>
          <ul className="footer-hours">
            {openingHours.map((item) => (
              <li key={item.day}><span>{item.day}</span><span>{item.hours}</span></li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} Borrowdale Dental Surgery. All rights reserved.</p>
        <nav aria-label="Footer navigation">
          {footerLinks.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
        </nav>
      </div>
    </footer>
  );
}
