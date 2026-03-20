'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import {
  MapPin,
  Mail,
  Phone,
  Clock,
  Globe,
  Linkedin,
  Twitter,
  Github,
  Instagram,
  CheckCircle,
  ChevronDown,
  ChevronUp,
  Calendar,
} from 'lucide-react';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import { COMPANY } from '@/lib/constants';

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: COMPANY.name,
  url: COMPANY.siteUrl,
  email: COMPANY.email,
  telephone: COMPANY.phone,
  address: {
    '@type': 'PostalAddress',
    streetAddress: COMPANY.address.line1,
    addressLocality: 'Gurugram',
    addressRegion: 'Haryana',
    postalCode: '122002',
    addressCountry: 'IN',
  },
  openingHours: 'Mo-Fr 09:00-19:00',
  sameAs: Object.values(COMPANY.social),
};

const FAQS = [
  {
    q: 'How quickly do you respond to inquiries?',
    a: 'We respond to all inquiries within 24 hours on business days (Monday–Friday, 9 AM–7 PM IST). For urgent matters, feel free to call us directly.',
  },
  {
    q: "What's the minimum project size?",
    a: "We typically engage on projects with a minimum budget of $5,000. This ensures we can dedicate the right resources and attention to deliver exceptional quality. Smaller advisory engagements may be considered case by case.",
  },
  {
    q: 'How do engagements typically start?',
    a: 'Our standard onboarding is: Discovery call (30 min) → NDA signing → Detailed proposal & scope → Contract + kickoff. Most projects move from inquiry to kickoff within 5–10 business days.',
  },
  {
    q: 'Who owns the IP and source code?',
    a: 'You do — 100%, always. Upon final payment, all custom code, assets, and deliverables transfer fully to the client. We retain no rights or licenses. This is non-negotiable.',
  },
  {
    q: 'Do you sign NDAs?',
    a: 'Absolutely. We sign NDAs immediately upon request, even before the first discovery call if needed. Protecting your confidential information and business ideas is a top priority.',
  },
];

