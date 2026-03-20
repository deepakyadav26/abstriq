'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Lightbulb,
  TrendingUp,
  Zap,
  Users,
  CheckCircle,
  ChevronDown,
  ChevronUp,
  MapPin,
  Clock,
  Briefcase,
  Mail,
} from 'lucide-react';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import CTABand from '@/components/sections/CTABand';
import { COMPANY } from '@/lib/constants';

const VALUES = [
  {
    icon: Lightbulb,
    title: 'Innovation',
    desc: 'We embrace new technologies and challenge conventional thinking — every sprint is an opportunity to push the boundary of what is possible.',
  },
  {
    icon: TrendingUp,
    title: 'Growth',
    desc: 'Every team member gets dedicated resources, mentorship, and stretch opportunities to accelerate their career faster than anywhere else.',
  },
  {
    icon: Zap,
    title: 'Impact',
    desc: 'Work on products used by thousands of users globally. At Abstriq, your contributions ship to production and make a real difference.',
  },
  {
    icon: Users,
    title: 'Collaboration',
    desc: "Great products come from great teams, not solo heroes. We invest in culture, communication, and async-first workflows that keep everyone aligned.",
  },
];

const BENEFITS = [
  {
    emoji: '🌍',
    title: '100% Remote-Friendly',
    desc: 'Work from anywhere in India. We provide async tooling, documented processes, and a culture that respects your location preferences.',
  },
  {
    emoji: '📚',
    title: 'Learning Budget',
    desc: '₹75,000/year for courses, books, conferences, and certifications. Invest in your skills — we pay for it.',
  },
  {
    emoji: '🏥',
    title: 'Health Insurance',
    desc: 'Comprehensive health coverage for you and your immediate family. Your wellness matters to us.',
  },
  {
    emoji: '⏰',
    title: 'Flexible Hours',
    desc: 'Core hours are 11 AM–5 PM IST. The rest of your schedule is yours to own — we measure output, not seat time.',
  },
  {
    emoji: '✈️',
    title: 'Team Retreats',
    desc: 'Quarterly team meetups at great locations across India. Face time matters, even for remote-first teams.',
  },
  {
    emoji: '💻',
    title: 'Equipment Budget',
    desc: '₹50,000 home-office setup budget on joining. Get the tools you need to do your best work.',
  },
];

interface Job {
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
  requirements: string[];
  niceToHave?: string[];
}

