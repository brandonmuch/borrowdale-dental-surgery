import Image from 'next/image';
import { BlurText } from '@/components/ui/BlurText';
import { ParallaxImage } from '@/components/ui/ParallaxImage';
import { openingHours, practice } from '@/components/content';

export const metadata = {
  title: 'Contact and Appointments',
  description: 'Contact Borrowdale Dental Surgery at Samy Levy Village in Borrowdale, Harare.',
};

export default function ContactPage() {
  return (
    <div className="contact-page">
      <section className="contact-hero">
        <ParallaxImage
          className="contact-hero__background"
          src="/images/practice-environment.jpeg"
          alt=""
          strength={82}
          objectPosition="center 46%"
        />
        <div className="contact-hero__shade" aria-hidden="true" />
        <div className="site-container contact-hero__inner">
          <h1><BlurText text="Contact the practice" delay={70} /></h1>
          <p>Find Borrowdale Dental Surgery at Samy Levy Village in Borrowdale, Harare.</p>
        </div>
      </section>

      <section className="contact-details-section">
        <div className="site-container contact-details-grid">
          <div className="contact-map">
            <iframe
              title="Map to Borrowdale Dental Surgery at Samy Levy Village"
              src="https://maps.google.com/maps?q=Samy%20Levy%20Village%20Food%20Lovers%20Market%20Borrowdale%20Harare%20Zimbabwe&output=embed"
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
              View Samy Levy Village map
            </a>
          </div>

          <div className="contact-info-card">
            <h2><BlurText text="Borrowdale Dental Surgery" delay={65} /></h2>
            <p>
              <strong>Address</strong>
              <br />
              {practice.address}
            </p>
            <p>
              <strong>Telephone</strong>
              <br />
              <a href={practice.phoneHref}>{practice.phoneDisplay}</a>
              {practice.additionalPhones.map((phone) => (
                <span className="contact-info-card__line" key={phone.href}>
                  <a href={phone.href}>{phone.display}</a>
                </span>
              ))}
            </p>
            <p>
              <strong>WhatsApp appointments</strong>
              <br />
              <a href={practice.whatsappHref} target="_blank" rel="noreferrer">
                {practice.whatsappDisplay}
              </a>
            </p>
            <p>
              <strong>Emergency dental care</strong>
              <br />
              <a href={practice.emergencyWhatsappHref} target="_blank" rel="noreferrer">
                {practice.emergencyWhatsappDisplay} (WhatsApp)
              </a>
            </p>
            <p>
              <strong>Email</strong>
              <br />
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
          <form
            className="contact-form"
            action={'mailto:' + practice.email}
            method="post"
            encType="text/plain"
          >
            <h2><BlurText text="Contact us" delay={65} /></h2>
            <div className="contact-form__fields">
              <label>
                <span>First name *</span>
                <input
                  type="text"
                  name="First name"
                  placeholder="First name"
                  autoComplete="given-name"
                  required
                />
              </label>
              <label>
                <span>Last name *</span>
                <input
                  type="text"
                  name="Last name"
                  placeholder="Last name"
                  autoComplete="family-name"
                  required
                />
              </label>
              <label className="contact-form__label--full">
                <span>Email *</span>
                <input
                  type="email"
                  name="Email"
                  placeholder="Email"
                  autoComplete="email"
                  required
                />
              </label>
              <label className="contact-form__label--full">
                <span>Message *</span>
                <textarea name="Message" placeholder="Message" rows={5} required />
              </label>
            </div>
            <button className="site-button contact-form__submit" type="submit">
              Submit
            </button>
          </form>

          <div className="contact-image">
            <div className="contact-image__portrait">
              <Image
                src="/images/patient-experience.jpeg"
                alt="Patient speaking with a dental professional during a visit"
                width={720}
                height={920}
                sizes="(max-width: 760px) 85vw, 36vw"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="contact-location-band" aria-label="Borrowdale Dental Surgery">
        <ParallaxImage
          className="contact-location-band__parallax"
          src="/images/clinic-environment.jpeg"
          alt=""
          strength={76}
          objectPosition="center"
        />
      </section>
    </div>
  );
}
