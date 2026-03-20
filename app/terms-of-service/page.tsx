import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import { COMPANY } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Terms of Service | Abstriq',
  description:
    'Terms of Service for Abstriq Technologies Pvt. Ltd. — governing the use of our website and technology services. Read our full terms, payment policies, and IP ownership clauses.',
  alternates: { canonical: `${COMPANY.siteUrl}/terms-of-service` },
  robots: { index: true, follow: true },
};

const SECTIONS = [
  { id: 'agreement', title: 'Agreement to Terms' },
  { id: 'services', title: 'Services' },
  { id: 'intellectual-property', title: 'Intellectual Property' },
  { id: 'client-responsibilities', title: 'Client Responsibilities' },
  { id: 'payment-terms', title: 'Payment Terms' },
  { id: 'confidentiality', title: 'Confidentiality' },
  { id: 'limitation-of-liability', title: 'Limitation of Liability' },
  { id: 'indemnification', title: 'Indemnification' },
  { id: 'dispute-resolution', title: 'Dispute Resolution' },
  { id: 'governing-law', title: 'Governing Law' },
  { id: 'termination', title: 'Termination' },
  { id: 'contact', title: 'Contact' },
];

export default function TermsOfServicePage() {
  return (
    <div className="pt-24 pb-14 sm:pt-32 sm:pb-20 min-h-screen bg-white">
      <div className="section-container">
        <Breadcrumbs crumbs={[{ name: 'Terms of Service', href: '/terms-of-service' }]} />
        <div className="mt-8 mb-10">
          <div className="section-badge mb-4">Legal</div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-gray-900 mb-3">
            Terms of Service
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

              <section id="agreement" className="mb-10">
                <h2>1. Agreement to Terms</h2>
                <p>
                  By accessing this website or engaging Abstriq Technologies Pvt. Ltd.
                  (&ldquo;Abstriq,&rdquo; &ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) for
                  technology services, you agree to be bound by these Terms of Service
                  (&ldquo;Terms&rdquo;). If you do not agree to any part of these Terms, you must
                  not use our website or engage our services.
                </p>
                <p>
                  These Terms constitute the entire agreement between you and Abstriq regarding
                  general use of our website and form the baseline for all service engagements.
                  Specific project terms are governed by separately executed Statements of Work
                  (SOWs) or Service Agreements, which supersede these Terms where they conflict.
                </p>
                <p>
                  We reserve the right to update these Terms at any time. Material changes will
                  be communicated via email to active clients. Continued use of our services
                  after an update constitutes acceptance of the revised Terms.
                </p>
              </section>

              <section id="services" className="mb-10">
                <h2>2. Services</h2>
                <p>
                  Abstriq provides technology services including but not limited to: custom
                  software development, web application development, mobile application
                  development, artificial intelligence and machine learning solutions, industrial
                  automation and IIoT implementation, e-commerce development, and
                  CRM/ERP consulting and customization.
                </p>
                <p>
                  All services are delivered according to the specific scope, timelines,
                  deliverables, and pricing defined in a signed Statement of Work (SOW) or
                  Service Agreement. No work will commence without a signed agreement and the
                  initial payment milestone being received.
                </p>
                <p>
                  We reserve the right to decline any project request at our discretion, with or
                  without explanation, provided no contract has been executed.
                </p>
              </section>

              <section id="intellectual-property" className="mb-10">
                <h2>3. Intellectual Property</h2>
                <p>
                  <strong>Client-Owned Deliverables</strong>: Upon receipt of full payment as
                  specified in the applicable SOW, the client receives full and exclusive
                  ownership of all custom code, design assets, documentation, and other
                  deliverables created specifically for their project. This transfer is permanent
                  and irrevocable.
                </p>
                <p>
                  <strong>Abstriq-Retained Assets</strong>: Abstriq retains all ownership rights
                  to pre-existing tools, frameworks, libraries, methodologies, internal processes,
                  and any open-source components (subject to their respective licenses) used in
                  delivering your project. You receive a perpetual, royalty-free license to use
                  these components as integrated into your deliverables.
                </p>
                <p>
                  <strong>Portfolio Rights</strong>: Unless explicitly prohibited in writing, we
                  reserve the right to list your project in our portfolio, publish case studies
                  describing our work, and reference the engagement in sales and marketing
                  materials. We will always seek your approval before publishing specific details
                  about your business.
                </p>
              </section>

              <section id="client-responsibilities" className="mb-10">
                <h2>4. Client Responsibilities</h2>
                <p>
                  A successful engagement requires active participation from both parties.
                  As a client, you agree to:
                </p>
                <ul>
                  <li>
                    Provide all required content, assets, credentials, and access in a timely
                    manner as outlined in the project timeline
                  </li>
                  <li>
                    Designate a single point of contact with authority to make decisions and
                    approve deliverables
                  </li>
                  <li>
                    Provide feedback and approvals within agreed review windows (typically 5
                    business days). Delayed feedback may cause timeline extensions at no
                    additional charge for brief delays, or require re-scoping for significant delays
                  </li>
                  <li>
                    Make payments according to the schedule defined in the SOW
                  </li>
                  <li>
                    Ensure that any third-party materials you provide (content, images, data)
                    do not infringe on third-party intellectual property rights
                  </li>
                  <li>
                    Use all deliverables in compliance with applicable laws and regulations
                  </li>
                </ul>
              </section>

              <section id="payment-terms" className="mb-10">
                <h2>5. Payment Terms</h2>
                <p>
                  <strong>Standard Payment Schedule</strong>: Unless otherwise agreed in writing,
                  our standard payment structure is: 40% due upon project kickoff, 30% due at the
                  agreed midpoint milestone, and 30% due upon final delivery and acceptance.
                </p>
                <p>
                  <strong>Late Payments</strong>: Invoices not paid within 14 days of the due
                  date will accrue interest at 1.5% per month (18% per annum) on the outstanding
                  balance. We reserve the right to pause work on any project with overdue
                  invoices until payment is received.
                </p>
                <p>
                  <strong>Currency</strong>: Invoices to clients based in India are denominated
                  in Indian Rupees (INR). Invoices to international clients are denominated in
                  US Dollars (USD) unless otherwise agreed. Exchange rates used are the
                  prevailing rate on the invoice date.
                </p>
                <p>
                  <strong>Refunds</strong>: All payments made are non-refundable except where
                  Abstriq has materially breached the SOW and failed to remedy the breach within
                  30 days of written notice.
                </p>
              </section>

              <section id="confidentiality" className="mb-10">
                <h2>6. Confidentiality</h2>
                <p>
                  Both parties agree to keep all Confidential Information (including but not
                  limited to business strategies, technical specifications, pricing, customer data,
                  source code in progress, and trade secrets) strictly confidential and not to
                  disclose it to any third party without prior written consent.
                </p>
                <p>
                  A formal Non-Disclosure Agreement (NDA) can be signed upon request — even
                  before the first discovery call. We treat all client information as confidential
                  regardless of whether a formal NDA is in place.
                </p>
                <p>
                  Confidentiality obligations survive the termination of any agreement by a
                  period of <strong>three (3) years</strong>. Exceptions apply for information
                  that: (a) is already publicly known, (b) was already known to the receiving
                  party, (c) is independently developed, or (d) is required to be disclosed by law.
                </p>
              </section>

              <section id="limitation-of-liability" className="mb-10">
                <h2>7. Limitation of Liability</h2>
                <p>
                  To the maximum extent permitted by applicable law, Abstriq&rsquo;s total
                  cumulative liability to you for any claims arising out of or related to our
                  services or these Terms is limited to the total amount paid by you to Abstriq
                  in the <strong>three (3) calendar months</strong> immediately preceding the
                  event giving rise to the claim.
                </p>
                <p>
                  Abstriq shall not be liable for any indirect, incidental, special, consequential,
                  punitive, or exemplary damages, including but not limited to: loss of profits,
                  loss of data, loss of goodwill, loss of business opportunity, or cost of
                  substitute services, even if Abstriq has been advised of the possibility of
                  such damages.
                </p>
                <p>
                  Nothing in these Terms limits liability that cannot be limited under applicable
                  law, including liability for fraud, death, or personal injury caused by
                  negligence.
                </p>
              </section>

              <section id="indemnification" className="mb-10">
                <h2>8. Indemnification</h2>
                <p>
                  You agree to indemnify, defend, and hold harmless Abstriq, its directors,
                  employees, contractors, and agents from and against any third-party claims,
                  damages, losses, liabilities, costs, and expenses (including reasonable
                  legal fees) arising from or related to:
                </p>
                <ul>
                  <li>Your breach of these Terms or any applicable law</li>
                  <li>
                    Your misuse or unauthorized use of our deliverables
                  </li>
                  <li>
                    Third-party intellectual property infringement caused by materials you
                    provided to us
                  </li>
                  <li>
                    Your products or services that incorporate our deliverables causing harm
                    to end users
                  </li>
                </ul>
              </section>

              <section id="dispute-resolution" className="mb-10">
                <h2>9. Dispute Resolution</h2>
                <p>
                  <strong>Good-Faith Negotiation</strong>: Before initiating any formal
                  proceeding, both parties agree to attempt to resolve disputes through good-faith
                  negotiation. The disputing party must provide written notice of the dispute,
                  and both parties will have <strong>30 days</strong> to reach a mutually
                  agreeable resolution.
                </p>
                <p>
                  <strong>Arbitration</strong>: If good-faith negotiation fails, all disputes
                  will be resolved by binding arbitration in Gurugram, Haryana, India, under
                  the Arbitration and Conciliation Act, 1996 (as amended). The arbitration will
                  be conducted by a sole arbitrator mutually agreed upon by both parties. The
                  language of arbitration shall be English. The arbitral award shall be final
                  and binding.
                </p>
                <p>
                  Neither party shall commence litigation in any court except to enforce an
                  arbitral award or to seek emergency interim relief pending arbitration.
                </p>
              </section>

              <section id="governing-law" className="mb-10">
                <h2>10. Governing Law</h2>
                <p>
                  These Terms and any disputes arising from them are governed by and construed
                  in accordance with the laws of the Republic of India, without regard to its
                  conflict of law provisions.
                </p>
                <p>
                  Subject to the arbitration clause above, both parties submit to the exclusive
                  jurisdiction of the competent courts of Gurugram, Haryana, India for any
                  matters not subject to arbitration.
                </p>
              </section>

              <section id="termination" className="mb-10">
                <h2>11. Termination</h2>
                <p>
                  Either party may terminate an active service engagement by providing
                  <strong> 30 days&rsquo; written notice</strong> to the other party.
                </p>
                <p>
                  Upon termination: Abstriq will deliver all work completed to the date of
                  termination in whatever state it exists (&ldquo;as-is&rdquo;). The client will
                  owe payment for all work completed up to the termination date, calculated on a
                  pro-rata basis against the agreed SOW value.
                </p>
                <p>
                  Abstriq may terminate immediately and without notice if the client: fails to
                  pay an overdue invoice after a 14-day cure period, engages in fraudulent
                  activity, or requests that we perform work that is illegal or unethical.
                </p>
                <p>
                  Sections covering Intellectual Property, Confidentiality, Limitation of
                  Liability, Indemnification, Dispute Resolution, and Governing Law survive
                  termination of any agreement.
                </p>
              </section>

              <section id="contact" className="mb-2">
                <h2>12. Contact</h2>
                <p>
                  For any questions about these Terms of Service, to request an NDA, or to
                  discuss a service engagement:
                </p>
                <div className="bg-gray-50 rounded-xl p-5 mt-2 not-prose">
                  <p className="font-semibold text-gray-900 mb-1">
                    Abstriq Technologies Pvt. Ltd.
                  </p>
                  <p className="text-sm text-gray-600 mb-0.5">
                    {COMPANY.address.line1}, {COMPANY.address.line2}, India
                  </p>
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="text-sm text-orange-500 hover:text-orange-600 block mb-0.5"
                  >
                    {COMPANY.email}
                  </a>
                  <Link
                    href="/contact"
                    className="text-sm text-orange-500 hover:text-orange-600"
                  >
                    abstriq.com/contact
                  </Link>
                </div>
              </section>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
