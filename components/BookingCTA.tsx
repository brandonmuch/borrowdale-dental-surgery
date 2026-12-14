import { practice } from "@/components/content";

type BookingCTAProps = {
  title?: string;
  copy?: string;
};

export function BookingCTA({
  title = "Let's make your next visit a comfortable one.",
  copy = "Appointments are recommended so the team can give your visit the time and attention it deserves. Emergencies are handled as a priority."
}: BookingCTAProps) {
  return (
    <section className="booking-cta">
      <div className="booking-cta__copy">
        <h2>{title}</h2>
        <p>{copy}</p>
      </div>
      <div className="booking-cta__actions">
        <a className="button button--light" href={practice.whatsappHref} target="_blank" rel="noreferrer">Book on WhatsApp</a>
        <a className="booking-cta__phone" href={practice.phoneHref}>Call {practice.phoneDisplay}</a>
      </div>
    </section>
  );
}
