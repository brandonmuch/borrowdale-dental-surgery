import { BlurText } from '@/components/ui/BlurText';
import { ParallaxImage } from '@/components/ui/ParallaxImage';
import { practice } from '@/components/content';

export const metadata = {
  title: 'About the Practice',
  description: 'Learn about the patient-centred approach at Borrowdale Dental Surgery in Sam Levy’s Village, Harare.',
};

const PRINCIPLES = [
  {
    number: '01',
    title: 'Patient-centred care',
    copy: 'We take time to understand each patient’s concerns, discuss available options and make space for questions.',
  },
  {
    number: '02',
    title: 'Clear communication',
    copy: 'We explain what is recommended, why it may be needed and what the next steps involve.',
  },
  {
    number: '03',
    title: 'Patient safety',
    copy: 'We prioritise a professional clinical environment and follow FDI universal sterilisation standards.',
  },
];

export default function AboutPage() {
  return (
    <div className="about-page">
      <section className="about-hero">
        <ParallaxImage
          className="about-hero__background"
          src="/images/practice-team.jpeg"
          alt=""
          priority
          strength={78}
          objectPosition="center 42%"
        />
        <div className="about-hero__shade" aria-hidden="true" />
        <div className="site-container about-hero__inner">
          <h1><BlurText text="About the practice" delay={70} /></h1>
          <p>A considered approach to dental care, built around listening, clarity and patient safety.</p>
        </div>
      </section>

      <section className="team-section">
        <div className="site-container site-container--wide">
          <div className="team-grid">
            {PRINCIPLES.map((item) => (
              <article className="team-card" key={item.number}>
                <div className="team-card__copy">
                  <span className="team-card__number">{item.number}</span>
                  <h2>{item.title}</h2>
                  <p>{item.copy}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="philosophy-section">
        <div className="site-container philosophy-section__layout">
          <h2>Care begins with a conversation.</h2>
          <p>Every patient arrives with different needs, concerns and questions. We want you to understand the options available, feel comfortable asking questions and know what to expect before making decisions about treatment.</p>
          <p>Our practice is located at {practice.locationName} in Borrowdale, Harare, making it easier to plan your visit around the rest of your day.</p>
        </div>
      </section>

      <section className="about-closing">
        <ParallaxImage
          className="about-closing__parallax"
          src="/images/patient-experience.jpeg"
          alt=""
          strength={82}
          objectPosition="center 45%"
        />
        <div className="site-container">
          <h2>Feel informed. Feel comfortable. Know what comes next.</h2>
        </div>
      </section>
    </div>
  );
}
