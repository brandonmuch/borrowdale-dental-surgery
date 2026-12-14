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
            <a
              className="contact-map__link"
              href={practice.mapHref}
              target="_blank"
              rel="noreferrer"
            >
              Open Sam Levy’s Village map
            </a>
          </div>

          <div className="contact-info-card">
            <h1><BlurText text="Borrowdale Dental Surgery" delay={65} /></h1>
            <p>
              <strong>Address</strong><br />
              {practice.address}
            </p>
            <p>
              <strong>Telephone</strong><br />
              <a href={practice.phoneHref}>{practice.phoneDisplay}</a>
            </p>
            <p>
              <strong>WhatsApp</strong><br />
              <a href={practice.whatsappHref} target="_blank" rel="noreferrer">{practice.whatsappDisplay}</a>
            </p>
            <p>
              <strong>Email</strong><br />
              <a href={'mailto:' + practice.email}>{practice.email}</a>
            </p>
            <div className="contact-info-card__hours">
              <strong>Opening hours</strong>
              {openingHours.map((item) => (
                <span key={item.day}>{item.day}: {item.hours}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="contact-form-section">
        <div className="site-container contact-form-grid">
          <div className="contact-form">
            <h2><BlurText text="Appointments and enquiries" delay={65} /></h2>
            <p>Appointments are recommended so the team can give your visit the time and attention it deserves.</p>
            <p>For urgent dental assistance, contact the practice directly. The team can advise on the next available steps.</p>
            <div className="contact-form__actions">
              <a className="site-button" href={practice.whatsappHref} target="_blank" rel="noreferrer">
                WhatsApp the practice
              </a>
              <a className="site-button site-button--outline" href={practice.phoneHref}>
                Call the practice
              </a>
            </div>
          </div>

          <div className="contact-image">
            <div className="contact-image__portrait">
              <Image
                src="/images/clinic-environment.jpeg"
                alt="Interior and patient environment at Borrowdale Dental Surgery"
                width={900}
                height={1100}
                sizes="(max-width: 760px) 85vw, 36vw"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="contact-location-band" aria-label="Borrowdale Dental Surgery at Sam Levy’s Village">
        <ParallaxImage
          className="contact-location-band__parallax"
          src="/images/practice-environment.jpeg"
          alt=""
          strength={76}
          objectPosition="center"
        />
      </section>
    </div>
  );
}
