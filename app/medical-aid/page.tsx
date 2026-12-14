import Link from 'next/link';
import Image from 'next/image';
import { BlurText } from '@/components/ui/BlurText';
import { ParallaxImage } from '@/components/ui/ParallaxImage';
import { medicalAids, practice } from '@/components/content';

export const metadata = {
  title: 'Medical Aid',
  description: 'Medical aid scheme information and authorisation guidance for Borrowdale Dental Surgery.',
};

export default function MedicalAidPage() {
  return (
    <div className="medical-aid-page">
      <section className="home-hero home-hero--original">
        <ParallaxImage
          className="home-hero__background"
          src="/images/dental-consultation.jpeg"
          alt=""
          priority
          strength={82}
          objectPosition="center 42%"
        />
        <div className="home-hero__overlay" aria-hidden="true" />
        <div className="site-container home-hero__layout">
          <div className="home-hero__copy">
            <h1><BlurText text="Understand your cover before treatment." delay={70} /></h1>
            <h2>Clear medical aid information to help you prepare for your visit.</h2>
          </div>
        </div>
      </section>

      <section className="home-intro">
        <div className="site-container home-intro__layout">
          <div className="home-intro__copy">
            <h2>Clarity before your appointment.</h2>
            <p>
              The practice works with a range of medical aid schemes. Having your membership
              details and any required authorisation ready can help the team guide you before
              your visit.
            </p>
            <p>
              Coverage depends on your scheme, plan rules, available benefits and the treatment
              being provided. We recommend confirming your benefits and any authorisation
              requirements with your medical aid provider before treatment.
            </p>
            <a className="site-button" href={practice.whatsappHref} target="_blank" rel="noreferrer">
              Ask a medical aid question
            </a>
          </div>

          <div className="intro-collage" aria-label="Preparing for dental treatment">
            <div className="intro-collage__large">
              <Image
                src="/images/practice-team.jpeg"
                alt="Dental team in the practice"
                fill
                sizes="(max-width: 760px) 90vw, 34vw"
              />
            </div>
            <div className="intro-collage__small">
              <Image
                src="/images/patient-experience.jpeg"
                alt="Patient speaking with a dental professional"
                fill
                sizes="(max-width: 760px) 45vw, 17vw"
              />
            </div>
            <div className="intro-collage__small">
              <Image
                src="/images/clinical-detail.jpeg"
                alt="Dental professional preparing clinical instruments"
                fill
                sizes="(max-width: 760px) 45vw, 17vw"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="team-section medical-aid-schemes">
        <div className="site-container site-container--wide">
          <div className="affiliated-section__heading">
            <h2>Medical aid schemes</h2>
            <p>The practice works with the following schemes.</p>
          </div>
          <div className="team-grid">
            {medicalAids.map((scheme) => (
              <article className="team-card medical-aid-scheme" key={scheme}>
                <div className="team-card__copy">
                  <h2>{scheme}</h2>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="philosophy-section medical-aid-guidance">
        <div className="site-container philosophy-section__layout">
          <h2>Some treatments may have a shortfall.</h2>
          <p>
            For routine procedures authorised in advance, no shortfalls are expected. Less common
            treatments, including orthodontics, dentures, crowns and bridges, may have a minimal
            shortfall. This depends on your scheme, plan rules, available benefits and the
            treatment being provided.
          </p>
          <p>
            Before treatment, confirm your available benefits and any authorisation requirements
            directly with your medical aid scheme.
          </p>
        </div>
      </section>

      <section className="blog-invite">
        <div className="site-container blog-invite__layout">
          <div>
            <h2>Need help preparing for your visit?</h2>
            <p>Have your scheme and membership details ready when you contact the practice.</p>
          </div>
          <Link className="site-button" href="/contact">
            Contact the practice
          </Link>
        </div>
      </section>
    </div>
  );
}
