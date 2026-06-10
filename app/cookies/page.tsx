import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';

export const metadata = {
  title: 'Cookie Policy — BruxServices',
};

export default function CookiesPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <Link href="/" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-700 mb-8 transition-colors">
        <ChevronLeft className="w-4 h-4" />
        Back to home
      </Link>

      <div className="prose prose-slate max-w-none">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Cookie Policy</h1>
        <p className="text-slate-500 text-sm mb-8">Last updated: 9 June 2025</p>

        <div className="space-y-8 text-slate-700 leading-relaxed">

          <section>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">1. What Are Cookies?</h2>
            <p>
              Cookies are small text files placed on your device when you visit a website. They
              allow the site to remember information about your visit, such as your preferred
              language or whether you have previously visited the site.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">2. Cookies We Use</h2>

            <div className="overflow-x-auto mt-3">
              <table className="w-full text-sm border border-slate-200 rounded-xl overflow-hidden">
                <thead className="bg-slate-100">
                  <tr>
                    <th className="text-left px-4 py-2.5 font-semibold text-slate-700">Name</th>
                    <th className="text-left px-4 py-2.5 font-semibold text-slate-700">Type</th>
                    <th className="text-left px-4 py-2.5 font-semibold text-slate-700">Purpose</th>
                    <th className="text-left px-4 py-2.5 font-semibold text-slate-700">Duration</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr className="bg-white">
                    <td className="px-4 py-2.5 font-mono text-xs text-slate-600">locale</td>
                    <td className="px-4 py-2.5">
                      <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 text-xs rounded-full font-medium">Essential</span>
                    </td>
                    <td className="px-4 py-2.5 text-slate-600">Remembers your preferred language (EN / FR / NL)</td>
                    <td className="px-4 py-2.5 text-slate-500">1 year</td>
                  </tr>
                  <tr className="bg-slate-50">
                    <td className="px-4 py-2.5 font-mono text-xs text-slate-600">_bs_session</td>
                    <td className="px-4 py-2.5">
                      <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 text-xs rounded-full font-medium">Essential</span>
                    </td>
                    <td className="px-4 py-2.5 text-slate-600">Maintains your session and security token</td>
                    <td className="px-4 py-2.5 text-slate-500">Session</td>
                  </tr>
                  <tr className="bg-white">
                    <td className="px-4 py-2.5 font-mono text-xs text-slate-600">_bs_analytics</td>
                    <td className="px-4 py-2.5">
                      <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded-full font-medium">Analytics</span>
                    </td>
                    <td className="px-4 py-2.5 text-slate-600">Anonymous usage statistics (pages viewed, search terms) to improve the platform</td>
                    <td className="px-4 py-2.5 text-slate-500">13 months</td>
                  </tr>
                  <tr className="bg-slate-50">
                    <td className="px-4 py-2.5 font-mono text-xs text-slate-600">_bs_prefs</td>
                    <td className="px-4 py-2.5">
                      <span className="px-2 py-0.5 bg-purple-100 text-purple-700 text-xs rounded-full font-medium">Functional</span>
                    </td>
                    <td className="px-4 py-2.5 text-slate-600">Saves your last-used commune and category filters</td>
                    <td className="px-4 py-2.5 text-slate-500">30 days</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">3. Cookie Categories</h2>

            <div className="space-y-4">
              <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                <h3 className="font-semibold text-emerald-800 mb-1">Essential Cookies</h3>
                <p className="text-sm text-emerald-700">
                  Required for the platform to function. These cannot be disabled. They do not
                  collect any personal data for marketing purposes.
                </p>
              </div>

              <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
                <h3 className="font-semibold text-blue-800 mb-1">Analytics Cookies</h3>
                <p className="text-sm text-blue-700">
                  Help us understand how visitors interact with BruxServices. All data is
                  anonymised — we cannot identify individual users. Requires your consent.
                </p>
              </div>

              <div className="p-4 bg-purple-50 rounded-xl border border-purple-100">
                <h3 className="font-semibold text-purple-800 mb-1">Functional Cookies</h3>
                <p className="text-sm text-purple-700">
                  Remember your preferences to personalise your experience. Requires your consent.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">4. Legal Basis</h2>
            <p>
              Essential cookies are placed on the basis of our <strong>legitimate interests</strong> in
              operating a secure and functional platform. Analytics and functional cookies are
              placed only with your <strong>consent</strong> (GDPR Article 6(1)(a)), which you may
              withdraw at any time.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">5. Managing Cookies</h2>
            <p>
              You can manage or disable cookies at any time through your browser settings.
              Note that disabling essential cookies may affect platform functionality.
            </p>
            <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
              <li><a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Chrome</a></li>
              <li><a href="https://support.mozilla.org/en-US/kb/cookies-information-websites-store-on-your-computer" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Firefox</a></li>
              <li><a href="https://support.apple.com/en-gb/guide/safari/sfri11471/mac" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Safari</a></li>
              <li><a href="https://support.microsoft.com/en-us/windows/manage-cookies-in-microsoft-edge-168dab11-0753-043d-7c16-ede5947fc64d" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Microsoft Edge</a></li>
            </ul>
            <p className="mt-3 text-sm">
              You can also opt out of analytics tracking via the{' '}
              <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                Google Analytics Opt-out Browser Add-on
              </a>{' '}
              if applicable.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">6. Third-Party Cookies</h2>
            <p>
              At this time, BruxServices does not use third-party advertising or social media
              tracking cookies. If this changes, this policy will be updated accordingly.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">7. Contact</h2>
            <p>
              Questions about cookies or this policy? Contact us at{' '}
              <a href="mailto:hello@bruxservices.be" className="text-blue-600 hover:underline">
                hello@bruxservices.be
              </a>{' '}
              or read our full{' '}
              <Link href="/privacy" className="text-blue-600 hover:underline">Privacy Policy</Link>.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
}
