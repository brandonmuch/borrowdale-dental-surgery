import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BookingCTA } from "@/components/BookingCTA";

export const metadata: Metadata = {
  title: "About the Practice",
  description: "Learn about Borrowdale Dental Surgery's considered approach to family dental care, clinical collaboration and patient safety."
};

export default function AboutPage() {
  return (
    <>
      <section className="page-hero-bleed page-hero-bleed--about">
        <Image className="page-hero-bleed__image" src="/images/about-practice.jpeg" alt="Dental clinicians collaborating on patient care" fill priority sizes="100vw" />
        <div className="page-hero-bleed__shade" />
        <div className="container--wide page-hero-bleed__content">
          <h1>Care that starts with listening.</h1>
          <p>We believe a good dental visit should leave you feeling informed, comfortable and confident about what comes next.</p>
          <Link className="button" href="/contact">Plan your visit</Link>
        </div>
        <div className="page-hero-bleed__bottom"><span>Borrowdale Dental Surgery</span><span>Sam Levy's Village, Harare</span></div>
      </section>

      <section className="about-story section section--dark">
        <div className="container--wide about-story__grid">
          <div className="about-story__heading reveal">
            <h2>Time, attention and a clearer understanding of your care.</h2>
          </div>
          <div className="about-story__copy reveal">
            <p className="about-story__lead">Every patient arrives with a different concern, a different history and different questions.</p>
            <p>Our approach is built around taking the time to understand those needs, explain treatment options and help you make informed decisions. We want the experience to feel collaborative, not rushed.</p>
            <p>Our integrated clinician team approach also supports more coordinated care, helping make your visits clearer and more convenient.</p>
          </div>
        </div>
      </section>

      <section className="about-visual section section--blue">
        <div className="container--wide about-visual__grid">
          <div className="about-visual__image reveal">
            <Image src="/images/clinic-environment.jpeg" alt="Welcoming clinical environment at the practice" fill sizes="(max-width: 820px) 100vw, 55vw" />
          </div>
          <div className="about-visual__copy reveal">
            <h2>A more considered experience, from arrival to aftercare.</h2>
            <p>Clear conversations are part of good treatment. We take time to explain what is recommended, why it may be needed and what the next steps involve.</p>
            <p>When you have questions, we want you to feel comfortable asking them. When you need to make a decision, you should have the information to do so with confidence.</p>
          </div>
        </div>
      </section>

      <section className="about-principles section section--dark">
        <div className="container--wide">
          <div className="section-heading reveal">
            <h2>What guides the way we care.</h2>
            <p>These are the principles that shape the experience we aim to provide to every patient.</p>
          </div>
          <div className="principle-grid">
            <article className="principle-card reveal">
              <span className="principle-card__mark">01</span>
              <h3>Patient-centred care</h3>
              <p>Your needs and concerns guide the conversation. We explain options and make space for your questions.</p>
            </article>
            <article className="principle-card reveal">
              <span className="principle-card__mark">02</span>
              <h3>Clinical collaboration</h3>
              <p>Our integrated team approach supports coordination and convenience throughout your treatment.</p>
            </article>
            <article className="principle-card reveal">
              <span className="principle-card__mark">03</span>
              <h3>Patient safety</h3>
              <p>We prioritise a professional clinical environment and follow FDI universal sterilisation standards.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="about-image-band">
        <Image src="/images/about-practice.jpeg" alt="Dental team focused on patient care" fill sizes="100vw" />
        <div className="about-image-band__shade" />
        <div className="container--wide about-image-band__copy">
          <h2>Feel informed. Feel comfortable. Know what comes next.</h2>
          <p>That is the experience we want every patient to take away.</p>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container--wide"><BookingCTA title="We look forward to welcoming you." copy="Contact the practice to ask a question or arrange an appointment at Sam Levy's Village." /></div>
      </section>
    </>
  );
}
