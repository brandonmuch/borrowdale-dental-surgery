import Image from 'next/image';
import Link from 'next/link';
import { BlurText } from '@/components/ui/BlurText';
import { ParallaxImage } from '@/components/ui/ParallaxImage';
import { practice } from '@/components/content';

export const metadata = {
  title: 'About the Practice',
  description: 'Learn about the patient-centred approach at Borrowdale Dental Surgery in Sam Levy’s Village, Harare.',
};

export default function AboutPage() {
  return (
    <div className="about-page">
      <section className="home-hero home-hero--original">
        <ParallaxImage className="home-hero__background" src="/images/practice-team.jpeg" alt="" priority strength={82} objectPosition="center 42%" />
        <div className="home-hero__overlay" aria-hidden="true" />
        <div className="site-container home-hero__layout">
          <div className="home-hero__copy">
            <h1><BlurText text="Care that starts with listening." delay={70} /></h1>
            <h2><BlurText text="A clear, considered experience from your first conversation to your follow-up care." delay={42} direction="bottom" /></h2>
          </div>
        </div>
      </section>

      <section className="home-intro">
        <div className="site-container home-intro__layout">
          <div className="home-intro__copy">
            <h2>Every patient deserves time, attention and clear information.</h2>
            <p>We believe a good dental visit should leave you feeling informed, comfortable and confident about what comes next. That starts with understanding your concerns and explaining the care options available.</p>
            <p>Our practice is located at {practice.locationName} in Borrowdale, Harare, making it easier to plan your visit around the rest of your day.</p>
            <Link className="site-button" href="/contact">Plan your visit</Link>
          </div>
          <div className="intro-collage" aria-label="The practice and patient experience">
            <div className="intro-collage__large">
              <Image src="/images/patient-experience.jpeg" alt="Patient receiving attentive dental care" fill sizes="(max-width: 760px) 90vw, 34vw" />
            </div>
            <div className="intro-collage__small">
              <Image src="/images/clinic-environment.jpeg" alt="Clinical environment at the practice" fill sizes="(max-width: 760px) 45vw, 17vw" />
            </div>
            <div className="intro-collage__small">
              <Image src="/images/dental-consultation.jpeg" alt="Dental consultation" fill sizes="(max-width: 760px) 45vw, 17vw" />
            </div>
          </div>
        </div>
      </section>

      <section className="team-section">
        <div className="site-container site-container--wide">
          <div className="pillars-section__heading">
            <h2>What guides the way we care.</h2>
            <p>These principles shape the experience we aim to provide to every patient.</p>
          </div>
          <div className="team-grid">
            <article className="team-card">
              <div className="team-card__copy">
                <h2>Patient-centred care</h2>
                <p>We take time to understand your concerns, discuss your options and make space for your questions.</p>
              </div>
            </article>
            <article className="team-card">
              <div className="team-card__copy">
                <h2>Clear communication</h2>
                <p>We explain what is recommended, why it may be needed and what the next steps involve.</p>
              </div>
            </article>
            <article className="team-card">
              <div className="team-card__copy">
                <h2>Patient safety</h2>
                <p>We prioritise a professional clinical environment and follow FDI universal sterilisation standards.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="philosophy-section">
        <div className="site-container philosophy-section__layout">
          <h2>A more considered experience, from arrival to aftercare.</h2>
          <p>Good care includes the conversation around the treatment. We want patients to understand their options, feel comfortable asking questions and know what to expect before they make decisions. Our integrated clinician team approach supports coordination and convenience throughout treatment.</p>
        </div>
      </section>

      <section className="about-closing">
        <ParallaxImage className="about-closing__parallax" src="/images/practice-environment.jpeg" alt="" strength={82} objectPosition="center 46%" />
        <div className="site-container">
          <h2>Feel informed. Feel comfortable. Know what comes next.</h2>
        </div>
      </section>

      <section className="blog-invite">
        <div className="site-container blog-invite__layout">
          <div><h2>We look forward to welcoming you.</h2><p>Borrowdale Dental Surgery, Sam Levy’s Village, Harare.</p></div>
          <Link className="site-button" href="/contact">Contact the practice</Link>
        </div>
      </section>
    </div>
  );
}
