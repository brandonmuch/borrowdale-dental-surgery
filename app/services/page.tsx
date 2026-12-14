import type { Metadata } from "next";
import Image from "next/image";
import { services, practice } from "@/components/content";
import { BookingCTA } from "@/components/BookingCTA";

export const metadata: Metadata = {
  title: "Dental Services",
  description: "Explore restorative dentistry, orthodontics, oral surgery, implants and cosmetic dentistry, and preventive care at Borrowdale Dental Surgery."
};

const serviceDetails = [
  ["Fillings", "Dentures", "Crowns", "Bridges"],
  ["Teeth alignment"],
  ["Extractions", "Wisdom teeth", "Root canal treatment"],
  ["Dental implants", "Tooth whitening", "Fluoride", "Scale and polish"],
  ["Routine check-ups"]
];

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero-bleed page-hero-bleed--services">
        <Image className="page-hero-bleed__image" src="/images/preventive-care.jpeg" alt="Dentist carrying out a routine dental examination" fill priority sizes="100vw" />
        <div className="page-hero-bleed__shade" />
        <div className="container--wide page-hero-bleed__content">
          <h1>Care for every stage of your smile.</h1>
          <p>From everyday prevention to more involved treatment, explore the dental services available at our practice.</p>
          <a className="button" href={practice.whatsappHref} target="_blank" rel="noreferrer">Ask about an appointment</a>
        </div>
        <div className="page-hero-bleed__bottom"><span>Restorative, preventive and cosmetic care</span><span>Borrowdale, Harare</span></div>
      </section>

      <section className="services-overview section section--dark">
        <div className="container--wide services-overview__inner">
          <h2 className="reveal">One practice. A considered range of dental care.</h2>
          <nav className="service-jump reveal" aria-label="Jump to a dental service">
            {services.map((service, index) => <a href={\`#service-\${index + 1}\`} key={service.title}>{service.title}</a>)}
          </nav>
        </div>
      </section>

      <section className="service-feature-list section section--blue">
        <div className="container--wide">
          {services.map((service, index) => (
            <article className={index % 2 === 0 ? "service-feature reveal" : "service-feature service-feature--reverse reveal"} id={\`service-\${index + 1}\`} key={service.title}>
              <div className="service-feature__visual">
                <Image src={service.image} alt={service.alt} fill sizes="(max-width: 820px) 100vw, 52vw" />
                <span className="service-feature__visual-shade" />
                <span className="service-feature__visual-title">{service.title}</span>
              </div>
              <div className="service-feature__copy">
                <h2>{service.title}</h2>
                <p className="service-feature__summary">{service.summary}</p>
                <p>{service.details}</p>
                <ul className="service-feature__list">
                  {serviceDetails[index].map((item) => <li key={item}>{item}</li>)}
                </ul>
                <a className="text-link" href={practice.whatsappHref} target="_blank" rel="noreferrer">Enquire about this service</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section section--dark">
        <div className="container--wide"><BookingCTA title="Not sure which appointment you need?" copy="Tell the team what is concerning you. They can help you understand the next step and arrange an appropriate appointment." /></div>
      </section>
    </>
  );
}
