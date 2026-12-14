import Image from 'next/image';
import Link from 'next/link';
import { BlurText } from '@/components/ui/BlurText';
import { ParallaxImage } from '@/components/ui/ParallaxImage';
import { practice } from '@/components/content';

const PILLARS = [
  {
    number: '1',
    title: 'Restorative dentistry',
    description: 'Care to restore comfort, function and confidence. Treatment options include fillings, dentures, crowns and bridges.',
    image: '/images/restorative-dentistry.jpeg',
    position: 'center center',
    alt: 'Restorative dental care in a clinical setting',
  },
  {
    number: '2',
    title: 'Orthodontics',
    description: 'Teeth alignment treatment planned around your needs, with time to understand the process and expected next steps.',
    image: '/images/orthodontics.jpeg',
    position: 'center 12%',
    alt: 'Orthodontic consultation between a dentist and patient',
  },
  {
    number: '3',
    title: 'Preventive and cosmetic care',
    description: 'Routine check-ups, scale and polish, fluoride treatments and cosmetic options such as tooth whitening.',
    image: '/images/preventive-care.jpeg',
    position: 'center 12%',
    alt: 'Dentist carrying out a routine dental examination',
  },
];

const HOME_SERVICES = [
  {
    title: 'Restorative dentistry',
    description: 'Fillings, dentures, crowns and bridges to help restore comfort and function.',
    image: '/images/restorative-dentistry.jpeg',
    alt: 'Restorative dental care in a clinical setting',
  },
  {
    title: 'Orthodontics',
    description: 'Teeth alignment options and treatment planning.',
    image: '/images/orthodontics.jpeg',
    alt: 'Orthodontic consultation between a dentist and patient',
  },
  {
    title: 'Oral surgery',
    description: 'Extractions, wisdom tooth removal and root canal treatment.',
    image: '/images/oral-surgery.jpeg',
    alt: 'Dental professional preparing for an oral procedure',
  },
  {
    title: 'Implants and cosmetic dentistry',
    description: 'Implant options, whitening and cosmetic treatments discussed around your needs.',
    image: '/images/cosmetic-dentistry.jpeg',
    alt: 'Cosmetic dental consultation using a tooth shade guide',
  },
  {
    title: 'Preventive care',
    description: 'Routine check-ups, fluoride treatments, scale and polish.',
    image: '/images/preventive-care.jpeg',
    alt: 'Dentist carrying out a routine dental examination',
  },
];

const SNAPSHOT = [
  'Restorative dentistry',
  'Orthodontics',
  'Oral surgery',
  'Implants and cosmetic dentistry',
  'Preventive care',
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
  {
    question: 'What sterilisation standards do you follow?',
    answer: 'The practice follows FDI universal sterilisation standards as part of its patient-safety approach.',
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
              <BlurText text="Thoughtful Dental Care. Close to Home." delay={95} />
            </h1>
            <h2>
              <BlurText text="Dental care for healthier, more confident smiles." delay={45} direction="bottom" />
            </h2>
          </div>
        </div>
      </section>

      <section className="home-intro">
        <div className="site-container home-intro__layout">
          <div className="home-intro__copy">
            <h2>At Borrowdale Dental Surgery, good care begins with a clear conversation.</h2>
            <p>
              Every patient arrives with different needs, concerns and questions. We take time to
              listen, explain treatment options and help you make informed decisions about your
              dental care.
            </p>
            <p>
              From routine check-ups to restorative, orthodontic and cosmetic treatment, our aim
              is to make each visit feel considered, professional and clear from the first
              conversation.
            </p>
            <Link className="site-button" href="/about">
              Who we are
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
            <h2>Comfort, clarity and patient safety at every step.</h2>
          </div>
        </div>
      </section>

      <section className="pillars-section">
        <div className="site-container pillars-section__content">
          <div className="pillar-grid">
            {PILLARS.map((pillar) => (
              <article className="pillar-card" key={pillar.number}>
                <div className="pillar-card__image">
                  <Image
                    src={pillar.image}
                    alt={pillar.alt}
                    width={720}
                    height={500}
                    sizes="(max-width: 760px) 90vw, 30vw"
                    style={{ objectPosition: pillar.position }}
                  />
                </div>
                <div className="pillar-card__copy">
                  <h3>
                    {pillar.number}. {pillar.title}
                  </h3>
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
              <h2>Quick service snapshot</h2>
            </div>
            <Link className="site-button site-button--outline" href="/services">
              View our services
            </Link>
          </div>
          <ul className="snapshot-list">
            {SNAPSHOT.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="home-services">
        <div className="site-container">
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
