import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { RevealMotion } from "@/components/RevealMotion";

export const metadata: Metadata = {
  metadataBase: new URL("https://borrowdale-dental-surgery.brandonmuchenje01.workers.dev"),
  title: {
    default: "Borrowdale Dental Surgery | Family Dental Care in Harare",
    template: "%s | Borrowdale Dental Surgery"
  },
  description: "Personalised family dental care at Sam Levy's Village in Borrowdale, Harare. Explore dental services, medical aid information and appointment details.",
  openGraph: {
    title: "Borrowdale Dental Surgery",
    description: "Personalised family dental care in Borrowdale, Harare.",
    url: "https://borrowdale-dental-surgery.brandonmuchenje01.workers.dev",
    siteName: "Borrowdale Dental Surgery",
    locale: "en_ZW",
    type: "website"
  },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.svg" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteHeader />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <SiteFooter />
        <RevealMotion />
      </body>
    </html>
  );
}
