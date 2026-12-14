import Image from 'next/image';
import { BlurText } from '@/components/ui/BlurText';
import { ParallaxImage } from '@/components/ui/ParallaxImage';
import { openingHours, practice } from '@/components/content';

export const metadata = {
  title: 'Contact and Appointments',
  description: 'Contact Borrowdale Dental Surgery at Sam Levy’s Village in Borrowdale, Harare.',
};

export default function ContactPage() {
  return (
    <div className="contact-page">
      <section className="home-hero home-hero--original">
        <ParallaxImage className="home-hero__background" src="/images/practice-environment.jpeg" alt="" priority strength={80} objectPosition="center 45%" />
        <div className="home-hero__overlay" aria-hidden="true" />
        <div className="site-container home-hero__layout">
          <div className="home-hero__copy">
            <h1><BlurText text="Let’s get your visit underway." delay={70} /></h1>
            <h2>Find us at Sam Levy’s Village in Borrowdale, Harare.</h2>
            <p className="home-hero__tagline">For appointments or urgent dental assistance, contact the practice directly by WhatsApp or telephone.</p>
            <div className="home-hero__actions">
              <a className="site-button" href={practice.whatsappHref} target="_blank" rel="noreferrer">WhatsApp the practice</a>
              <a className="site-button site-button--outline" href={practice.phoneHref}>Call the practice</a>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-details-section">
        <div className="site-container contact-details-grid">
          <div className="contact-map">
            <iframe
              title="Map to Borrowdale Dental Surgery at Sam Levy’s Village"
              src="https://maps.google.com/maps?q=Sam%20Levy's%20Village%20Borrowdale%20Harare%20Zimbabwe&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <a className="contact-map__link" href={practice.mapHref} target="_blank" rel="noreferrer">Open Sam Levy’s Village map</a>
          </div>
          <div className="contact-info-card">
            <h1><BlurText text="Borrowdale Dental Surgery" delay={65} /></h1>
            <p><strong>Address</strong><br />{practice.address}</p>
            <p><strong>Telephone</strong><br /><a href={practice.phoneHref}>{practice.phoneDisplay}</a></p>
            <p><strong>WhatsApp</strong><br /><a href={practice.whatsappHref} target="_blank" rel="noreferrer">{practice.whatsappDisplay}</a></p>
            <p><strong>Email</strong><br /><a href={'mailto:' + practice.email}>{practice.email}</a></p>
            <div className="contact-info-card__hours">
              <strong>Opening hours</strong>
              {openingHours.map((item) => <span key={item.day}>{item.day}: {item.hours}</span>)}
            </div>
          </div>
        </div>
      </section>

      <section className="contact-form-section">
        <div className="site-container contact-form-grid">
          <div className="contact-form">
            <h2>Appointments and enquiries</h2>
            <p>Appointments are recommended so the team can give your visit the time and attention it deserves.</p>
            <p>For urgent dental assistance, contact the practice directly. The team can advise on the next available steps.</p>
            <div className="home-hero__actions">
              <a className="site-button" href={practice.whatsappHref} target="_blank" rel="noreferrer">Message on WhatsApp</a>
              <a className="site-button site-button--outline" href={'mailto:' + practice.email}>Send an email</a>
            </div>
          </div>
          <div className="contact-image">
            <div className="contact-image__portrait">
              <Image src="/images/patient-experience.jpeg" alt="Patient receiving attentive care" width={900} height={1100} sizes="(max-width: 760px) 85vw, 36vw" />
            </div>
          </div>
        </div>
      </section>

      <section className="contact-location-band" aria-label="Borrowdale Dental Surgery">
        <ParallaxImage className="contact-location-band__parallax" src="/images/clinic-environment.jpeg" alt="" strength={76} objectPosition="center" />
      </section>
    </div>
  );
}
