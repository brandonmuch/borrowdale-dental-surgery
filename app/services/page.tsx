import Image from 'next/image';
import { ParallaxImage } from '@/components/ui/ParallaxImage';
import { BlurText } from '@/components/ui/BlurText';
import { practice, services } from '@/components/content';

export const metadata = {
  title: 'Dental Services',
  description: 'Explore restorative dentistry, orthodontics, oral surgery, implants, cosmetic dentistry and preventive care at Borrowdale Dental Surgery.',
};

export default function ServicesPage() {
  return (
    <div className="services-page">
      <section className="services-hero">
        <ParallaxImage
          className="services-hero__parallax"
          src="/images/practice-environment.jpeg"
          alt=""
          strength={88}
          objectPosition="center 45%"
        />
        <div className="site-container services-hero__inner">
          <h1><BlurText text="Our Services" delay={70} /></h1>
          <p>Dental care that puts comfort, clarity and your oral health first.</p>
        </div>
      </section>

      <section className="services-section">
        <div className="site-container site-container--wide">
          <div className="service-grid">
            {services.map((service) => (
              <article className="service-pair" key={service.title}>
                <div className="service-pair__image">
                  <Image
                    src={service.image}
                    alt={service.alt}
                    width={720}
                    height={960}
                    sizes="(max-width: 760px) 42vw, 24vw"
                  />
                </div>
                <div className="service-pair__content">
                  <h2>{service.title}</h2>
                  <p><strong>{service.summary}</strong></p>
                  <p>{service.details}</p>
                  <a
                    className="service-card__link"
                    href={practice.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Ask about this service
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="services-closing">
        <ParallaxImage
          className="services-closing__parallax"
          src="/images/clinical-detail.jpeg"
          alt=""
          strength={82}
          objectPosition="center"
        />
        <div className="site-container services-closing__layout">
          <h2>Not sure which appointment you need?</h2>
          <a
            className="services-closing__cta"
            href={practice.whatsappHref}
            target="_blank"
            rel="noreferrer"
          >
            Contact the practice
          </a>
        </div>
      </section>
    </div>
  );
}
