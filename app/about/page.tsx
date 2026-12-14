import Image from 'next/image';
import { BlurText } from '@/components/ui/BlurText';
import { ParallaxImage } from '@/components/ui/ParallaxImage';
import { practice } from '@/components/content';

export const metadata = {
  title: 'About the Practice',
  description: 'Learn about the patient-centred approach at Borrowdale Dental Surgery in Sam Levy’s Village, Harare.',
};

const PRACTICE_PRINCIPLES = [
  {
    name: 'Patient-centred care',
    qualifications: ['Listen carefully', 'Understand your concerns'],
    specialties: 'A considered approach to every visit',
    biography: [
      'Every patient arrives with a different set of needs. We take time to understand what is concerning you and make space for your questions before discussing the care options available.',
      'We want you to feel comfortable, heard and informed throughout your dental visit.',
    ],
  },
  {
    name: 'Clear treatment conversations',
    qualifications: ['Explain available options', 'Discuss what comes next'],
    specialties: 'Care built around clarity and confidence',
    biography: [
      'A good treatment experience includes more than the procedure itself. We explain what is recommended, why it may be needed and what the next steps involve.',
      'Our aim is to help you make informed decisions about your oral health, without feeling rushed or uncertain.',
    ],
  },
];

const CARE_AREAS = [
  {
    name: 'Restorative dentistry',
    role: 'Fillings, dentures, crowns and bridges',
    location: 'Treatment options discussed around your needs.',
  },
  {
    name: 'Orthodontics and oral surgery',
    role: 'Teeth alignment, extractions and wisdom teeth',
    location: 'Your clinician can explain the recommended approach.',
  },
  {
    name: 'Preventive and cosmetic care',
    role: 'Check-ups, scale and polish, fluoride and whitening',
    location: 'Options to support everyday oral health and confidence.',
  },
];

export default function AboutPage() {
  return (
    <div className="about-page">
      <section className="about-hero">
        <ParallaxImage
          className="about-hero__background"
          src="/images/about-practice.jpeg"
          alt=""
          strength={84}
          objectPosition="center 42%"
        />
        <div className="about-hero__shade" aria-hidden="true" />
        <div className="site-container about-hero__inner">
          <h1><BlurText text="About Borrowdale Dental Surgery" delay={70} /></h1>
          <p>Dental care shaped around listening, clear conversations and patient safety.</p>
        </div>
      </section>

      <section className="about-intro-section">
        <div className="site-container about-intro-section__layout">
          <div className="about-intro-section__image">
            <Image
              src="/images/practice-team.jpeg"
              alt="Dental team at Borrowdale Dental Surgery"
              fill
              sizes="(max-width: 760px) 90vw, 45vw"
            />
          </div>
          <div className="about-intro-section__copy">
            <h2>Good dental care starts with being heard.</h2>
            <p>
              We make room for your questions, explain the care options available and help you
              understand what each next step involves.
            </p>
            <p>
              Whether you are visiting for a routine check-up or discussing a more involved
              treatment plan, our focus is on care that feels considered and clear.
            </p>
            <a className="site-button" href={practice.whatsappHref} target="_blank" rel="noreferrer">
              Contact the practice
            </a>
          </div>
        </div>
      </section>

      <section className="team-section">
        <div className="site-container site-container--wide">
          <div className="team-grid">
            {PRACTICE_PRINCIPLES.map((principle) => (
              <article className="team-card" key={principle.name}>
                <div className="team-card__copy">
                  <h2>{principle.name}</h2>
                  <div className="team-card__qualifications">
                    {principle.qualifications.map((qualification) => (
                      <div key={qualification}>{qualification}</div>
                    ))}
                  </div>
                  <p className="team-card__specialties">
                    <strong>Our approach:</strong> {principle.specialties}
                  </p>
                  {principle.biography.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="affiliated-section">
        <div className="site-container affiliated-section__layout">
          <div className="affiliated-section__heading">
            <h2>Care across your dental needs</h2>
          </div>
          <div className="affiliated-grid">
            {CARE_AREAS.map((area) => (
              <article className="affiliated-card" key={area.name}>
                <h3>{area.name}</h3>
                <p>{area.role}</p>
                <p>{area.location}</p>
                <a href={practice.whatsappHref} target="_blank" rel="noreferrer">
                  Ask the practice
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="philosophy-section">
        <div className="site-container philosophy-section__layout">
          <h2>Patient safety is part of good care.</h2>
          <p>
            We prioritise a professional clinical environment and follow FDI universal
            sterilisation standards. We also believe patients should understand their options,
            feel comfortable asking questions and know what to expect before making decisions
            about treatment.
          </p>
        </div>
      </section>

      <section className="about-closing">
        <ParallaxImage
          className="about-closing__parallax"
          src="/images/clinic-environment.jpeg"
          alt=""
          strength={78}
          objectPosition="center 45%"
        />
        <div className="site-container">
          <h2>Feel informed. Feel comfortable. Know what comes next.</h2>
        </div>
      </section>
    </div>
  );
}
