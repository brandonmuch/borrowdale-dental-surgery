import type { Metadata } from 'next';
import './globals.css';
import './original-site.css';
import './original-site-structure.css';
import './refinements.css';
import './borrowdale-overrides.css';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { BreathingMotion } from '@/components/ui/BreathingMotion';

export const metadata: Metadata = {
  title: {
    default: 'Borrowdale Dental Surgery | Dental Care in Harare',
    template: '%s | Borrowdale Dental Surgery',
  },
  description:
    'Dental care at Sam Levy’s Village in Borrowdale, Harare. Explore services, medical aid information and appointment details.',
  metadataBase: new URL('https://borrowdale-dental-surgery.brandonmuchenje01.workers.dev'),
  alternates: { canonical: './' },
  robots: { index: true, follow: true },
  icons: {
    icon: '/images/favicon.ico',
    shortcut: '/images/favicon.ico',
  },
  openGraph: {
    title: 'Borrowdale Dental Surgery',
    description: 'Dental care at Sam Levy’s Village in Borrowdale, Harare.',
    url: 'https://borrowdale-dental-surgery.brandonmuchenje01.workers.dev',
    siteName: 'Borrowdale Dental Surgery',
    locale: 'en_ZW',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <BreathingMotion />
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
