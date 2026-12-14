import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { medicalAids, practice } from "@/components/content";
import { BookingCTA } from "@/components/BookingCTA";

export const metadata: Metadata = {
  title: "Medical Aid",
  description: "Medical aid scheme information and authorisation guidance for Borrowdale Dental Surgery."
};

export default function MedicalAidPage() {
  return (
    <>
      <section className="page-hero-bleed page-hero-bleed--aid">
        <Image className="page-hero-bleed__image" src="/images/orthodontics.jpeg" alt="Dental clinician discussing treatment options with a patient" fill priority sizes="100vw" />
        <div className="page-hero-bleed__shade" />
        <div className="container--wide page-hero-bleed__content">
          <h1>Understand your cover before treatment.</h1>
          <p>We work with a range of medical aid schemes and can help you understand what information may be needed before your appointment.</p>
          <a className="button" href={practice.whatsappHref} target="_blank" rel="noreferrer">Ask a medical aid question</a>
        </div>
        <div className="page-hero-bleed__bottom"><span>Medical aid information</span><span>Borrowdale Dental Surgery</span></div>
      </section>

      <section className="aid-intro section section--dark">
        <div className="container--wide aid-intro__grid">
          <div className="aid-intro__copy reveal">
            <h2>Clarity before your appointment.</h2>
            <p>We accept a range of medical aid schemes. Having your membership details and any required authorisation ready can help the team guide you before your visit.</p>
          </div>
          <aside className="aid-note reveal">
            <h3>Routine procedures</h3>
            <p>For routine procedures authorised in advance, no shortfalls are expected.</p>
          </aside>
        </div>
      </section>

      <section className="aid-scheme-section section section--blue">
        <div className="container--wide">
          <div className="section-heading reveal">
            <h2>Medical aid schemes.</h2>
            <p>Our practice works with the following schemes.</p>
          </div>
          <div className="aid-scheme-grid">
            {medicalAids.map((scheme) => <div className="aid-scheme-tile reveal" key={scheme}>{scheme}</div>)}
          </div>
        </div>
      </section>

      <section className="aid-guidance section section--dark">
        <div className="container--wide aid-guidance__grid">
          <div className="aid-guidance__copy reveal">
            <h2>Some treatments may have a shortfall.</h2>
            <p>Less common treatments, including orthodontics, dentures, crowns and bridges, may attract a minimal shortfall. Coverage depends on your scheme, plan rules, available benefits and the treatment being provided.</p>
            <p>We recommend confirming your benefits and any authorisation requirements with your medical aid scheme before treatment.</p>
            <Link className="text-link" href="/contact">Contact the practice</Link>
          </div>
          <div className="aid-guidance__visual reveal">
            <Image src="/images/restorative-dentistry.jpeg" alt="Restorative dentistry treatment in a clinical setting" fill sizes="(max-width: 820px) 100vw, 50vw" />
          </div>
        </div>
      </section>

      <section className="aid-contact section section--blue">
        <div className="container--wide aid-contact__panel reveal">
          <div>
            <h2>Need help preparing for your visit?</h2>
            <p>Have your medical aid scheme and membership details available when you contact the practice. The team can help explain what information may be needed.</p>
          </div>
          <a className="button" href={practice.whatsappHref} target="_blank" rel="noreferrer">Contact on WhatsApp</a>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container--wide"><BookingCTA title="Let's help you plan your visit." copy="Get in touch with your medical aid enquiry or to arrange an appointment." /></div>
      </section>
    </>
  );
}