const JOBS: Job[] = [
  {
    title: 'Senior React Developer',
    department: 'Engineering',
    location: 'Remote',
    type: 'Full-time',
    description:
      "We're looking for a senior React developer to lead frontend architecture for our enterprise client projects. You'll work directly with clients, architect scalable component systems, and mentor junior developers.",
    requirements: [
      '4+ years of React experience in production environments',
      'TypeScript proficiency — you write typed code by default',
      'Next.js expertise including SSR, SSG, and App Router',
      'State management experience with Redux or Zustand',
      'Testing with Jest and Cypress',
      'Experience building and consuming design systems',
    ],
    niceToHave: [
      'Framer Motion for complex UI animations',
      'GraphQL and Apollo Client experience',
      'Performance optimization and Core Web Vitals proficiency',
    ],
  },
  {
    title: 'AI/ML Engineer',
    department: 'AI Division',
    location: 'Remote',
    type: 'Full-time',
    description:
      'Join our growing AI team to build production-grade LLM applications, RAG pipelines, and autonomous agents for enterprise clients across industries.',
    requirements: [
      '3+ years of Python for production applications',
      'LangChain or LlamaIndex experience',
      'Direct experience with OpenAI and/or Anthropic APIs',
      'Vector database experience (Pinecone, Weaviate, or Chroma)',
      'PyTorch or TensorFlow for model work',
    ],
    niceToHave: [
      'CrewAI or AutoGen for multi-agent orchestration',
      'MLflow or Weights & Biases for experiment tracking',
      'Fine-tuning experience on open-source models',
    ],
  },
  {
    title: 'Full-Stack Developer',
    department: 'Engineering',
    location: 'Remote',
    type: 'Full-time',
    description:
      "Build end-to-end features for web platforms and SaaS products. You'll own features from database schema design to polished UI implementation, working in small, autonomous product squads.",
    requirements: [
      '3+ years of Node.js and React in a professional context',
      'TypeScript across the entire stack',
      'MongoDB or PostgreSQL — comfortable with schema design and query optimization',
      'REST API design, versioning, and documentation',
      'Docker basics for local development and CI/CD',
    ],
  },
  {
    title: 'Industrial Automation Engineer',
    department: 'Automation',
    location: 'Hybrid (Gurugram)',
    type: 'Full-time',
    description:
      'Design and implement IIoT solutions, PLC programs, and SCADA systems for manufacturing clients across India and Europe. You will bridge the gap between operational technology and the digital factory.',
    requirements: [
      '4+ years of PLC programming (Siemens TIA Portal or Allen-Bradley Studio 5000)',
      'SCADA experience with Ignition or Siemens WinCC',
      'IIoT protocol knowledge: MQTT and OPC-UA',
      'Electrical engineering background or equivalent hands-on experience',
    ],
  },
  {
    title: 'UI/UX Designer',
    department: 'Design',
    location: 'Remote',
    type: 'Full-time',
    description:
      "Create beautiful, user-centered designs for web and mobile products. You'll own the design process from early user research through high-fidelity prototypes, collaborating tightly with engineering.",
    requirements: [
      '3+ years of Figma for professional product design',
      'Design systems creation and maintenance',
      'User research methods (interviews, usability testing, surveys)',
      'Responsive and mobile-first design',
      'Interaction design with a clear rationale behind every decision',
    ],
    niceToHave: [
      'Motion design and micro-interactions',
      'Framer for prototyping interactive experiences',
      'Accessibility (WCAG) expertise',
    ],
  },
  {
    title: 'DevOps Engineer',
    department: 'Engineering',
    location: 'Remote',
    type: 'Full-time',
    description:
      'Build and maintain cloud infrastructure, CI/CD pipelines, and deployment automation for our client projects. You will set the standard for reliability and developer productivity across the engineering org.',
    requirements: [
      '3+ years on AWS or GCP in production environments',
      'Kubernetes cluster operations and troubleshooting',
      'Terraform for infrastructure as code',
      'GitHub Actions or equivalent CI/CD tooling',
      'Docker, container orchestration, and image optimization',
      'Monitoring and alerting with Datadog or Grafana + Prometheus',
    ],
  },
];

const jobPostingSchema = JOBS.map((job) => ({
  '@context': 'https://schema.org',
  '@type': 'JobPosting',
  title: job.title,
  description: job.description,
  hiringOrganization: {
    '@type': 'Organization',
    name: COMPANY.name,
    sameAs: COMPANY.siteUrl,
  },
  jobLocation: {
    '@type': 'Place',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Gurugram',
      addressRegion: 'Haryana',
      addressCountry: 'IN',
    },
  },
  employmentType: 'FULL_TIME',
  datePosted: '2026-03-17',
  applicantLocationRequirements: {
    '@type': 'Country',
    name: 'India',
  },
}));

