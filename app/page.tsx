import Image from 'next/image';
import Link from 'next/link';
import { BlurText } from '@/components/ui/BlurText';
import { ParallaxImage } from '@/components/ui/ParallaxImage';
import { openingHours, practice, services } from '@/components/content';

const PILLARS = [
  {
    number: '1',
    title: 'Restorative care',
    description: 'Treatment options including fillings, dentures, crowns and bridges, planned around your dental needs.',
    image: '/images/restorative-dentistry.jpeg',
    alt: 'Restorative dentistry treatment in a clinical setting',
  },
  {
    number: '2',
    title: 'Preventive care',
    description: 'Routine check-ups and preventive treatments that help protect your teeth and support long-term oral health.',
    image: '/images/preventive-care.jpeg',
    alt: 'Dentist carrying out a routine dental examination',
  },
  {
    number: '3',
    title: 'Cosmetic and implant care',
    description: 'Options such as whitening and dental implants, with suitability discussed as part of your treatment plan.',
    image: '/images/cosmetic-dentistry.jpeg',
    alt: 'Cosmetic dental consultation using a tooth shade guide',
  },
];

const FAQS = [
  {
    question: 'Where is Borrowdale Dental Surgery?',
    answer: 'We are at Shop NB3 VOP 1-2, Sam Levy’s Village, Borrowdale, Harare, Zimbabwe.',
  },
  {
    question: 'Do I need to book before visiting?',
    answer: 'Appointments are recommended. Contact the practice by WhatsApp or telephone so the team can advise on availability.',
  },
  {
    question: 'Which medical aid schemes do you work with?',
    answer: 'The practice works with MSH International, CIMAS, Alliance, Bonvie, Cellmed, Generation, FLIMAS and FML. Please confirm your benefits and any authorisation requirements with your scheme.',
  },
  {
    question: 'Will I have a medical aid shortfall?',
    answer: 'For routine procedures authorised in advance, no shortfalls are expected. Less common treatments, including orthodontics, dentures, crowns and bridges, may have a minimal shortfall. Cover depends on your scheme and plan.',
  },
];

export default function HomePage() {
  return (
    <div className="home-page">
      <section className="home-hero home-hero--original">
        <ParallaxImage
          className="home-hero__background"
          src="/images/home-hero.jpeg"
          alt=""
          priority
          strength={88}
          objectPosition="center 43%"
        />
        <div className="home-hero__overlay" aria-hidden="true" />
        <div className="site-container home-hero__layout">
          <div className="home-hero__copy">
            <h1><BlurText text="Thoughtful dental care. Close to home." delay={80} /></h1>
            <h2><BlurText text="A considered approach to healthier, more confident smiles." delay={38} direction="bottom" /></h2>
            <p className="home-hero__tagline">Find us at Sam Levy’s Village in Borrowdale, Harare.</p>
            <div className="home-hero__actions">
              <a className="site-button" href={practice.whatsappHref} target="_blank" rel="noreferrer">Book an appointment</a>
              <Link className="site-button site-button--outline" href="/services">Explore our services</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="home-intro">
        <div className="site-container home-intro__layout">
          <div className="home-intro__copy">
            <h2>Good dental care begins with a clear conversation.</h2>
            <p>Every patient arrives with different needs, concerns and questions. Our approach is centred on listening, explaining treatment options and helping you make informed decisions about your dental care.</p>
            <p>From routine check-ups to restorative, orthodontic and cosmetic treatment, we aim to make each visit feel considered, professional and clear from the first conversation.</p>
            <Link className="site-button" href="/about">About the practice</Link>
          </div>
          <div className="intro-collage" aria-label="Dental care at Borrowdale Dental Surgery">
            <div className="intro-collage__large">
              <Image src="/images/dental-consultation.jpeg" alt="Dentist speaking with a patient during a consultation" fill sizes="(max-width: 760px) 90vw, 34vw" />
            </div>
            <div className="intro-collage__small">
              <Image src="/images/practice-team.jpeg" alt="Dental team in the practice" fill sizes="(max-width: 760px) 45vw, 17vw" />
            </div>
            <div className="intro-collage__small">
              <Image src="/images/patient-experience.jpeg" alt="Patient receiving attentive dental care" fill sizes="(max-width: 760px) 45vw, 17vw" />
            </div>
          </div>
        </div>
      </section>

      <section className="who-section">
        <ParallaxImage className="who-section__parallax" src="/images/practice-environment.jpeg" alt="" strength={76} objectPosition="center" />
        <div className="site-container who-section__layout">
          <div className="who-section__copy">
            <h2>Comfort, clarity and patient safety at every step.</h2>
          </div>
        </div>
      </section>

      <section className="pillars-section">
        <div className="site-container pillars-section__content">
          <div className="pillars-section__heading">
            <h2>Care shaped around your needs.</h2>
            <p>Explore a few of the ways the practice supports everyday and more involved dental care.</p>
          </div>
          <div className="pillar-grid">
            {PILLARS.map((pillar) => (
              <article className="pillar-card" key={pillar.number}>
                <div className="pillar-card__image">
                  <Image src={pillar.image} alt={pillar.alt} width={720} height={500} sizes="(max-width: 760px) 90vw, 30vw" />
                </div>
                <div className="pillar-card__copy">
                  <h3>{pillar.number}. {pillar.title}</h3>
                  <p>{pillar.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="snapshot-section">
        <div className="site-container">
          <div className="snapshot-section__top">
            <div>
              <h2>A quick practice snapshot</h2>
              <p>Located at Sam Levy’s Village, Borrowdale, Harare.</p>
            </div>
            <Link className="site-button site-button--outline" href="/contact">Plan your visit</Link>
          </div>
          <ul className="snapshot-list">
            {openingHours.map((item) => <li key={item.day}>{item.day}: {item.hours}</li>)}
          </ul>
        </div>
      </section>

      <section className="home-services">
        <div className="site-container">
          <div className="home-services__heading"><h2>Explore our services.</h2></div>
          <div className="home-services__grid">
            {services.map((service) => (
              <article className="home-service" key={service.title}>
                <h3>{service.title}</h3>
                <p>{service.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-cta">
        <div className="site-container home-cta__layout">
          <div>
            <h2>Let’s make time for your smile.</h2>
            <p>Contact the practice to ask a question or arrange an appointment.</p>
          </div>
          <a className="site-button" href={practice.whatsappHref} target="_blank" rel="noreferrer">Contact the practice</a>
        </div>
      </section>

      <section className="faq-section">
        <div className="site-container faq-section__layout">
          <div><h2>Frequently asked questions</h2></div>
          <div className="faq-list">
            {FAQS.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="blog-invite">
        <div className="site-container blog-invite__layout">
          <div>
            <h2>Medical aid, explained clearly.</h2>
            <p>See which schemes the practice works with and what to confirm before treatment.</p>
          </div>
          <Link className="site-button" href="/medical-aid">Medical aid information</Link>
        </div>
      </section>
    </div>
  );
}