export default function ContactClient() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    budget: '',
    timeline: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  }

  return (
    <>
      <JsonLd data={localBusinessSchema} />

      {/* HERO */}
      <section className="pt-24 pb-12 sm:pt-32 sm:pb-16 relative overflow-hidden" style={{ background: '#08080F' }}>
        <div className="absolute inset-0 bg-dot-grid opacity-40" />
        <div className="absolute top-0 right-0 w-96 h-96 gradient-orb gradient-orb-orange opacity-20" />
        <div className="section-container relative z-10">
          <Breadcrumbs crumbs={[{ name: 'Contact', href: '/contact' }]} />
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mt-8 max-w-2xl"
          >
            <div className="section-badge mb-4">Get In Touch</div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-black text-slate-100 leading-tight mb-5">
              Let&rsquo;s Build Something{' '}
              <span className="gradient-text">Great Together</span>
            </h1>
            <p className="text-lg text-slate-400 leading-relaxed">
              Tell us about your project and we&rsquo;ll get back to you within 24 hours with
              a tailored proposal. No sales pressure, just honest conversation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* TWO-COLUMN LAYOUT */}
      <section className="section-padding relative overflow-hidden" style={{ background: '#0C0C1A' }}>
        <div className="absolute inset-0 bg-line-grid opacity-30" />
        <div className="section-container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

            {/* LEFT: CONTACT FORM */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="glass-card p-5 sm:p-8">
                <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-100 mb-5 sm:mb-6">
                  Send Us a Message
                </h2>

                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex flex-col items-center text-center py-12"
                    >
                      <div className="w-20 h-20 rounded-full bg-green-500/15 flex items-center justify-center mb-5">
                        <CheckCircle className="w-10 h-10 text-green-500" />
                      </div>
                      <h3 className="text-2xl font-display font-bold text-slate-100 mb-2">
                        Message Received!
                      </h3>
                      <p className="text-slate-400 max-w-sm mb-2">
                        Thank you for reaching out. We&rsquo;ve received your message and will
                        review it right away.
                      </p>
                      <p className="text-orange-400 font-semibold text-sm">
                        We&rsquo;ll be in touch within 24 hours.
                      </p>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      onSubmit={handleSubmit}
                      className="space-y-5"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-sm font-semibold text-slate-300 mb-1.5">
                            Full Name <span className="text-orange-500">*</span>
                          </label>
                          <input
                            className="input-field"
                            type="text"
                            name="name"
                            placeholder="John Smith"
                            value={formData.name}
                            onChange={handleChange}
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-slate-300 mb-1.5">
                            Business Email <span className="text-orange-500">*</span>
                          </label>
                          <input
                            className="input-field"
                            type="email"
                            name="email"
                            placeholder="john@company.com"
                            value={formData.email}
                            onChange={handleChange}
                            required
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-sm font-semibold text-slate-300 mb-1.5">
                            Phone
                          </label>
                          <input
                            className="input-field"
                            type="tel"
                            name="phone"
                            placeholder="+1 (555) 000-0000"
                            value={formData.phone}
                            onChange={handleChange}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-slate-300 mb-1.5">
                            Company Name
                          </label>
                          <input
                            className="input-field"
                            type="text"
                            name="company"
                            placeholder="Acme Corp"
                            value={formData.company}
                            onChange={handleChange}
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-slate-300 mb-1.5">
                          Service Interested In
                        </label>
                        <select
                          className="input-field"
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                        >
                          <option value="">Select a service…</option>
                          <option>Web Development</option>
                          <option>App Development</option>
                          <option>Agentic AI Solutions</option>
                          <option>Industrial Automation</option>
                          <option>E-commerce Development</option>
                          <option>CRM/ERP Development</option>
                          <option>Other</option>
                        </select>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-sm font-semibold text-slate-300 mb-1.5">
                            Project Budget
                          </label>
                          <select
                            className="input-field"
                            name="budget"
                            value={formData.budget}
                            onChange={handleChange}
                          >
                            <option value="">Select budget range…</option>
                            <option>Under $10,000</option>
                            <option>$10,000 – $25,000</option>
                            <option>$25,000 – $50,000</option>
                            <option>$50,000 – $100,000</option>
                            <option>$100,000+</option>
                            <option>Not Sure Yet</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-slate-300 mb-1.5">
                            Project Timeline
                          </label>
                          <select
                            className="input-field"
                            name="timeline"
                            value={formData.timeline}
                            onChange={handleChange}
                          >
                            <option value="">Select timeline…</option>
                            <option>As Soon As Possible</option>
                            <option>1–3 Months</option>
                            <option>3–6 Months</option>
                            <option>6+ Months</option>
                            <option>Just Exploring</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-slate-300 mb-1.5">
                          Message
                        </label>
                        <textarea
                          className="input-field resize-none"
                          name="message"
                          rows={5}
                          placeholder="Tell us about your project, goals, and any specific requirements…"
                          value={formData.message}
                          onChange={handleChange}
                        />
                      </div>

                      <button
                        type="submit"
                        className="cta-primary w-full justify-center"
                        disabled={loading}
                        style={{ opacity: loading ? 0.7 : 1 }}
                      >
                        {loading ? (
                          <>
                            <svg
                              className="animate-spin w-4 h-4"
                              fill="none"
                              viewBox="0 0 24 24"
                            >
                              <circle
                                className="opacity-25"
                                cx="12"
                                cy="12"
                                r="10"
                                stroke="currentColor"
                                strokeWidth="4"
                              />
                              <path
                                className="opacity-75"
                                fill="currentColor"
                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                              />
                            </svg>
                            Sending…
                          </>
                        ) : (
                          'Send Message →'
                        )}
                      </button>

                      <p className="text-center text-xs text-slate-500 mt-2">
                        🔒 100% confidential. We never share your information.
                      </p>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>

            {/* RIGHT: CONTACT INFO */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col gap-6"
            >
              <div className="glass-card p-5 sm:p-8">
                <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-100 mb-5 sm:mb-6">
                  Or reach us directly
                </h2>

                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="service-icon mt-0.5 shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-200 text-sm mb-0.5">Office</p>
                      <p className="text-slate-400 text-sm leading-relaxed">
                        {COMPANY.address.line1}
                        <br />
                        {COMPANY.address.line2}, {COMPANY.address.country}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="service-icon shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-200 text-sm mb-0.5">Email</p>
                      <a
                        href={`mailto:${COMPANY.email}`}
                        className="text-orange-500 hover:text-orange-400 font-medium text-sm transition-colors"
                      >
                        {COMPANY.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="service-icon shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-200 text-sm mb-0.5">Phone</p>
                      <a
                        href={`tel:${COMPANY.phone}`}
                        className="text-orange-500 hover:text-orange-400 font-medium text-sm transition-colors"
                      >
                        {COMPANY.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="service-icon shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-200 text-sm mb-0.5">Business Hours</p>
                      <p className="text-slate-400 text-sm">Mon–Fri, 9:00 AM – 7:00 PM IST</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="service-icon shrink-0">
                      <Globe className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-200 text-sm mb-0.5">We Serve</p>
                      <p className="text-slate-400 text-sm">
                        USA, European Union &amp; India
                      </p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-white/[0.06] my-6" />

                {/* Video Call CTA */}
                <div className="rounded-2xl bg-gradient-to-br from-orange-500/10 to-orange-500/5 border border-orange-500/20 p-5">
                  <div className="flex items-center gap-2 mb-1">
                    <Calendar className="w-4 h-4 text-orange-500" />
                    <span className="text-sm font-semibold text-slate-300">
                      Prefer a video call?
                    </span>
                  </div>
                  <p className="text-sm text-slate-400 mb-4">
                    Schedule a 30-min discovery call with our team. No obligation, just a
                    genuine conversation about your goals.
                  </p>
                  <Link href="/contact" className="cta-secondary text-sm py-2.5 px-5">
                    Book a Call
                  </Link>
                </div>

                {/* Social Links */}
                <div className="mt-6">
                  <p className="text-sm font-semibold text-slate-400 mb-3">Follow us</p>
                  <div className="flex items-center gap-3">
                    <a
                      href={COMPANY.social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-xl bg-white/[0.06] hover:bg-orange-500/10 hover:text-orange-400 flex items-center justify-center text-slate-400 transition-colors"
                      aria-label="LinkedIn"
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                    <a
                      href={COMPANY.social.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-xl bg-white/[0.06] hover:bg-orange-500/10 hover:text-orange-400 flex items-center justify-center text-slate-400 transition-colors"
                      aria-label="Twitter"
                    >
                      <Twitter className="w-4 h-4" />
                    </a>
                    <a
                      href={COMPANY.social.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-xl bg-white/[0.06] hover:bg-orange-500/10 hover:text-orange-400 flex items-center justify-center text-slate-400 transition-colors"
                      aria-label="GitHub"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                    <a
                      href={COMPANY.social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-xl bg-white/[0.06] hover:bg-orange-500/10 hover:text-orange-400 flex items-center justify-center text-slate-400 transition-colors"
                      aria-label="Instagram"
                    >
                      <Instagram className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding relative overflow-hidden" style={{ background: '#08080F' }}>
        <div className="absolute inset-0 bg-dot-grid opacity-30" />
        <div className="section-container relative z-10 max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <div className="section-badge mb-4">FAQ</div>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-100">
              Common Questions
            </h2>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="glass-card overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between gap-4 p-6 text-left"
                >
                  <span className="font-semibold text-slate-100">{faq.q}</span>
                  {openFaq === i ? (
                    <ChevronUp className="w-5 h-5 text-orange-500 shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-500 shrink-0" />
                  )}
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-slate-400 leading-relaxed">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
