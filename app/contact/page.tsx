import type { Metadata } from "next";
import Link from "next/link";
import { openingHours, practice } from "@/components/content";
import { BookingCTA } from "@/components/BookingCTA";

export const metadata: Metadata = {
  title: "Contact and Appointments",
  description: "Contact Borrowdale Dental Surgery at Sam Levy's Village in Borrowdale, Harare."
};

export default function ContactPage() {
  return (
    <>
      <section className="container page-hero">
        <div className="reveal">
          <h1>We are here when you need us.</h1>
          <p>Visit us at Sam Levy's Village in Borrowdale. Appointments are recommended so we can give your visit the time and attention it deserves. For emergencies, contact the practice by WhatsApp.</p>
          <div className="hero-actions">
            <a className="button" href={practice.whatsappHref} target="_blank" rel="noreferrer">WhatsApp for appointments</a>
            <a className="button button--outline" href={practice.phoneHref}>Call the practice</a>
          </div>
        </div>
        <div className="page-hero__image reveal" style={{ minHeight: 400 }}>
          <div className="map-panel__inner">
            <h2>Sam Levy's Village</h2>
            <p>Shop NB3 VOP 1-2, Borrowdale, Harare, Zimbabwe.</p>
            <a className="button button--white" href={practice.mapHref} target="_blank" rel="noreferrer">View location map</a>
          </div>
        </div>
      </section>

      <section className="section section--blue">
        <div className="container contact-grid">
          <div className="contact-card reveal">
            <h2>Contact details</h2>
            <div className="contact-list">
              <div>
                <h3>Practice address</h3>
                <p>{practice.address}</p>
                <a href={practice.mapHref} target="_blank" rel="noreferrer">View Sam Levy's Village map</a>
              </div>
              <div>
                <h3>Telephone</h3>
                <p><a href={practice.phoneHref}>{practice.phoneDisplay}</a></p>
              </div>
              <div>
                <h3>Emergency and appointments WhatsApp</h3>
                <p><a href={practice.whatsappHref} target="_blank" rel="noreferrer">{practice.whatsappDisplay}</a></p>
              </div>
              <div>
                <h3>Email</h3>
                <p><a href={`mailto:${practice.email}`}>{practice.email}</a></p>
              </div>
            </div>
          </div>

          <div className="contact-card reveal">
            <h2>Trading hours</h2>
            <ul className="hours-list">
              {openingHours.map((item) => (
                <li key={item.day}><span>{item.day}</span><span>{item.hours}</span></li>
              ))}
            </ul>
            <p style={{ marginTop: 24 }}>Appointments are recommended, except in emergencies. Please contact the practice if you need assistance arranging a visit.</p>
            <a className="button" style={{ marginTop: 8 }} href={practice.whatsappHref} target="_blank" rel="noreferrer">Message the practice</a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <BookingCTA title="Plan your visit to Borrowdale Dental Surgery." copy="Located at Sam Levy's Village, with coffee shops, restaurants and supermarkets nearby." />
        </div>
      </section>
    </>
  );
}
