import Link from 'next/link';
import { openingHours, practice } from '@/components/content';

const FOOTER_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/about' },
  { label: 'Medical Aid', href: '/medical-aid' },
  { label: 'Contact', href: '/contact' },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="site-footer__main">
          <div className="site-footer__details">
            <div className="site-footer__contact">
              <h2>Contact us</h2>
              <address>
                {practice.address}
                <br />
                <br />
                <a href={practice.phoneHref}>{practice.phoneDisplay}</a>
                <br />
                <a href={practice.whatsappHref} target="_blank" rel="noreferrer">
                  {practice.whatsappDisplay}
                </a>
                <br />
                <a href={'mailto:' + practice.email}>{practice.email}</a>
              </address>
              <a
                className="site-footer__map-link"
                href={practice.mapHref}
                target="_blank"
                rel="noreferrer"
              >
                Find us at Sam Levy’s Village
              </a>
            </div>

            <div className="site-footer__hours">
              <h2>Opening hours</h2>
              <ul>
                {openingHours.map((item) => (
                  <li key={item.day}>
                    {item.day}: {item.hours}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <nav className="site-footer__links" aria-label="Footer navigation">
            {FOOTER_LINKS.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <p className="site-footer__copyright">©2026 Borrowdale Dental Surgery</p>
      </div>

      <div className="site-footer__brand-band">
        <div className="site-container">
          <Link href="/" className="site-footer__logo" aria-label="Borrowdale Dental Surgery home">
            Borrowdale Dental Surgery
          </Link>
        </div>
      </div>
    </footer>
  );
}
