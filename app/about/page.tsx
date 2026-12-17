import Image from 'next/image';
import { BlurText } from '@/components/ui/BlurText';
import { ParallaxImage } from '@/components/ui/ParallaxImage';
import { practice } from '@/components/content';

export const metadata = {
  title: 'About the Practice',
  description: 'Learn about the personalised family dental care, clinical team and patient-safety approach at Borrowdale Dental Surgery in Sam Levy’s Village, Harare.',
};

const PRACTICE_TEAM = [
  {
    name: 'Dr Farayi Shakespeare Moyana',
    role: 'Dentist with a special interest in orthodontics',
    description: 'Alongside orthodontics, the practice website lists his general dentistry work as including implants, crowns and bridges, root canal treatment, extractions, scaling and polishing, fillings and dentures.',
  },
  {
    name: 'Dr Nyasha Mukaronda',
    role: 'Dental therapist',
    description: '',
  },
  {
    name: 'Irene Kuda',
    role: 'Dental therapist',
    description: '',
  },
  {
    name: 'Prince',
    role: 'Dental therapist',
    description: '',
  },
];

const CARE_AREAS = [
  {
    name: 'General and preventive dentistry',
    role: 'Examinations, dental X-rays, cleaning and fillings',
    location: 'The practice also lists root canal treatment, dentures and routine or surgical extractions.',
  },
  {
    name: 'Restorative and prosthodontic care',
    role: 'Crowns, bridges, dentures and implants',
    location: 'Treatment options can be discussed with the clinical team.',
  },
  {
    name: 'Specialised and cosmetic dentistry',
    role: 'Orthodontics, endodontics, veneers and bonding',
    location: 'The practice also lists paediatric dentistry and oral and maxillofacial surgery.',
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
          <p>Personalised family dental care, guided by patient needs and clear conversations.</p>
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
            <h2>Because we value your smile.</h2>
            <p>
              Borrowdale Dental Surgery provides personalised family dental care at
              Samy Levy Village in Borrowdale. The practice aims to give patients time
              to ask questions, understand treatment options and receive care shaped
              around their individual needs.
            </p>
            <p>
              The practice works with a number of medical aid schemes. Benefits,
              authorisation requirements and any shortfalls depend on your scheme,
              plan and treatment. Please contact the practice to confirm your cover.
            </p>
            <a className="about-intro-section__medical-aid-link" href="/medical-aid">
              View medical aid information
            </a>
            <a className="site-button" href={practice.whatsappHref} target="_blank" rel="noreferrer">
              Contact the practice
            </a>
          </div>
        </div>
      </section>

      <section className="team-section">
        <div className="site-container site-container--wide">
          <div className="team-section__heading">
            <h2>Meet the clinical team</h2>
            <p>The practice website identifies the following members of its dental team.</p>
          </div>
          <div className="team-grid">
            {PRACTICE_TEAM.map((member) => (
              <article className="team-card" key={member.name}>
                <div className="team-card__copy">
                  <h2>{member.name}</h2>
                  <p className="team-card__specialties">{member.role}</p>
                  {member.description ? <p>{member.description}</p> : null}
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
            The practice states that it follows universal precautions recommended by
            the FDI and uses autoclave steam sterilisation. Its approach also emphasises
            individualised care, listening to patients and explaining treatment rather
            than rushing appointments.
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
          <h2>Because we value your smile.</h2>
        </div>
      </section>
    </div>
  );
}
