import Image from 'next/image';
import { BlurText } from '@/components/ui/BlurText';
import { ParallaxImage } from '@/components/ui/ParallaxImage';
import { practice, services as dentalServices } from '@/components/content';

export const metadata = {
  title: 'Dental Services',
  description: 'Explore restorative dentistry, orthodontics, oral surgery, implants, cosmetic dentistry and preventive care at Borrowdale Dental Surgery.',
};

const SERVICE_DETAILS = [
  ['Fillings', 'Dentures', 'Crowns', 'Bridges'],
  ['Teeth alignment'],
  ['Extractions', 'Wisdom teeth', 'Root canal treatment'],
  ['Dental implants', 'Tooth whitening', 'Fluoride', 'Scale and polish'],
  ['Routine check-ups'],
];

export default function ServicesPage() {
  return (
    <div className="services-page">
      <section className="services-hero">
        <ParallaxImage className="services-hero__parallax" src="/images/dental-consultation.jpeg" alt="" strength={88} objectPosition="center 42%" />
        <div className="site-container services-hero__inner">
          <h1><BlurText text="Dental care for every stage of your smile." delay={70} /></h1>
          <p>Explore the services available at Borrowdale Dental Surgery, from preventive care to more involved treatment.</p>
          <a className="site-button" href={practice.whatsappHref} target="_blank" rel="noreferrer">Ask about an appointment</a>
        </div>
      </section>

      <section className="services-section">
        <div className="site-container site-container--wide">
          <div className="service-grid">
            {dentalServices.map((service, index) => (
              <article className="service-pair" key={service.title}>
                <div className="service-pair__image">
                  <Image src={service.image} alt={service.alt} width={900} height={660} sizes="(max-width: 760px) 90vw, 44vw" />
                </div>
                <div className="service-pair__content">
                  <h2>{service.title}</h2>
                  <p><strong>{service.summary}</strong></p>
                  <p>{service.details}</p>
                  <ul className="service-detail-list">
                    {SERVICE_DETAILS[index].map((item) => <li key={item}>{item}</li>)}
                  </ul>
                  <a className="service-card__link" href={practice.whatsappHref} target="_blank" rel="noreferrer">Enquire about this service</a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="services-closing">
        <ParallaxImage className="services-closing__parallax" src="/images/clinical-detail.jpeg" alt="" strength={82} objectPosition="center" />
        <div className="site-container services-closing__layout">
          <h2>Not sure which appointment you need?</h2>
          <p>Tell the team what is concerning you. They can help explain the next step and arrange an appropriate appointment.</p>
          <a className="site-button" href={practice.whatsappHref} target="_blank" rel="noreferrer">Contact the practice</a>
        </div>
      </section>
    </div>
  );
}