export default function CareersClient() {
  const [openJob, setOpenJob] = useState<number | null>(null);

  return (
    <>
      <JsonLd data={jobPostingSchema} />

      {/* HERO */}
      <section className="pt-24 pb-14 sm:pt-32 sm:pb-20 relative overflow-hidden" style={{ background: '#08080F' }}>
        <div className="absolute inset-0 bg-dot-grid opacity-40" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] gradient-orb gradient-orb-orange opacity-15 -translate-y-1/4 translate-x-1/4" />
        <div className="section-container relative z-10 text-center">
          <Breadcrumbs crumbs={[{ name: 'Careers', href: '/careers' }]} />
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mt-10 max-w-3xl mx-auto"
          >
            <div className="section-badge mb-5">We&rsquo;re Hiring</div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-black text-slate-100 leading-tight mb-6">
              Build the Future{' '}
              <span className="gradient-text">With Us</span>
            </h1>
            <p className="text-lg text-slate-400 leading-relaxed max-w-xl mx-auto mb-8">
              Join a rapidly growing global tech team building products that matter.
              We hire for passion, curiosity, and a drive to do the best work of your
              career.
            </p>
            <button
              onClick={() => {
                const el = document.getElementById('positions');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="cta-primary"
            >
              View Open Positions
            </button>
          </motion.div>
        </div>
      </section>

      {/* VALUES */}
      <section className="section-padding relative overflow-hidden" style={{ background: '#0C0C1A' }}>
        <div className="absolute inset-0 bg-line-grid opacity-30" />
        <div className="section-container relative z-10">
          <div className="text-center mb-12">
            <div className="section-badge mb-4">Our Culture</div>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-100">
              What We Value
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-6 text-center"
              >
                <div className="service-icon mx-auto mb-4">
                  <v.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-display font-bold text-slate-100 mb-2">{v.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="section-padding relative overflow-hidden" style={{ background: '#08080F' }}>
        <div className="absolute inset-0 bg-dot-grid opacity-30" />
        <div className="section-container relative z-10">
          <div className="text-center mb-12">
            <div className="section-badge mb-4">Perks &amp; Benefits</div>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-100">
              Why Abstriq Stands Out
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {BENEFITS.map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass-card p-6 card-hover"
              >
                <div className="text-3xl mb-3">{b.emoji}</div>
                <h3 className="text-base font-display font-bold text-slate-100 mb-2">{b.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{b.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* OPEN POSITIONS */}
      <section id="positions" className="section-padding relative overflow-hidden" style={{ background: '#0C0C1A' }}>
        <div className="absolute inset-0 bg-line-grid opacity-30" />
        <div className="section-container relative z-10">
          <div className="text-center mb-12">
            <div className="section-badge mb-4">Join the Team</div>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-100 mb-3">
              Open Positions
            </h2>
            <p className="text-slate-400">We&rsquo;re hiring across all teams</p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {JOBS.map((job, i) => (
              <motion.div
                key={job.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="glass-card overflow-hidden"
              >
                <button
                  onClick={() => setOpenJob(openJob === i ? null : i)}
                  className="w-full flex items-start sm:items-center justify-between gap-4 p-6 text-left"
                >
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display font-bold text-slate-100 text-lg mb-2">
                      {job.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="flex items-center gap-1.5 text-xs text-slate-400">
                        <Briefcase className="w-3.5 h-3.5" />
                        {job.department}
                      </span>
                      <span className="flex items-center gap-1.5 text-xs text-slate-400">
                        <MapPin className="w-3.5 h-3.5" />
                        {job.location}
                      </span>
                      <span className="flex items-center gap-1.5 text-xs text-slate-400">
                        <Clock className="w-3.5 h-3.5" />
                        {job.type}
                      </span>
                    </div>
                  </div>
                  <div className="shrink-0">
                    {openJob === i ? (
                      <ChevronUp className="w-5 h-5 text-orange-500" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-slate-500" />
                    )}
                  </div>
                </button>

                <AnimatePresence>
                  {openJob === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 border-t border-white/6 pt-5 space-y-5">
                        <p className="text-slate-400 leading-relaxed">{job.description}</p>

                        <div>
                          <h4 className="font-semibold text-slate-100 mb-3 text-sm uppercase tracking-wide">
                            Requirements
                          </h4>
                          <ul className="space-y-2">
                            {job.requirements.map((r) => (
                              <li key={r} className="flex items-start gap-2.5 text-sm text-slate-400">
                                <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                                {r}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {job.niceToHave && (
                          <div>
                            <h4 className="font-semibold text-slate-100 mb-3 text-sm uppercase tracking-wide">
                              Nice to Have
                            </h4>
                            <ul className="space-y-2">
                              {job.niceToHave.map((r) => (
                                <li key={r} className="flex items-start gap-2.5 text-sm text-slate-400">
                                  <CheckCircle className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" />
                                  {r}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        <a
                          href={`mailto:careers@abstriq.com?subject=Application: ${encodeURIComponent(job.title)}`}
                          className="cta-primary inline-flex"
                        >
                          <Mail className="w-4 h-4" />
                          Apply Now
                        </a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* OPEN APPLICATION */}
      <section className="section-padding" style={{ background: '#08080F' }}>
        <div className="section-container max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-6 sm:p-10"
          >
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-orange-500/15 to-orange-500/10 flex items-center justify-center mx-auto mb-4 sm:mb-5">
              <Users className="w-7 h-7 sm:w-8 sm:h-8 text-orange-500" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-black text-slate-100 mb-3">
              Don&rsquo;t see your role?
            </h2>
            <p className="text-slate-400 leading-relaxed mb-6">
              We&rsquo;re always interested in exceptional talent. If you&rsquo;re a great engineer,
              designer, or strategist, send us your work and let&rsquo;s start a conversation.
            </p>
            <a
              href="mailto:careers@abstriq.com"
              className="cta-primary"
            >
              <Mail className="w-4 h-4" />
              Send Open Application
            </a>
          </motion.div>
        </div>
      </section>

      <CTABand />
    </>
  );
}
