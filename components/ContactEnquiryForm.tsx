'use client';

import { useState, type FormEvent } from 'react';
import { practice } from '@/components/content';

type EnquiryType = 'Appointment enquiry' | 'Treatment or service question' | 'Medical aid question' | 'General enquiry';

type EnquiryValues = {
  firstName: string;
  lastName: string;
  email: string;
  enquiryType: EnquiryType | '';
  message: string;
};

const initialValues: EnquiryValues = {
  firstName: '',
  lastName: '',
  email: '',
  enquiryType: '',
  message: '',
};

const enquiryTypes: EnquiryType[] = [
  'Appointment enquiry',
  'Treatment or service question',
  'Medical aid question',
  'General enquiry',
];

export function ContactEnquiryForm() {
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<EnquiryValues>(initialValues);
  const [error, setError] = useState('');
  const [whatsappUrl, setWhatsappUrl] = useState('');
  const [messageReady, setMessageReady] = useState(false);

  const update = <K extends keyof EnquiryValues>(key: K, value: EnquiryValues[K]) => {
    setValues((current) => ({ ...current, [key]: value }));
    setError('');
  };

  const validateStep = () => {
    if (step === 0 && (!values.firstName.trim() || !values.lastName.trim())) {
      setError('Please enter your first and last name.');
      return false;
    }

    if (step === 1) {
      const email = values.email.trim();
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setError('Please enter a valid email address.');
        return false;
      }
    }

    if (step === 2 && !values.enquiryType) {
      setError('Please choose what you need help with.');
      return false;
    }

    return true;
  };

  const nextStep = () => {
    if (!validateStep()) return;
    setStep((current) => Math.min(current + 1, 3));
    setError('');
  };

  const previousStep = () => {
    setStep((current) => Math.max(current - 1, 0));
    setError('');
  };

  const submitEnquiry = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validateStep()) return;

    const message = [
      'Hello Borrowdale Dental Surgery, I would like to make an enquiry.',
      '',
      `Name: ${values.firstName.trim()} ${values.lastName.trim()}`,
      `Email: ${values.email.trim()}`,
      `Enquiry type: ${values.enquiryType}`,
      `Message: ${values.message.trim() || 'No additional message provided.'}`,
    ].join('\n');

    const number = practice.whatsappHref.match(/wa\.me\/(\d+)/)?.[1];
    if (!number) {
      setError('The WhatsApp contact link is not available. Please email the practice directly.');
      return;
    }

    const destination = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
    setWhatsappUrl(destination);
    window.open(destination, '_blank', 'noopener,noreferrer');
    setMessageReady(true);
  };

  if (messageReady) {
    return (
      <div className="contact-form contact-typeform contact-typeform--complete" aria-live="polite">
        <span className="contact-typeform__eyebrow">Enquiry prepared</span>
        <h2>Your message is ready.</h2>
        <p>
          WhatsApp should have opened with your enquiry addressed to Borrowdale Dental Surgery.
          Please review the message and press Send in WhatsApp to deliver it to the practice.
        </p>
        <a className="site-button contact-typeform__next" href={whatsappUrl} target="_blank" rel="noreferrer">
          Open WhatsApp again
        </a>
        <p className="contact-typeform__note">
          Prefer email? <a href={`mailto:${practice.email}`}>{practice.email}</a>
        </p>
      </div>
    );
  }

  return (
    <form className="contact-form contact-typeform" onSubmit={submitEnquiry} noValidate>
      <div className="contact-typeform__topline">
        <span className="contact-typeform__eyebrow">Contact the practice</span>
        <span className="contact-typeform__step">0{step + 1} / 04</span>
      </div>

      <div
        className="contact-typeform__progress"
        role="progressbar"
        aria-label="Enquiry form progress"
        aria-valuemin={1}
        aria-valuemax={4}
        aria-valuenow={step + 1}
      >
        <span style={{ width: `${((step + 1) / 4) * 100}%` }} />
      </div>

      <div className="contact-typeform__body" key={step}>
        {step === 0 && (
          <div className="contact-typeform__question">
            <span className="contact-typeform__number">01</span>
            <h2>First, what should we call you?</h2>
            <p>Let us know who we're speaking with.</p>
            <div className="contact-typeform__field-row">
              <label>
                <span>First name *</span>
                <input
                  autoFocus
                  type="text"
                  name="firstName"
                  autoComplete="given-name"
                  placeholder="First name"
                  value={values.firstName}
                  onChange={(event) => update('firstName', event.target.value)}
                />
              </label>
              <label>
                <span>Last name *</span>
                <input
                  type="text"
                  name="lastName"
                  autoComplete="family-name"
                  placeholder="Last name"
                  value={values.lastName}
                  onChange={(event) => update('lastName', event.target.value)}
                />
              </label>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="contact-typeform__question">
            <span className="contact-typeform__number">02</span>
            <h2>Where can the practice reach you?</h2>
            <p>We’ll include this email address with your enquiry.</p>
            <label className="contact-typeform__single-field">
              <span>Email address *</span>
              <input
                autoFocus
                type="email"
                name="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={values.email}
                onChange={(event) => update('email', event.target.value)}
              />
            </label>
          </div>
        )}

        {step === 2 && (
          <fieldset className="contact-typeform__question contact-typeform__choices">
            <legend>
              <span className="contact-typeform__number">03</span>
              <span className="contact-typeform__legend-title">What can we help you with?</span>
            </legend>
            <p>Choose the option that best describes your enquiry.</p>
            <div className="contact-typeform__choice-list">
              {enquiryTypes.map((type) => (
                <label className={values.enquiryType === type ? 'is-selected' : ''} key={type}>
                  <input
                    type="radio"
                    name="enquiryType"
                    value={type}
                    checked={values.enquiryType === type}
                    onChange={() => update('enquiryType', type)}
                  />
                  <span>{type}</span>
                  <span className="contact-typeform__choice-mark" aria-hidden="true">
                    {values.enquiryType === type ? '✓' : ''}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        )}

        {step === 3 && (
          <div className="contact-typeform__question">
            <span className="contact-typeform__number">04</span>
            <h2>Tell us a little more.</h2>
            <p>Share a brief message and the team can guide you on the next step.</p>
            <label className="contact-typeform__single-field">
              <span>Your message</span>
              <textarea
                autoFocus
                name="message"
                rows={5}
                placeholder="Type your message here..."
                value={values.message}
                onChange={(event) => update('message', event.target.value)}
              />
            </label>
            <p className="contact-typeform__note">
              Please don't include sensitive medical or payment information in this enquiry.
            </p>
          </div>
        )}
      </div>

      {error && <p className="contact-typeform__error" role="alert">{error}</p>}

      <div className="contact-typeform__actions">
        {step > 0 ? (
          <button className="contact-typeform__back" type="button" onClick={previousStep}>
            Back
          </button>
        ) : <span />}
        {step < 3 ? (
          <button className="site-button contact-typeform__next" type="button" onClick={nextStep}>
            Continue
          </button>
        ) : (
          <button className="site-button contact-typeform__next" type="submit">
            Continue to WhatsApp
          </button>
        )}
      </div>
      <p className="contact-typeform__footnote">
        Your enquiry opens in WhatsApp for you to review and send to the practice.
      </p>
    </form>
  );
}
