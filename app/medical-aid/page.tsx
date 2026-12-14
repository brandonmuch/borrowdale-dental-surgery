import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { medicalAids, practice } from "@/components/content";
import { BookingCTA } from "@/components/BookingCTA";

export const metadata: Metadata = {
  title: "Medical Aid",
  description: "Find medical aid scheme information and authorisation guidance for Borrowdale Dental Surgery."
};

export default function MedicalAidPage() {
  return (
    <>
      <section className="page-hero-bleed">
        <Image className="page-hero-bleed__image" src="/images/orthodontics.jpeg" alt="Dental clinician discussing treatment with a patient" fill priority sizes="100vw" />
        <div className="page-hero-bleed__shade" />
        <div className="container page-hero-bleed__content">
          <h1>Medical aid information, made clearer.</h1>
          <p>We work with a range of medical aid schemes and can help you understand the authorisation process before your appointment.</p>
          <a className="button" href={practice.whatsappHref} target="_blank" rel="noreferrer">Ask a medical aid question</a>
        </div>
      </section>

      <section className="section section--blue">
        <div className="container">
          <div className="notice-panel reveal">
            <h2>Before your appointment</h2>
            <p>For routine procedures authorised in advance, no shortfalls are expected. Coverage and authorisation can vary by scheme, plan and treatment.</p>
          </div>
          <div className="section-heading reveal">
            <h2>Accepted medical aid schemes.</h2>
            <p>The practice accepts most medical aid schemes, including the following.</p>
          </div>
          <div className="aid-schemes">
            {medicalAids.map((scheme) => <div className="aid-scheme reveal" key={scheme}>{scheme}</div>)}
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container intro-grid">
          <div className="intro-copy reveal">
            <h2>Understanding possible shortfalls.</h2>
            <p>Routine procedures that have been authorised in advance are not expected to attract shortfalls.</p>
            <p>For less common treatments, including orthodontics, dentures, crowns or bridges, minimal shortfalls may apply. We recommend checking your available benefits and any required authorisation with your medical aid scheme before treatment.</p>
            <p>Coverage depends on the individual scheme, plan rules and the treatment being provided. Please contact the practice if you need help preparing for your visit.</p>
            <Link className="text-link" href="/contact">Contact the practice</Link>
          </div>
          <div className="notice-panel reveal">
            <h2>Need to check your cover?</h2>
            <p>Have your medical aid details available when contacting the practice. The team can help explain what information may be needed before your appointment.</p>
            <a className="button" style={{ marginTop: 20 }} href={practice.whatsappHref} target="_blank" rel="noreferrer">Contact on WhatsApp</a>
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container"><BookingCTA title="Let's help you prepare for your visit." copy="Contact the practice with your medical aid enquiry or to arrange an appointment." /></div>
      </section>
    </>
  );
}
