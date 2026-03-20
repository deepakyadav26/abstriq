'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  Activity, CreditCard, ShoppingBag, Factory,
  GraduationCap, Truck, Building2, Layers,
  XCircle, CheckCircle2, ArrowRight,
} from 'lucide-react';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import CTABand from '@/components/sections/CTABand';

const INDUSTRIES = [
  {
    id: 'healthcare',
    icon: Activity,
    name: 'Healthcare & Life Sciences',
    color: 'text-red-400',
    bg: 'bg-red-500/15',
    border: 'border-red-500/20',
    intro: 'Digital health solutions built with HIPAA compliance, HL7/FHIR interoperability, and patient safety at the core.',
    challenges: [
      'Fragmented patient data across legacy systems',
      'HIPAA compliance and data security requirements',
      'Slow adoption of modern digital workflows',
      'Integration with existing EHR/EMR platforms',
    ],
    solutions: [
      'Interoperable platforms with HL7/FHIR APIs',
      'HIPAA-compliant architecture on Azure/AWS',
      'Telemedicine and remote patient monitoring apps',
      'AI-powered diagnostic support and clinical decision tools',
    ],
    services: ['Web Development', 'App Development', 'Agentic AI Solutions'],
    serviceSlugs: ['web-development', 'app-development', 'agentic-ai-solutions'],
    technologies: ['FHIR', 'Azure Health APIs', 'React Native', 'Python', 'PostgreSQL', 'DICOM'],
    compliance: ['HIPAA', 'HL7 FHIR', 'SOC 2 Type II', 'ISO 27001'],
  },
  {
    id: 'fintech',
    icon: CreditCard,
    name: 'Fintech & Banking',
    color: 'text-green-400',
    bg: 'bg-green-500/15',
    border: 'border-green-500/20',
    intro: 'Secure, high-performance financial platforms with regulatory compliance and real-time processing built in.',
    challenges: [
      'PCI-DSS compliance and fraud prevention',
      'Real-time transaction processing at scale',
      'Complex KYC/AML regulatory requirements',
      'Legacy banking system integration',
    ],
    solutions: [
      'PCI-DSS compliant payment infrastructure',
      'AI-powered fraud detection systems',
      'KYC/AML automation with document verification',
      'Open Banking API integrations (Plaid, Stripe)',
    ],
    services: ['Web Development', 'App Development', 'Agentic AI Solutions'],
    serviceSlugs: ['web-development', 'app-development', 'agentic-ai-solutions'],
    technologies: ['Stripe', 'Plaid', 'Node.js', 'Python', 'PostgreSQL', 'Redis', 'Kafka'],
    compliance: ['PCI-DSS', 'SOC 2', 'GDPR', 'DPDPA'],
  },
  {
    id: 'ecommerce',
    icon: ShoppingBag,
    name: 'E-commerce & Retail',
    color: 'text-pink-400',
    bg: 'bg-pink-500/15',
    border: 'border-pink-500/20',
    intro: 'Omnichannel commerce experiences that convert — from DTC brands to enterprise B2B marketplaces.',
    challenges: [
      'Slow page speeds killing conversion rates',
      'Disconnected inventory across channels',
      'Poor mobile experience driving abandonment',
      'Scalability during peak shopping periods',
    ],
    solutions: [
      'High-performance headless commerce storefronts',
      'Unified inventory management across channels',
      'Mobile-first PWA with sub-2s load times',
      'Auto-scaling cloud infrastructure for peak load',
    ],
    services: ['E-commerce Development', 'App Development', 'CRM/ERP Development'],
    serviceSlugs: ['ecommerce-development', 'app-development', 'crm-erp-development'],
    technologies: ['Shopify Plus', 'Next.js', 'Algolia', 'Klaviyo', 'Stripe', 'Vercel'],
    compliance: ['PCI-DSS', 'GDPR', 'CCPA'],
  },
  {
    id: 'manufacturing',
    icon: Factory,
    name: 'Manufacturing & Industrial',
    color: 'text-slate-400',
    bg: 'bg-slate-500/15',
    border: 'border-slate-500/20',
    intro: 'Industry 4.0 solutions bridging the OT/IT divide — from IIoT sensor networks to AI-powered predictive maintenance.',
    challenges: [
      'Unplanned downtime costing millions annually',
      'Siloed OT/IT systems with no data flow',
      'Manual QC processes prone to human error',
      'Lack of real-time production visibility',
    ],
    solutions: [
      'IIoT sensor networks with MQTT/OPC-UA protocols',
      'Predictive maintenance with ML anomaly detection',
      'Computer vision for automated quality inspection',
      'Real-time OEE dashboards for production managers',
    ],
    services: ['Industrial Automation', 'Agentic AI Solutions', 'CRM/ERP Development'],
    serviceSlugs: ['industrial-automation', 'agentic-ai-solutions', 'crm-erp-development'],
    technologies: ['Siemens TIA', 'Ignition SCADA', 'Azure IoT Hub', 'MQTT', 'Python', 'Power BI'],
    compliance: ['ISA/IEC 62443', 'ISO 9001', 'IEC 61508'],
  },
  {
    id: 'education',
    icon: GraduationCap,
    name: 'Education & EdTech',
    color: 'text-yellow-400',
    bg: 'bg-yellow-500/15',
    border: 'border-yellow-500/20',
    intro: 'Engaging learning platforms and edtech products that drive outcomes — from K-12 to corporate training.',
    challenges: [
      'Low learner engagement and completion rates',
      'Inability to scale live instruction digitally',
      'Lack of personalized learning paths',
      'Fragmented content across multiple tools',
    ],
    solutions: [
      'LMS with adaptive learning algorithms',
      'Live virtual classrooms with WebRTC',
      'AI tutors and personalized content recommendations',
      'Gamification and progress tracking systems',
    ],
    services: ['Web Development', 'App Development', 'Agentic AI Solutions'],
    serviceSlugs: ['web-development', 'app-development', 'agentic-ai-solutions'],
    technologies: ['Next.js', 'Agora.io', 'MongoDB', 'AWS S3', 'Socket.io', 'React Native'],
    compliance: ['FERPA', 'COPPA', 'WCAG 2.1'],
  },
  {
    id: 'logistics',
    icon: Truck,
    name: 'Logistics & Supply Chain',
    color: 'text-blue-400',
    bg: 'bg-blue-500/15',
    border: 'border-blue-500/20',
    intro: 'Track, optimize, and automate the movement of goods — from first mile to last mile.',
    challenges: [
      'No real-time visibility into fleet and shipments',
      'Manual route planning causing inefficiencies',
      'Warehouse operations still paper-based',
      'Demand forecasting errors leading to stockouts',
    ],
    solutions: [
      'Real-time GPS fleet tracking dashboards',
      'AI-powered route optimization (15-20% fuel savings)',
      'WMS for warehouse digitization and automation',
      'ML demand forecasting with 95%+ accuracy',
    ],
    services: ['Web Development', 'App Development', 'Industrial Automation'],
    serviceSlugs: ['web-development', 'app-development', 'industrial-automation'],
    technologies: ['React', 'Node.js', 'Google Maps API', 'MongoDB', 'Python', 'Docker', 'AWS'],
    compliance: ['GDPR', 'C-TPAT', 'ISO 28000'],
  },
  {
    id: 'realestate',
    icon: Building2,
    name: 'Real Estate & PropTech',
    color: 'text-indigo-400',
    bg: 'bg-indigo-500/15',
    border: 'border-indigo-500/20',
    intro: 'Property portals, smart building management, and AI-powered real estate tools for agents and developers.',
    challenges: [
      'High cost of property search and discovery',
      'Manual lease and contract management',
      'Disconnected building systems and IoT devices',
      'Slow CRM workflows losing prospects',
    ],
    solutions: [
      'Full-featured property portals with advanced search',
      'AI-powered property valuation and recommendations',
      'Smart building IoT dashboards and automation',
      'Custom CRM tuned for real estate workflows',
    ],
    services: ['Web Development', 'App Development', 'CRM/ERP Development'],
    serviceSlugs: ['web-development', 'app-development', 'crm-erp-development'],
    technologies: ['Next.js', 'React Native', 'PostgreSQL', 'Google Maps', 'Stripe', 'Twilio'],
    compliance: ['GDPR', 'RERA', 'CCPA'],
  },
  {
    id: 'saas',
    icon: Layers,
    name: 'SaaS & Startups',
    color: 'text-purple-400',
    bg: 'bg-purple-500/15',
    border: 'border-purple-500/20',
    intro: "From zero to product-market fit — we're the technical co-founder you've been looking for.",
    challenges: [
      'Moving fast without accumulating crippling tech debt',
      'Building an MVP that actually validates the hypothesis',
      'Scaling from 10 to 100,000 users without rewrite',
      'Finding senior engineers in a competitive market',
    ],
    solutions: [
      'Lean MVP delivery in 6-10 weeks',
      'Scalable architecture designed for growth from day one',
      'Multi-tenant SaaS infrastructure (auth, billing, teams)',
      'Dedicated senior engineering team as an extension of yours',
    ],
    services: ['Web Development', 'App Development', 'Agentic AI Solutions'],
    serviceSlugs: ['web-development', 'app-development', 'agentic-ai-solutions'],
    technologies: ['Next.js', 'Node.js', 'PostgreSQL', 'Stripe', 'Auth0', 'Vercel', 'AWS', 'Docker'],
    compliance: ['SOC 2', 'GDPR', 'ISO 27001'],
  },
];

