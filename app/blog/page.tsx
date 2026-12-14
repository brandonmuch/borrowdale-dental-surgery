import Link from 'next/link';
import { BlurText } from '@/components/ui/BlurText';

export const metadata = {
  title: 'Patient Information',
  description: 'Information about visiting Borrowdale Dental Surgery in Sam Levy’s Village, Harare.',
};

export default function BlogPage() {
  return (
    <div className="blog-page">
      <div className="site-container">
        <div className="blog-page__heading">
          <h1><BlurText text="Patient information" delay={70} /></h1>
          <p>
            We are preparing useful information about dental services, preventive care and
            visiting the practice. For a question about your treatment or appointment, contact
            the team directly.
          </p>
          <Link className="site-button" href="/contact">
            Contact the practice
          </Link>
        </div>
      </div>
    </div>
  );
}
