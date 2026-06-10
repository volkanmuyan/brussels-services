import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';

export const metadata = {
  title: 'Terms of Service — BruxServices',
};

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <Link href="/" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-700 mb-8 transition-colors">
        <ChevronLeft className="w-4 h-4" />
        Back to home
      </Link>

      <div className="prose prose-slate max-w-none">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Terms of Service</h1>
        <p className="text-slate-500 text-sm mb-8">Last updated: 9 June 2025</p>

        <div className="space-y-8 text-slate-700 leading-relaxed">

          <section>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">1. Agreement</h2>
            <p>
              By accessing or using BruxServices (&quot;the Platform&quot;), you agree to be bound by
              these Terms of Service. If you do not agree, please do not use the Platform.
              BruxServices is operated by BruxServices BV, registered in Belgium.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">2. The Platform</h2>
            <p>
              BruxServices is a directory and lead-generation platform. We connect residents
              of the Brussels-Capital Region with local service providers. We are not a party
              to any contract formed between a customer and a service provider, and we are not
              responsible for the quality, safety, or legality of services provided.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">3. Provider Listings</h2>
            <ul className="list-disc list-inside space-y-1 text-sm">
              <li>Listing on BruxServices is free of charge in the standard tier.</li>
              <li>Providers must provide accurate and truthful information.</li>
              <li>Providers who submit a KBO/VAT number consent to its display on their profile.</li>
              <li>We reserve the right to remove listings that violate these terms or applicable law.</li>
              <li>Featured placements (paid tier, coming soon) are subject to separate commercial terms.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">4. Quote Requests</h2>
            <p>
              Submitting a quote request does not create a binding contract. It is an expression
              of interest. Any agreement for services is solely between the customer and the
              provider. BruxServices does not guarantee a response from any provider.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">5. Prohibited Use</h2>
            <p>You may not use the Platform to:</p>
            <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
              <li>Submit false or misleading information.</li>
              <li>Scrape, crawl, or copy content without written permission.</li>
              <li>Interfere with the Platform&apos;s operation or security.</li>
              <li>Advertise services that are illegal under Belgian or EU law.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">6. Intellectual Property</h2>
            <p>
              All content on BruxServices — including design, text, and code — is the property
              of BruxServices or its licensors. Provider logos and descriptions remain the
              property of the respective providers.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">7. Disclaimer of Liability</h2>
            <p>
              BruxServices provides the Platform &quot;as is&quot;. We make no warranties regarding
              the accuracy of provider listings, the outcome of quote requests, or uninterrupted
              access to the Platform. To the maximum extent permitted by Belgian law, we exclude
              liability for indirect or consequential damages.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">8. Governing Law</h2>
            <p>
              These Terms are governed by Belgian law. Any disputes shall be submitted to the
              competent courts of Brussels, Belgium.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">9. Changes</h2>
            <p>
              We may update these Terms at any time. Continued use of the Platform after
              changes are posted constitutes acceptance of the updated Terms.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">10. Contact</h2>
            <p>
              Questions about these Terms? Contact us at{' '}
              <a href="mailto:hello@bruxservices.be" className="text-blue-600 hover:underline">
                hello@bruxservices.be
              </a>
            </p>
          </section>

        </div>
      </div>
    </div>
  );
}
