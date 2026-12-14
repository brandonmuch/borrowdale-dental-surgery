import type { Metadata } from "next";
import Image from "next/image";
import { services, practice } from "@/components/content";
import { BookingCTA } from "@/components/BookingCTA";

export const metadata: Metadata = {
  title: "Dental Services",
  description: "Explore restorative dentistry, orthodontics, oral surgery, cosmetic dentistry and preventive care at Borrowdale Dental Surgery."
};

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero-bleed">
        <Image className="page-hero-bleed__image" src="/images/preventive-care.jpeg" alt="Dentist providing a routine dental examination" fill priority sizes="100vw" />
        <div className="page-hero-bleed__shade" />
        <div className="container page-hero-bleed__content">
          <h1>Dental care for every stage of life.</h1>
          <p>From regular check-ups to more specialised treatment, our services are designed to support your oral health with personal attention and clear guidance.</p>
          <a className="button" href={practice.whatsappHref} target="_blank" rel="noreferrer">Ask about an appointment</a>
        </div>
      </section>

      <section className="section section--blue">
        <div className="container service-detail-list">
          {services.map((service) => (
            <article className="service-detail reveal" key={service.title}>
              <div className="service-detail__image">
                <Image src={service.image} alt={service.alt} fill sizes="(max-width: 820px) 100vw, 48vw" />
              </div>
              <div className="service-detail__copy">
                <h2>{service.title}</h2>
                <p>{service.details}</p>
                <a className="text-link" href={practice.whatsappHref} target="_blank" rel="noreferrer">Enquire about this service</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section section--dark">
        <div className="container"><BookingCTA title="Not sure where to start?" copy="Get in touch with the practice. The team can help you understand which appointment is appropriate for your needs." /></div>
      </section>
    </>
  );
}
