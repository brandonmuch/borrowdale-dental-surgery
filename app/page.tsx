import Image from "next/image";
import Link from "next/link";
import { services, medicalAids, practice } from "@/components/content";
import { ServiceCard } from "@/components/ServiceCard";
import { BookingCTA } from "@/components/BookingCTA";

export default function HomePage() {
  return (
    <>
      <section className="container hero">
        <div className="hero-copy reveal">
          <h1>Care for your smile. Care for you.</h1>
          <p>Personalised family dental care in the heart of Borrowdale. We take the time to understand your needs and make every visit feel considered, comfortable and clear.</p>
          <div className="hero-actions">
            <a className="button" href={practice.whatsappHref} target="_blank" rel="noreferrer">Book an appointment</a>
            <Link className="button button--outline" href="/services">Explore our services</Link>
          </div>
        </div>
        <div className="hero-image reveal">
          <Image src="/images/home-hero.jpeg" alt="Dental clinician consulting with a patient" fill priority sizes="(max-width: 820px) 100vw, 54vw" />
        </div>
      </section>

      <section className="trust-strip" aria-label="Practice highlights">
        <div className="container trust-strip__inner">
          <div className="trust-item">Personalised family dental care</div>
          <div className="trust-item">A collaborative clinician team</div>
          <div className="trust-item">Conveniently located at Sam Levy's Village</div>
        </div>
      </section>

      <section className="section">
        <div className="container intro-grid">
          <div className="intro-copy reveal">
            <h2>Dental care shaped around you.</h2>
            <p>Every patient deserves time, attention and a clear understanding of their treatment. Our integrated clinician team approach helps make your care more coordinated, comfortable and convenient.</p>
            <p>Whether you are visiting for a routine check-up or discussing a more involved treatment, we are here to listen and help you understand your options.</p>
            <Link className="text-link" href="/about">Get to know the practice</Link>
          </div>
          <div className="intro-image reveal">
            <Image src="/images/about-practice.jpeg" alt="Clinicians working together in a dental practice" fill sizes="(max-width: 820px) 100vw, 42vw" />
          </div>
        </div>
      </section>

      <section className="section section--blue">
        <div className="container">
          <div className="section-heading reveal">
            <h2>Care for every stage of your smile.</h2>
            <p>From preventive check-ups to restorative and cosmetic treatments, explore the dental services available at our practice.</p>
          </div>
          <div className="services-grid">
            {services.map((service) => (
              <ServiceCard key={service.title} title={service.title} summary={service.summary} image={service.image} alt={service.alt} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split-feature reveal">
            <div className="split-feature__image">
              <Image src="/images/clinic-environment.jpeg" alt="Interior environment of the dental practice" fill sizes="(max-width: 820px) 100vw, 50vw" />
            </div>
            <div className="split-feature__copy">
              <h2>A thoughtful approach to your care.</h2>
              <p>We believe good dental care is about more than treatment. It is about feeling informed, respected and comfortable at every step. Patient safety is central to our practice, with universal sterilisation standards guiding our clinical environment.</p>
              <Link className="text-link" href="/about">How we care for patients</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--blue">
        <div className="container">
          <div className="aid-panel reveal">
            <div>
              <h2>Medical aid made clearer.</h2>
              <p>We work with a range of medical aid schemes. Routine procedures authorised in advance are not expected to attract shortfalls. Some less common treatments may have a minimal shortfall.</p>
              <div style={{ marginTop: 24 }}>
                <Link className="button button--white" href="/medical-aid">View medical aid information</Link>
              </div>
            </div>
            <ul className="aid-list">
              {medicalAids.map((scheme) => <li key={scheme}>{scheme}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <BookingCTA title="Let's make time for your smile." copy="Appointments are recommended so we can give your visit the time and attention it deserves. For emergencies, contact the practice by WhatsApp." />
        </div>
      </section>
    </>
  );
}
