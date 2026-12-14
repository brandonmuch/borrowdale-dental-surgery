import type { Metadata } from "next";
import Image from "next/image";
import { openingHours, practice } from "@/components/content";

export const metadata: Metadata = {
  title: "Contact and Appointments",
  description: "Contact Borrowdale Dental Surgery at Sam Levy's Village in Borrowdale, Harare."
};

export default function ContactPage() {
  return (
    <>
      <section className="page-hero-bleed page-hero-bleed--contact">
        <Image className="page-hero-bleed__image" src="/images/clinic-environment.jpeg" alt="Interior of Borrowdale Dental Surgery" fill priority sizes="100vw" />
        <div className="page-hero-bleed__shade" />
        <div className="container--wide page-hero-bleed__content">
          <h1>Let's get your visit underway.</h1>
          <p>Find us at Sam Levy's Village in Borrowdale. For appointments or urgent dental assistance, the quickest way to reach the practice is WhatsApp.</p>
          <div className="hero-actions">
            <a className="button" href={practice.whatsappHref} target="_blank" rel="noreferrer">WhatsApp the practice</a>
            <a className="button button--outline" href={practice.phoneHref}>Call the practice</a>
          </div>
        </div>
        <div className="page-hero-bleed__bottom"><span>Sam Levy's Village</span><span>Borrowdale, Harare, Zimbabwe</span></div>
      </section>

      <section className="contact-main section section--dark">
        <div className="container--wide">
          <div className="contact-main__heading reveal">
            <h2>Everything you need before you arrive.</h2>
            <p>Reach the team, check opening hours and find the practice inside Sam Levy's Village.</p>
          </div>
          <div className="contact-main__grid">
            <article className="contact-detail-panel reveal">
              <div className="contact-detail-panel__top">
                <h3>Contact details</h3>
                <a href={practice.mapHref} target="_blank" rel="noreferrer">View village map</a>
              </div>
              <div className="contact-detail">
                <span>Visit us</span>
                <p>{practice.address}</p>
              </div>
              <div className="contact-detail">
                <span>Telephone</span>
                <a href={practice.phoneHref}>{practice.phoneDisplay}</a>
              </div>
              <div className="contact-detail">
                <span>WhatsApp</span>
                <a href={practice.whatsappHref} target="_blank" rel="noreferrer">{practice.whatsappDisplay}</a>
              </div>
              <div className="contact-detail">
                <span>Email</span>
                <a href={\`mailto:\${practice.email}\`}>{practice.email}</a>
              </div>
            </article>

            <article className="contact-hours-panel reveal">
              <h3>Opening hours</h3>
              <ul className="contact-hours-list">
                {openingHours.map((item) => <li key={item.day}><span>{item.day}</span><strong>{item.hours}</strong></li>)}
              </ul>
              <div className="contact-hours-panel__note">
                <p>Appointments are recommended so we can give your visit the time and attention it deserves. For emergencies, please contact the practice directly.</p>
              </div>
              <a className="button" href={practice.whatsappHref} target="_blank" rel="noreferrer">Arrange an appointment</a>
            </article>
          </div>
        </div>
      </section>

      <section className="contact-location section section--blue">
        <div className="container--wide contact-location__grid">
          <div className="contact-location__visual reveal">
            <Image src="/images/clinic-environment.jpeg" alt="Welcoming interior at Borrowdale Dental Surgery" fill sizes="(max-width: 820px) 100vw, 52vw" />
          </div>
          <div className="contact-location__copy reveal">
            <h2>Find us at Sam Levy's Village.</h2>
            <p>Borrowdale Dental Surgery is located at Shop NB3 VOP 1-2, Sam Levy's Village, Borrowdale, Harare.</p>
            <a className="button" href={practice.mapHref} target="_blank" rel="noreferrer">Open the village map</a>
          </div>
        </div>
      </section>
    </>
  );
}