export default function IndustriesClient() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden pt-24 pb-14 sm:pt-32 sm:pb-20" style={{ background: '#08080F' }} aria-labelledby="industries-hero">
        <div className="absolute inset-0 bg-dot-grid opacity-40" />
        <div className="gradient-orb gradient-orb-orange absolute -top-32 -right-20 w-80 h-80" />
        <div className="section-container relative z-10">
          <Breadcrumbs crumbs={[{ name: 'Industries', href: '/industries' }]} />
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="mt-10 max-w-4xl"
          >
            <div className="section-badge mb-4">Industries We Serve</div>
            <h1 id="industries-hero" className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-black text-slate-100 leading-tight mb-6">
              Deep Expertise Across<br />
              <span className="gradient-text">8 Verticals</span>
            </h1>
            <p className="text-xl text-slate-400 max-w-3xl leading-relaxed">
              We don&apos;t just write code — we understand your industry. Domain-specific solutions
              built by engineers who know your regulatory landscape, competitive dynamics, and
              technology opportunities.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Industry Jump Links */}
      <section className="sticky top-16 md:top-20 z-30 bg-[#08080F]/90 backdrop-blur-xl border-b border-white/6 shadow-sm" aria-label="Jump to industry">
        <div className="section-container">
          <div className="flex gap-1 overflow-x-auto py-3 scrollbar-hide">
            {INDUSTRIES.map((ind) => (
              <a
                key={ind.id}
                href={`#${ind.id}`}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-400 hover:text-orange-400 hover:bg-orange-500/10 transition-colors whitespace-nowrap shrink-0"
              >
                <ind.icon className="w-3.5 h-3.5" />
                {ind.name.split(' ')[0]}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Sections */}
      {INDUSTRIES.map((industry, i) => {
        const Icon = industry.icon;
        const isEven = i % 2 === 0;
        return (
          <section
            key={industry.id}
            id={industry.id}
            className="section-padding relative overflow-hidden scroll-mt-32"
            style={{ background: isEven ? '#08080F' : '#0C0C1A' }}
            aria-labelledby={`${industry.id}-heading`}
          >
            {isEven
              ? <div className="absolute inset-0 bg-line-grid opacity-25" />
              : <div className="absolute inset-0 bg-dot-grid opacity-40" />
            }
            <div className="section-container relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6 }}
              >
                {/* Header */}
                <div className="flex items-start gap-4 mb-8">
                  <div className={`w-14 h-14 rounded-2xl ${industry.bg} flex items-center justify-center shrink-0`}>
                    <Icon className={`w-7 h-7 ${industry.color}`} />
                  </div>
                  <div>
                    <h2 id={`${industry.id}-heading`} className="text-2xl sm:text-3xl md:text-4xl font-display font-black text-slate-100 mb-2">
                      {industry.name}
                    </h2>
                    <p className="text-slate-400 text-lg max-w-2xl">{industry.intro}</p>
                  </div>
                </div>

                {/* Challenges + Solutions grid */}
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  {/* Challenges */}
                  <div className="glass-card p-6">
                    <h3 className="font-display font-bold text-slate-100 text-sm mb-4 flex items-center gap-2">
                      <XCircle className="w-4 h-4 text-red-500" /> Industry Challenges
                    </h3>
                    <ul className="space-y-3">
                      {industry.challenges.map((c) => (
                        <li key={c} className="flex items-start gap-2.5 text-sm text-slate-400">
                          <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                  {/* Solutions */}
                  <div className="glass-card p-6">
                    <h3 className="font-display font-bold text-slate-100 text-sm mb-4 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-500" /> How Abstriq Solves Them
                    </h3>
                    <ul className="space-y-3">
                      {industry.solutions.map((s) => (
                        <li key={s} className="flex items-start gap-2.5 text-sm text-slate-400">
                          <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Footer row */}
                <div className="flex flex-wrap gap-4 items-center justify-between">
                  <div className="flex flex-wrap gap-2">
                    <span className="text-xs font-semibold text-slate-500 self-center mr-1">Services:</span>
                    {industry.services.map((svc, j) => (
                      <Link
                        key={svc}
                        href={`/services/${industry.serviceSlugs[j]}`}
                        className="tech-badge hover:bg-orange-500/10 hover:border-orange-500/30 transition-colors"
                      >
                        {svc}
                      </Link>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <span className="text-xs font-semibold text-slate-500 self-center mr-1">Tech:</span>
                    {industry.technologies.slice(0, 4).map((t) => (
                      <span key={t} className="text-xs bg-white/6 text-slate-400 px-2 py-0.5 rounded-full">{t}</span>
                    ))}
                  </div>
                </div>

                {/* Compliance */}
                {industry.compliance.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2 items-center">
                    <span className="text-xs font-semibold text-slate-500">Compliance:</span>
                    {industry.compliance.map((c) => (
                      <span key={c} className="text-xs bg-green-500/15 border border-green-500/20 text-green-400 px-2 py-0.5 rounded-full font-medium">{c}</span>
                    ))}
                  </div>
                )}
              </motion.div>
            </div>
          </section>
        );
      })}

      {/* CTA */}
      <CTABand
        title="Ready to Discuss Your Industry Needs?"
        subtitle="Tell us about your industry and project — we'll come back with a tailored technology roadmap."
        primaryText="Start the Conversation"
        primaryHref="/contact"
        secondaryText="View Case Studies"
        secondaryHref="/case-studies"
      />
    </>
  );
}
