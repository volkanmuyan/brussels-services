import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';

export const metadata = {
  title: 'Privacy Policy — BruxServices',
};

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <Link href="/" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-700 mb-8 transition-colors">
        <ChevronLeft className="w-4 h-4" />
        Back to home
      </Link>

      <div className="prose prose-slate max-w-none">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Privacy Policy</h1>
        <p className="text-slate-500 text-sm mb-8">Last updated: 9 June 2025</p>

        <div className="space-y-8 text-slate-700 leading-relaxed">

          <section>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">1. Who We Are</h2>
            <p>
              BruxServices (&quot;we&quot;, &quot;our&quot;, &quot;us&quot;) is a local services directory platform connecting
              residents of the Brussels-Capital Region with local service providers.
            </p>
            <p className="mt-2">
              <strong>Contact:</strong><br />
              BruxServices<br />
              Rue de la Loi 42, 1000 Brussels, Belgium<br />
              Email: <a href="mailto:hello@bruxservices.be" className="text-blue-600 hover:underline">hello@bruxservices.be</a><br />
              Phone: <a href="tel:+3221234567" className="text-blue-600 hover:underline">+32 2 123 45 67</a>
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">2. What Data We Collect</h2>
            <p>We collect the following personal data:</p>
            <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
              <li><strong>Quote requests:</strong> Name, email address, phone number, commune, service description, and optionally a photo.</li>
              <li><strong>Provider listings:</strong> Business name, contact details, KBO/VAT number, service categories, and description.</li>
              <li><strong>Usage data:</strong> Pages visited, browser type, and IP address (anonymised) collected via cookies.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">3. Legal Basis (GDPR Article 6)</h2>
            <ul className="list-disc list-inside space-y-1 text-sm">
              <li><strong>Contractual necessity:</strong> Processing quote requests and provider registrations.</li>
              <li><strong>Legitimate interests:</strong> Platform security, fraud prevention, and improving our service.</li>
              <li><strong>Consent:</strong> Analytics cookies and marketing communications (where you have opted in).</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">4. How We Use Your Data</h2>
            <ul className="list-disc list-inside space-y-1 text-sm">
              <li>To connect customers with suitable service providers.</li>
              <li>To display provider profiles on the platform.</li>
              <li>To respond to enquiries and support requests.</li>
              <li>To improve the platform&apos;s functionality and user experience.</li>
              <li>To comply with legal obligations under Belgian and EU law.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">5. Data Retention</h2>
            <p>
              We retain personal data only as long as necessary for the purposes described above.
              Quote requests are kept for 12 months. Provider listings remain active until the
              provider requests removal. Usage logs are anonymised after 90 days.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">6. Sharing Your Data</h2>
            <p>
              We do not sell personal data to third parties. We may share data with:
            </p>
            <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
              <li>Service providers on the platform (quote request details, with your consent).</li>
              <li>Hosting and infrastructure providers (data processed within the EU/EEA).</li>
              <li>Authorities, when required by law.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">7. Your Rights (GDPR)</h2>
            <p>Under the General Data Protection Regulation, you have the right to:</p>
            <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
              <li><strong>Access</strong> the personal data we hold about you.</li>
              <li><strong>Rectify</strong> inaccurate or incomplete data.</li>
              <li><strong>Erase</strong> your data (&quot;right to be forgotten&quot;).</li>
              <li><strong>Restrict</strong> or <strong>object</strong> to processing.</li>
              <li><strong>Data portability</strong> — receive your data in a structured format.</li>
              <li><strong>Withdraw consent</strong> at any time (where processing is consent-based).</li>
            </ul>
            <p className="mt-3">
              To exercise any of these rights, email us at{' '}
              <a href="mailto:hello@bruxservices.be" className="text-blue-600 hover:underline">
                hello@bruxservices.be
              </a>
              . We will respond within 30 days.
            </p>
            <p className="mt-2 text-sm">
              You also have the right to lodge a complaint with the Belgian Data Protection Authority (APD/GBA):{' '}
              <a href="https://www.dataprotectionauthority.be" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                dataprotectionauthority.be
              </a>
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">8. Cookies</h2>
            <p>
              We use cookies to remember your language preference and analyse platform usage.
              See our{' '}
              <Link href="/cookies" className="text-blue-600 hover:underline">Cookie Policy</Link>{' '}
              for full details.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">9. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. The &quot;last updated&quot; date at the
              top of this page will reflect any changes. Continued use of BruxServices after
              changes are posted constitutes acceptance of the updated policy.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">10. Contact</h2>
            <p>
              For any privacy-related questions or requests, please contact our Data Protection
              point of contact at:{' '}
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
