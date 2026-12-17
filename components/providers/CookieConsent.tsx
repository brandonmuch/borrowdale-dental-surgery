'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

type CookieChoice = 'essential' | 'optional';

const STORAGE_KEY = 'borrowdale-cookie-preference';

export function CookieConsent() {
  const [choice, setChoice] = useState<CookieChoice | null>(null);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored === 'essential' || stored === 'optional') {
        setChoice(stored);
      } else {
        setOpen(true);
      }
    } catch {
      setOpen(true);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    const reopen = () => setOpen(true);
    window.addEventListener('borrowdale:open-cookie-settings', reopen);
    return () => window.removeEventListener('borrowdale:open-cookie-settings', reopen);
  }, []);

  const saveChoice = (nextChoice: CookieChoice) => {
    setChoice(nextChoice);
    try {
      window.localStorage.setItem(STORAGE_KEY, nextChoice);
    } catch {
      // The preference remains available for this page view if storage is blocked.
    }
    setOpen(false);
  };

  if (!ready || !open) return null;

  return (
    <section
      className="sintha-cookie-panel"
      role="dialog"
      aria-labelledby="borrowdale-cookie-title"
      aria-describedby="borrowdale-cookie-description"
    >
      <div className="sintha-cookie-copy">
        <h2 id="borrowdale-cookie-title">Cookie preferences</h2>
        <p id="borrowdale-cookie-description">
          This website uses local browser storage to remember your cookie preference.
          Analytics and advertising cookies are not currently configured on this website.
        </p>
        <Link href="/privacy-policy" onClick={() => setOpen(false)}>
          Read our privacy notice
        </Link>
      </div>
      <div className="sintha-cookie-actions">
        <button type="button" onClick={() => saveChoice('essential')}>
          Essential only
        </button>
        <button type="button" onClick={() => saveChoice('optional')}>
          Allow optional cookies
        </button>
      </div>
      <span className="sr-only" aria-live="polite">
        {choice === 'essential'
          ? 'Cookie preference saved: essential storage only.'
          : choice === 'optional'
            ? 'Cookie preference saved: optional cookies allowed.'
            : ''}
      </span>
    </section>
  );
}
