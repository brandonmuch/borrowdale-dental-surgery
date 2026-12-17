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
            <h2>Medical aid information for your visit.</h2>
          </div>
        </div>
      </section>

      <section className="home-intro">
        <div className="site-container home-intro__layout">
          <div className="home-intro__copy">
            <h2>Check your benefits and authorisation first.</h2>
            <p>
              The practice lists a number of medical aid schemes it works with. Cover
              depends on your provider, plan, available benefits and the treatment being
              provided. Some plans may require referrals or prior authorisation.
            </p>
            <p>
              Contact your medical aid provider and the practice before treatment to
              confirm what is covered, whether authorisation is needed and whether a
              shortfall may apply.
            </p>
            <a className="site-button" href={practice.whatsappHref} target="_blank" rel="noreferrer">
              Ask about medical aid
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
        <div className="site-container site-container--wide medical-aid-schemes__layout">
          <div className="medical-aid-schemes__heading">
            <h2>Medical aid schemes</h2>
            <p>The practice lists the following schemes among those it accepts. Your cover and authorisation requirements depend on your individual plan.</p>
          </div>
          <div className="team-grid">
            {medicalAids.map((scheme) => (
              <article className="team-card medical-aid-scheme" key={scheme.name}>
                <div className="medical-aid-scheme__logo">
                  <Image
                    src={scheme.logo}
                    alt={`${scheme.name} medical aid logo`}
                    width={240}
                    height={100}
                    sizes="(max-width: 560px) 70vw, (max-width: 800px) 35vw, 22vw"
                  />
                </div>
                <span className="medical-aid-scheme__name">{scheme.name}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="philosophy-section medical-aid-guidance">
        <div className="site-container philosophy-section__layout">
          <h2>Some treatments may have a shortfall.</h2>
          <p>
            The practice advises that shortfalls may apply to dentures, crowns, bridges,
            orthodontics and root canal treatment. Tooth whitening is not covered by
            medical aid. Coverage varies by scheme and plan, so confirm the expected
            contribution and any authorisation requirements before booking treatment.
          </p>
        </div>
      </section>

      <section className="blog-invite">
        <div className="site-container blog-invite__layout">
          <div>
            <h2>Need help preparing for your visit?</h2>
            <p>Have your scheme name and membership details ready when you contact the practice.</p>
          </div>
          <Link className="site-button" href="/contact">
            Contact the practice
          </Link>
        </div>
      </section>
    </div>
  );
}
