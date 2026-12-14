import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BookingCTA } from "@/components/BookingCTA";

export const metadata: Metadata = {
  title: "About the Practice",
  description: "Learn about Borrowdale Dental Surgery's personalised approach to family dental care and patient safety."
};

export default function AboutPage() {
  return (
    <>
      <section className="page-hero-bleed">
        <Image className="page-hero-bleed__image" src="/images/about-practice.jpeg" alt="Dental clinicians collaborating on patient care" fill priority sizes="100vw" />
        <div className="page-hero-bleed__shade" />
        <div className="container page-hero-bleed__content">
          <h1>Good care starts with listening.</h1>
          <p>At Borrowdale Dental Surgery, we are committed to building lasting relationships with our patients. We take time to understand your needs, explain your options and make your care as comfortable as possible.</p>
          <Link className="button" href="/contact">Get in touch</Link>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container intro-grid">
          <div className="intro-copy reveal">
            <h2>Care that considers the whole visit.</h2>
            <p>Our integrated clinician team approach is designed to make treatment more coordinated and convenient. We work together to support your care and help you feel informed throughout the process.</p>
            <p>We do not believe in rushing appointments. Your questions matter, and you should have the space to understand the care being recommended.</p>
          </div>
          <div className="intro-image reveal">
            <Image src="/images/clinic-environment.jpeg" alt="Welcoming dental practice environment" fill sizes="(max-width: 820px) 100vw, 42vw" />
          </div>
        </div>
      </section>

      <section className="section section--blue">
        <div className="container">
          <div className="section-heading reveal">
            <h2>Your comfort and safety come first.</h2>
            <p>We are committed to maintaining a professional and compassionate clinical environment.</p>
          </div>
          <div className="services-grid">
            <article className="contact-card reveal">
              <h2>Patient-centred care</h2>
              <p>We take time to address your needs and concerns, explain treatment options and support you in making informed decisions about your dental health.</p>
            </article>
            <article className="contact-card reveal">
              <h2>Clinical collaboration</h2>
              <p>Our integrated clinician team approach supports coordination and convenience throughout your treatment journey.</p>
            </article>
            <article className="contact-card reveal">
              <h2>Patient safety</h2>
              <p>Patient safety is a priority. Our practice adheres to universal sterilisation standards recommended by the FDI.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container"><BookingCTA title="A practice that makes time for you." copy="Appointments are recommended, except in emergencies. Contact the team to arrange your visit." /></div>
      </section>
    </>
  );
}
