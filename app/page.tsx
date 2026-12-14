import Image from "next/image";
import Link from "next/link";
import { services, medicalAids, practice } from "@/components/content";
import { BookingCTA } from "@/components/BookingCTA";

export default function HomePage() {
  return (
    <>
      <section className="home-hero">
        <Image className="home-hero__image" src="/images/home-hero.jpeg" alt="Dental clinician speaking with a patient during a consultation" fill priority sizes="100vw" />
        <div className="home-hero__shade" />
        <div className="home-hero__content container--wide">
          <div className="home-hero__copy">
            <h1>A healthier smile begins with feeling heard.</h1>
            <p>Thoughtful dental care, clear guidance and a team that takes the time to understand you. Visit us at Sam Levy's Village in Borrowdale.</p>
            <div className="hero-actions">
              <a className="button" href={practice.whatsappHref} target="_blank" rel="noreferrer">Book an appointment</a>
              <Link className="text-link text-link--light" href="/services">Explore dental services</Link>
            </div>
          </div>
          <div className="home-hero__location">
            <span>Borrowdale, Harare</span>
            <span>Sam Levy's Village</span>
          </div>
        </div>
        <div className="home-hero__bottom">
          <span>Care that makes room for you</span>
          <span>Monday to Saturday appointments</span>
        </div>
      </section>

      <section className="home-intro section section--dark">
        <div className="container--wide home-intro__grid">
          <div className="home-intro__copy reveal">
            <h2>Good dentistry is personal.</h2>
            <p className="home-intro__lead">The best care starts with a conversation.</p>
            <p>Whether you're here for a regular check-up or considering a more involved treatment, you deserve to understand what's happening and feel comfortable asking questions. We make space for that.</p>
            <Link className="text-link" href="/about">Get to know the practice</Link>
          </div>
          <div className="home-intro__visual reveal">
            <Image src="/images/about-practice.jpeg" alt="Dental clinicians collaborating in the practice" fill sizes="(max-width: 820px) 100vw, 52vw" />
            <div className="image-caption">A considered approach to every visit</div>
          </div>
        </div>
      </section>

      <section className="home-services section section--blue">
        <div className="container--wide">
          <div className="section-heading section-heading--split reveal">
            <div><h2>Care for every part of your smile.</h2></div>
            <p>From preventive appointments to restorative, orthodontic and cosmetic treatment, explore the services available at Borrowdale Dental Surgery.</p>
          </div>
          <div className="service-mosaic">
            {services.map((service, index) => (
              <Link className={index === 0 ? "service-tile service-tile--featured reveal" : "service-tile reveal"} href="/services" key={service.title}>
                <Image src={service.image} alt={service.alt} fill sizes={index === 0 ? "(max-width: 760px) 100vw, 60vw" : "(max-width: 760px) 100vw, 30vw"} />
                <span className="service-tile__shade" />
                <span className="service-tile__content">
                  <strong>{service.title}</strong>
                  <span>{service.summary}</span>
                  <span className="service-tile__link">Explore service</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="home-safety section section--dark">
        <div className="container--wide home-safety__grid">
          <div className="home-safety__visual reveal">
            <Image src="/images/clinic-environment.jpeg" alt="The clinical environment at Borrowdale Dental Surgery" fill sizes="(max-width: 820px) 100vw, 50vw" />
          </div>
          <div className="home-safety__copy reveal">
            <h2>Comfort matters. So does confidence in your care.</h2>
            <p>We want every patient to feel informed, respected and at ease. Patient safety is central to our clinical environment, with sterilisation practices guided by FDI universal standards.</p>
            <Link className="text-link" href="/about">Our approach to patient care</Link>
          </div>
        </div>
      </section>

      <section className="home-aid section section--blue">
        <div className="container--wide home-aid__layout">
          <div className="home-aid__copy reveal">
            <h2>Medical aid, without the guesswork.</h2>
            <p>We work with a range of medical aid schemes. For routine procedures authorised in advance, no shortfalls are expected. Some less common treatments may have a minimal shortfall.</p>
            <Link className="text-link" href="/medical-aid">Understand your medical aid options</Link>
          </div>
          <div className="home-aid__schemes reveal" aria-label="Medical aid schemes">
            {medicalAids.map((scheme) => <span key={scheme}>{scheme}</span>)}
          </div>
        </div>
      </section>

      <section className="section section--dark home-booking">
        <div className="container--wide">
          <BookingCTA title="Let's make time for your smile." copy="Appointments are recommended so we can give your visit the attention it deserves. For urgent dental assistance, contact the practice by WhatsApp." />
        </div>
      </section>
    </>
  );
}
