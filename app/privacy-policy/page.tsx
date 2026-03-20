import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import { COMPANY } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Privacy Policy | Abstriq',
  description:
    'Abstriq Technologies privacy policy — GDPR-compliant. Learn how we collect, use, and protect your personal data when you use our website and services.',
  alternates: { canonical: `${COMPANY.siteUrl}/privacy-policy` },
  robots: { index: true, follow: true },
};

const SECTIONS = [
  { id: 'introduction', title: 'Introduction' },
  { id: 'information-we-collect', title: 'Information We Collect' },
  { id: 'how-we-use', title: 'How We Use Your Information' },
  { id: 'legal-basis', title: 'Legal Basis for Processing (GDPR)' },
  { id: 'data-sharing', title: 'Data Sharing and Third Parties' },
  { id: 'data-retention', title: 'Data Retention' },
  { id: 'your-rights', title: 'Your Rights' },
  { id: 'cookies', title: 'Cookies Policy' },
  { id: 'international-transfers', title: 'International Data Transfers' },
  { id: 'security', title: 'Security Measures' },
  { id: 'childrens-privacy', title: "Children's Privacy" },
  { id: 'changes', title: 'Changes to This Policy' },
  { id: 'contact', title: 'Contact & Data Controller' },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-24 pb-14 sm:pt-32 sm:pb-20 min-h-screen bg-white">
      <div className="section-container">
        <Breadcrumbs crumbs={[{ name: 'Privacy Policy', href: '/privacy-policy' }]} />
        <div className="mt-8 mb-10">
          <div className="section-badge mb-4">Legal</div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-gray-900 mb-3">
            Privacy Policy
          </h1>
          <p className="text-gray-500">
            Last updated: <strong>March 17, 2025</strong>
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 items-start">
          {/* STICKY TOC */}
          <aside className="w-full lg:w-64 flex-shrink-0 lg:sticky lg:top-28">
            <div className="glass-card p-5">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">
                Contents
              </p>
              <nav className="space-y-1">
                {SECTIONS.map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="block text-sm text-gray-600 hover:text-orange-500 py-1 transition-colors leading-snug"
                  >
                    {s.title}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          {/* CONTENT */}
          <div className="flex-1 min-w-0">
            <div className="glass-card p-8 sm:p-10 prose-abstriq">

              <section id="introduction" className="mb-10">
                <h2>1. Introduction</h2>
                <p>
                  Abstriq Technologies Pvt. Ltd. (&ldquo;Abstriq,&rdquo; &ldquo;we,&rdquo; &ldquo;our,&rdquo; or
                  &ldquo;us&rdquo;) is an India-based technology services company serving clients in
                  India, the United States, and the European Union. We are committed to
                  protecting your personal data and your right to privacy.
                </p>
                <p>
                  This Privacy Policy explains what information we collect when you visit{' '}
                  <Link href="/" className="text-orange-500 hover:text-orange-600">
                    abstriq.com
                  </Link>{' '}
                  or use our services, why we collect it, how we use it, and your rights
                  regarding that data.
                </p>
                <p>
                  This policy is designed to be fully compliant with the General Data Protection
                  Regulation (GDPR), the California Consumer Privacy Act (CCPA), and India&rsquo;s
                  Digital Personal Data Protection Act (DPDPA).
                </p>
              </section>

              <section id="information-we-collect" className="mb-10">
                <h2>2. Information We Collect</h2>
                <p>We collect the following categories of personal data:</p>
                <h3>Information You Provide Directly</h3>
                <p>
                  When you complete our contact form, we collect: your full name, business
                  email address, phone number (optional), company name, project details, budget
                  range, and any message content you submit.
                </p>
                <h3>Usage and Analytics Data</h3>
                <p>
                  We collect anonymized data about how visitors interact with our website,
                  including pages visited, time on site, referral sources, and general geographic
                  region. This data is aggregated and cannot be used to identify any individual.
                </p>
                <h3>Cookies</h3>
                <p>
                  We use three types of cookies: session cookies (essential for site
                  functionality, deleted when you close your browser), preference cookies
                  (remember your settings), and analytics cookies (track anonymized usage
                  patterns to improve our site). See Section 8 for full cookie details.
                </p>
                <h3>IP Addresses</h3>
                <p>
                  IP addresses are collected and immediately anonymized by removing the last
                  octet. We use this solely for geographic analytics and security purposes.
                </p>
              </section>

              <section id="how-we-use" className="mb-10">
                <h2>3. How We Use Your Information</h2>
                <p>We use the information we collect to:</p>
                <ul>
                  <li>Respond to your inquiries and service requests in a timely manner</li>
                  <li>Send project-related communications and status updates</li>
                  <li>Provide the services you have engaged us for under a contract</li>
                  <li>Improve our website experience, content, and service offerings</li>
                  <li>Send occasional newsletters or product updates (only with your consent)</li>
                  <li>Comply with legal obligations and enforce our terms</li>
                  <li>Detect and prevent fraud, abuse, and security threats</li>
                </ul>
                <p>
                  We do not use your data for automated decision-making or profiling that
                  produces legal or similarly significant effects.
                </p>
              </section>

              <section id="legal-basis" className="mb-10">
                <h2>4. Legal Basis for Processing (GDPR)</h2>
                <p>
                  For individuals in the European Economic Area (EEA) and United Kingdom, we
                  process your personal data under the following legal bases under GDPR:
                </p>
                <ul>
                  <li>
                    <strong>Consent (Article 6(1)(a))</strong> — Where you have given us
                    specific, informed consent (e.g., newsletter subscription, analytics
                    cookies).
                  </li>
                  <li>
                    <strong>Legitimate Interests (Article 6(1)(f))</strong> — To improve our
                    services, prevent fraud, and conduct anonymized analytics. We always balance
                    these interests against your fundamental rights.
                  </li>
                  <li>
                    <strong>Contractual Necessity (Article 6(1)(b))</strong> — To fulfill our
                    obligations under a service contract with you or your organization.
                  </li>
                  <li>
                    <strong>Legal Obligation (Article 6(1)(c))</strong> — Where we are required
                    by law to process or retain certain data.
                  </li>
                </ul>
              </section>

              <section id="data-sharing" className="mb-10">
                <h2>5. Data Sharing and Third Parties</h2>
                <p>
                  <strong>We do not sell, rent, or trade your personal data — ever.</strong>
                </p>
                <p>
                  We may share data with the following categories of service providers, all of
                  whom are bound by Data Processing Agreements (DPAs):
                </p>
                <ul>
                  <li>
                    <strong>Google Analytics</strong> — Anonymized website usage analytics.
                    IP anonymization is enabled. Data stored in the EU.
                  </li>
                  <li>
                    <strong>Vercel</strong> — Website hosting infrastructure. Data processed
                    under a GDPR-compliant DPA.
                  </li>
                  <li>
                    <strong>Email service providers</strong> — For transactional emails
                    (inquiry responses, project communications). We use GDPR-compliant providers.
                  </li>
                </ul>
                <p>
                  We may also disclose data when required by law, court order, or governmental
                  authority, or to protect the rights and safety of Abstriq or third parties.
                </p>
              </section>

              <section id="data-retention" className="mb-10">
                <h2>6. Data Retention</h2>
                <p>We retain personal data only for as long as necessary:</p>
                <ul>
                  <li>
                    <strong>Contact form submissions</strong> — 2 years from the date of
                    submission, unless you become a client.
                  </li>
                  <li>
                    <strong>Analytics data</strong> — 14 months, after which it is automatically
                    deleted from Google Analytics.
                  </li>
                  <li>
                    <strong>Project and contract data</strong> — Duration of the contract plus
                    3 years, as required for legal and accounting purposes.
                  </li>
                  <li>
                    <strong>Newsletter subscriptions</strong> — Until you unsubscribe.
                  </li>
                </ul>
                <p>
                  After retention periods expire, data is securely deleted or anonymized.
                </p>
              </section>

              <section id="your-rights" className="mb-10">
                <h2>7. Your Rights</h2>
                <p>
                  Depending on your location, you have the following rights regarding your
                  personal data:
                </p>
                <ul>
                  <li><strong>Right to Access</strong> — Request a copy of the data we hold about you.</li>
                  <li><strong>Right to Rectification</strong> — Correct inaccurate or incomplete data.</li>
                  <li><strong>Right to Erasure</strong> — Request deletion of your personal data (&ldquo;right to be forgotten&rdquo;).</li>
                  <li><strong>Right to Data Portability</strong> — Receive your data in a structured, machine-readable format.</li>
                  <li><strong>Right to Restriction</strong> — Request that we limit how we process your data.</li>
                  <li><strong>Right to Object</strong> — Object to processing based on legitimate interests.</li>
                  <li><strong>Right to Withdraw Consent</strong> — Withdraw any previously given consent at any time.</li>
                </ul>
                <p>
                  To exercise any of these rights, email us at{' '}
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="text-orange-500 hover:text-orange-600"
                  >
                    {COMPANY.email}
                  </a>{' '}
                  with the subject line &ldquo;Data Rights Request.&rdquo; We will respond within 30
                  days (GDPR standard).
                </p>
              </section>

              <section id="cookies" className="mb-10">
                <h2>8. Cookies Policy</h2>
                <p>We use the following categories of cookies:</p>
                <ul>
                  <li>
                    <strong>Essential Cookies</strong> — Required for basic website functionality.
                    These cannot be disabled. They include session management and security tokens.
                  </li>
                  <li>
                    <strong>Analytics Cookies</strong> — Help us understand how visitors use our
                    site (Google Analytics, anonymized). You can opt out via our cookie consent
                    banner or Google&rsquo;s opt-out browser add-on.
                  </li>
                </ul>
                <p>
                  We do not use advertising cookies, tracking pixels, or retargeting cookies of
                  any kind. Our cookie consent banner appears on first visit to all EU users and
                  provides granular control.
                </p>
              </section>

              <section id="international-transfers" className="mb-10">
                <h2>9. International Data Transfers</h2>
                <p>
                  Abstriq is headquartered in India and serves clients in the EU, US, and India.
                  When we transfer data internationally, we apply appropriate safeguards:
                </p>
                <ul>
                  <li>
                    <strong>EU transfers</strong> — We rely on Standard Contractual Clauses (SCCs)
                    as approved by the European Commission, ensuring equivalent GDPR protections.
                  </li>
                  <li>
                    <strong>US transfers</strong> — We apply SCCs and contractual obligations
                    aligned with Privacy Shield successor frameworks.
                  </li>
                  <li>
                    <strong>India</strong> — Processing occurs in compliance with India&rsquo;s
                    Digital Personal Data Protection Act 2023 (DPDPA).
                  </li>
                </ul>
              </section>

              <section id="security" className="mb-10">
                <h2>10. Security Measures</h2>
                <p>
                  We implement industry-standard technical and organizational security measures:
                </p>
                <ul>
                  <li>HTTPS/TLS encryption for all data in transit</li>
                  <li>Data encrypted at rest using AES-256</li>
                  <li>Role-based access controls limiting data access to authorized personnel</li>
                  <li>Regular security audits and penetration testing</li>
                  <li>Multi-factor authentication for all internal systems</li>
                  <li>Data breach notification within 72 hours as required by GDPR Article 33</li>
                </ul>
                <p>
                  Despite these measures, no transmission over the internet is 100% secure. We
                  encourage you to use strong, unique passwords and to contact us immediately if
                  you suspect unauthorized use of your account.
                </p>
              </section>

              <section id="childrens-privacy" className="mb-10">
                <h2>11. Children&rsquo;s Privacy</h2>
                <p>
                  Our services are directed at businesses and professionals. We do not
                  knowingly collect personal data from individuals under the age of 16. If we
                  become aware that we have inadvertently collected data from a minor, we will
                  delete it immediately. If you believe we have collected data from a minor,
                  please contact us at{' '}
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="text-orange-500 hover:text-orange-600"
                  >
                    {COMPANY.email}
                  </a>
                  .
                </p>
              </section>

              <section id="changes" className="mb-10">
                <h2>12. Changes to This Policy</h2>
                <p>
                  We may update this Privacy Policy from time to time. For material changes —
                  those that significantly affect your rights or how we use your data — we will
                  notify you by email (if you are a subscriber or client) at least 14 days
                  before the changes take effect.
                </p>
                <p>
                  Non-material changes (formatting, clarifications) will be updated on this page
                  with a revised &ldquo;Last updated&rdquo; date. Continued use of our website or
                  services after the effective date constitutes acceptance of the updated policy.
                </p>
              </section>

              <section id="contact" className="mb-2">
                <h2>13. Contact &amp; Data Controller</h2>
                <p>
                  If you have any questions, concerns, or requests related to this Privacy
                  Policy, please contact our data protection team:
                </p>
                <div className="bg-gray-50 rounded-xl p-5 mt-2 not-prose">
                  <p className="font-semibold text-gray-900 mb-1">
                    Abstriq Technologies Pvt. Ltd.
                  </p>
                  <p className="text-sm text-gray-600 mb-0.5">Data Controller &amp; Privacy Inquiries</p>
                  <p className="text-sm text-gray-600 mb-0.5">
                    {COMPANY.address.line1}, {COMPANY.address.line2}
                  </p>
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="text-sm text-orange-500 hover:text-orange-600 block mb-0.5"
                  >
                    {COMPANY.email}
                  </a>
                  <a
                    href={`tel:${COMPANY.phone}`}
                    className="text-sm text-orange-500 hover:text-orange-600"
                  >
                    {COMPANY.phone}
                  </a>
                </div>
              </section>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
