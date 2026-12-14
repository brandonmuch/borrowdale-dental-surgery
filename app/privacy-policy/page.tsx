import Link from 'next/link';

export const metadata = {
  title: 'Privacy Notice | Borrowdale Dental Surgery',
  description: 'Information about contacting Borrowdale Dental Surgery through this website.',
};

export default function PrivacyPolicyPage() {
  return (
    <article className="privacy-policy-page min-h-screen px-6 pb-24 pt-32 md:px-10 md:pt-40">
      <div className="mx-auto max-w-3xl">
        <Link href="/" className="inline-flex items-center text-sm font-semibold text-[#6B4B78] underline underline-offset-4 hover:text-[#30133E]">
          Back to home
        </Link>

        <header className="mt-9">
          <h1 className="text-4xl font-semibold leading-tight tracking-[-0.045em] text-[#30133E] sm:text-5xl md:text-6xl">
            Privacy notice
          </h1>
          <p className="mt-5 text-sm leading-7 text-[#6B4B78]">
            Last updated: 14 December 2026
          </p>
          <p className="mt-6 text-base leading-8 text-[#45404A]">
            This page explains the basic ways information may be shared when you use this
            website or contact Borrowdale Dental Surgery. It is not a substitute for any
            additional privacy information the practice may provide when arranging or receiving
            dental care.
          </p>
        </header>

        <div className="privacy-policy-copy mt-10">
          <section>
            <h2>About this website</h2>
            <p>
              This website provides information about Borrowdale Dental Surgery, its services,
              medical aid arrangements and ways to contact the practice. It does not provide an
              online patient portal or accept online payments.
            </p>
          </section>

          <section>
            <h2>When you contact the practice</h2>
            <p>
              When you contact the practice by telephone, email or WhatsApp, the practice
              receives the contact details and message information you choose to share. Please
              avoid sending detailed medical or personal information through a general enquiry
              unless the practice has advised you how to share it.
            </p>
          </section>

          <section>
            <h2>External services</h2>
            <p>
              This website may link to external services, including WhatsApp and Sam Levy’s
              Village map. Those services operate independently and have their own privacy
              practices. Review their privacy information before sharing information with them.
            </p>
          </section>

          <section>
            <h2>Website operation</h2>
            <p>
              The website is hosted online and may rely on technical services to deliver pages,
              maintain availability and protect against misuse. Those providers may process
              technical connection information as part of delivering the website.
            </p>
          </section>

          <section>
            <h2>Questions about privacy</h2>
            <p>
              For a privacy-related question about an enquiry you have sent to the practice,
              contact Borrowdale Dental Surgery directly using the details below.
            </p>
            <p>
              Email: <a href="mailto:bdsborrowdale@gmail.com">bdsborrowdale@gmail.com</a>
              <br />
              Telephone: <a href="tel:+263242886340">(0242) 886340/2/3</a>
            </p>
          </section>
        </div>

        <div className="privacy-policy-note mt-12 rounded-2xl p-6 sm:p-8">
          <p className="text-sm leading-7 text-[#45404A]">
            Borrowdale Dental Surgery is located at Shop NB3 VOP 1-2, Sam Levy’s Village,
            Borrowdale, Harare, Zimbabwe.
          </p>
        </div>
      </div>
    </article>
  );
}
