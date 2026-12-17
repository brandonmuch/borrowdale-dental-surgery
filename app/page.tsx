import Image from 'next/image';
import Link from 'next/link';
import { BlurText } from '@/components/ui/BlurText';
import { ParallaxImage } from '@/components/ui/ParallaxImage';
import { openingHours, medicalAids, practice } from '@/components/content';

const HOME_SERVICES = [
  {
    title: 'General dentistry',
    description: 'Oral examinations, X-rays, fillings, cleaning, root canal treatment and extractions.',
    image: '/images/restorative-dentistry.jpeg',
    alt: 'General and restorative dental care',
  },
  {
    title: 'Orthodontics',
    description: 'Assessment and treatment to improve teeth alignment and bite.',
    image: '/images/orthodontics.jpeg',
    alt: 'Orthodontic consultation and teeth alignment',
  },
  {
    title: 'Dental implants',
    description: 'Tooth replacement options for one or more missing teeth.',
    image: '/images/cosmetic-dentistry.jpeg',
    alt: 'Dental implant consultation',
  },
  {
    title: 'Cosmetic dentistry',
    description: 'Whitening, veneers, bonding, crowns and professional cleaning.',
    image: '/images/cosmetic-dentistry.jpeg',
    alt: 'Cosmetic dental consultation using a tooth shade guide',
  },
  {
    title: 'Paediatric dentistry',
    description: 'Dental care and oral health guidance for children.',
    image: '/images/preventive-care.jpeg',
    alt: 'Preventive dental care in a clinical setting',
  },
];

const FAQS = [
  {
    question: 'Where is Borrowdale Dental Surgery?',
    answer: practice.address,
  },
  {
    question: 'Do I need to book before visiting?',
    answer: 'Appointments are recommended except in emergencies. Contact the practice to check availability and arrange a visit.',
  },
  {
    question: 'Which medical aid schemes do you work with?',
    answer: `The practice lists ${medicalAids.join(', ')} among the schemes it accepts. Cover and authorisation requirements depend on your scheme and plan, so please confirm your benefits before treatment.`,
  },
  {
    question: 'Will I have a medical aid shortfall?',
    answer: 'The practice advises that shortfalls may apply to some treatments, including orthodontics, dentures, crowns, bridges and root canal treatment. Tooth whitening is not covered by medical aid. Confirm the cost and authorisation requirements with the practice and your scheme before treatment.',
  },
  {
    question: 'What are your opening hours?',
    answer: openingHours.map((item) => `${item.day}: ${item.hours}`).join('; '),
  },
  {
    question: 'What sterilisation standards do you follow?',
    answer: 'The practice states that it follows universal precautions recommended by the FDI and uses autoclave steam sterilisation.',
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
          objectPosition="center 38%"
        />
        <div className="home-hero__overlay" aria-hidden="true" />
        <div className="site-container home-hero__layout">
          <div className="home-hero__copy">
            <h1>
              <BlurText text="Compassionate & Personalised Dental Care" delay={95} />
            </h1>
            <h2>
              <BlurText text="Because we value your smile." delay={45} direction="bottom" />
            </h2>
          </div>
        </div>
      </section>

      <section className="home-intro">
        <div className="site-container home-intro__layout">
          <div className="home-intro__copy">
            <h2>Personalised family dental care, with time to listen.</h2>
            <p>
              Borrowdale Dental Surgery provides a range of general and specialised dental
              treatments for individuals and families. The clinical team aims to understand
              each patient’s needs, answer questions and explain treatment options clearly.
            </p>
            <p>
              The practice accepts a range of medical aid schemes and recommends confirming
              benefits and any required authorisation before treatment.
            </p>
            <Link className="site-button" href="/about">
              About the practice
            </Link>
          </div>

          <div className="intro-collage" aria-label="Dental care at Borrowdale Dental Surgery">
            <div className="intro-collage__large">
              <Image
                src="/images/dental-consultation.jpeg"
                alt="Dentist speaking with a patient during a consultation"
                fill
                sizes="(max-width: 760px) 90vw, 34vw"
              />
            </div>
            <div className="intro-collage__small">
              <Image
                src="/images/patient-experience.jpeg"
                alt="Patient speaking with a dental professional during a visit"
                fill
                sizes="(max-width: 760px) 45vw, 17vw"
              />
            </div>
            <div className="intro-collage__small">
              <Image
                src="/images/practice-team.jpeg"
                alt="Dental team in the practice"
                fill
                sizes="(max-width: 760px) 45vw, 17vw"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="who-section">
        <ParallaxImage
          className="who-section__parallax"
          src="/images/clinic-environment.jpeg"
          alt=""
          strength={76}
          objectPosition="center"
        />
        <div className="site-container who-section__layout">
          <div className="who-section__copy">
            <h2>Because we value your smile.</h2>
          </div>
        </div>
      </section>

      <section className="home-services">
        <div className="site-container">
          <div className="snapshot-section__top home-services__heading">
            <h2>Explore our treatments</h2>
            <Link className="site-button home-services__all-link" href="/services">
              View all services
            </Link>
          </div>
          <div className="home-services__grid">
            {HOME_SERVICES.map((service) => (
              <article className="home-service" key={service.title}>
                <div className="home-service__image">
                  <Image
                    src={service.image}
                    alt={service.alt}
                    fill
                    sizes="(max-width: 680px) 88vw, (max-width: 1050px) 44vw, 24vw"
                  />
                </div>
                <div className="home-service__copy">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-cta">
        <div className="site-container home-cta__layout">
          <div>
            <h2>Let’s make time for your smile.</h2>
          </div>
          <a className="site-button" href={practice.whatsappHref} target="_blank" rel="noreferrer">
            Contact us today
          </a>
        </div>
      </section>

      <section className="faq-section">
        <div className="site-container faq-section__layout">
          <div>
            <h2>Frequently asked questions</h2>
          </div>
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
          </div>
          <Link className="site-button" href="/medical-aid">
            Medical aid information
          </Link>
        </div>
      </section>
    </div>
  );
}
