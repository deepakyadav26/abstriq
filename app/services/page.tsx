'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  Globe, Smartphone, Brain, Factory, ShoppingCart, BarChart3,
  ArrowRight, CheckCircle, Layers, Shield, Zap,
} from 'lucide-react';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import CTABand from '@/components/sections/CTABand';
import { COMPANY } from '@/lib/constants';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const SERVICES = [
  {
    icon: Globe,
    name: 'Web Development',
    slug: 'web-development',
    color: 'bg-blue-500/15 text-blue-400',
    border: 'border-blue-500/20',
    description:
      'We architect and deliver enterprise-grade web applications — from lightning-fast marketing sites to complex SaaS platforms, portals, and API-driven headless solutions built to scale.',
    features: [
      'React, Next.js & Vue.js SPAs',
      'Full-Stack Node.js / Django / Laravel',
      'Progressive Web Apps (PWA)',
      'Headless CMS & JAMstack',
      'API Development & Microservices',
      'Performance, SEO & WCAG Accessibility',
    ],
  },
  {
    icon: Smartphone,
    name: 'App Development',
    slug: 'app-development',
    color: 'bg-green-500/15 text-green-400',
    border: 'border-green-500/20',
    description:
      'End-to-end mobile application development for iOS, Android, and cross-platform targets. We deliver native-quality experiences, seamless offline capability, and deep platform integrations.',
    features: [
      'iOS (Swift, SwiftUI) & Android (Kotlin)',
      'React Native & Flutter Cross-Platform',
      'Enterprise Mobile Solutions',
      'Biometric & Push Notification Support',
      'Wearable & IoT-Connected Apps',
      'App Store / Play Store Publishing',
    ],
  },
  {
    icon: Brain,
    name: 'Agentic AI Solutions',
    slug: 'agentic-ai-solutions',
    color: 'bg-purple-500/15 text-purple-400',
    border: 'border-purple-500/20',
    description:
      'We design and deploy autonomous AI agents, LLM-powered applications, RAG knowledge pipelines, and workflow automation systems that reason, plan, and execute complex tasks with minimal human oversight.',
    features: [
      'LLM Integration & Fine-Tuning (GPT-4, Claude)',
      'AI Agent Development (LangChain, CrewAI)',
      'RAG Systems & Vector Knowledge Bases',
      'AI Chatbots & Virtual Assistants',
      'Computer Vision & NLP Solutions',
      'MLOps & Responsible AI Governance',
    ],
  },
  {
    icon: Factory,
    name: 'Industrial Automation',
    slug: 'industrial-automation',
    color: 'bg-orange-500/15 text-orange-400',
    border: 'border-orange-500/20',
    description:
      'Full-spectrum Industry 4.0 solutions — from PLC programming and SCADA system design to IIoT connectivity, digital twin simulation, and predictive maintenance powered by edge AI.',
    features: [
      'PLC & SCADA System Design',
      'IIoT Architecture & Connectivity',
      'Digital Twins & Process Simulation',
      'Predictive Maintenance with AI',
      'Robotics & Cobot Integration',
      'ISA/IEC 62443 Security Compliance',
    ],
  },
  {
    icon: ShoppingCart,
    name: 'E-Commerce Development',
    slug: 'ecommerce-development',
    color: 'bg-pink-500/15 text-pink-400',
    border: 'border-pink-500/20',
    description:
      'High-converting e-commerce platforms built on Shopify, WooCommerce, Magento, or fully custom stacks. We optimize for speed, mobile UX, payment conversions, and omnichannel growth.',
    features: [
      'Custom E-Commerce Platforms',
      'Shopify & Headless Commerce (Hydrogen)',
      'WooCommerce & Magento Development',
      'Payment Gateway Integration',
      'E-Commerce SEO & CRO',
      'B2B / B2C Order Management',
    ],
  },
  {
    icon: BarChart3,
    name: 'CRM / ERP Development',
    slug: 'crm-erp-development',
    color: 'bg-indigo-500/15 text-indigo-400',
    border: 'border-indigo-500/20',
    description:
      'Custom CRM and ERP systems built for how your business actually operates — plus expert implementation of Salesforce, SAP, Odoo, HubSpot, and Microsoft Dynamics with seamless data migration.',
    features: [
      'Custom CRM & ERP from Scratch',
      'Salesforce Customization & Apex Dev',
      'SAP & Odoo Implementation',
      'HubSpot & MS Dynamics 365',
      'Data Migration & ETL Pipelines',
      'Third-Party API & Integration Layer',
    ],
  },
];

const TECH_STACK: { category: string; color: string; items: string[] }[] = [
  { category: 'Frontend', color: 'bg-blue-500/15 text-blue-400 border-blue-500/20', items: ['React', 'Next.js', 'Vue.js', 'Angular', 'TypeScript', 'Tailwind CSS', 'Svelte'] },
  { category: 'Backend', color: 'bg-green-500/15 text-green-400 border-green-500/20', items: ['Node.js', 'Python', 'Django', 'Laravel', 'FastAPI', 'NestJS', 'Go'] },
  { category: 'Mobile', color: 'bg-purple-500/15 text-purple-400 border-purple-500/20', items: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Expo'] },
  { category: 'AI / ML', color: 'bg-orange-500/15 text-orange-400 border-orange-500/20', items: ['OpenAI', 'LangChain', 'TensorFlow', 'PyTorch', 'Hugging Face', 'LlamaIndex'] },
  { category: 'Cloud', color: 'bg-sky-500/15 text-sky-400 border-sky-500/20', items: ['AWS', 'Azure', 'GCP', 'Vercel', 'Docker', 'Kubernetes'] },
  { category: 'Database', color: 'bg-teal-500/15 text-teal-400 border-teal-500/20', items: ['PostgreSQL', 'MongoDB', 'Redis', 'Firebase', 'Supabase', 'Snowflake'] },
  { category: 'E-Commerce', color: 'bg-pink-500/15 text-pink-400 border-pink-500/20', items: ['Shopify', 'WooCommerce', 'Magento', 'Medusa.js'] },
  { category: 'CRM / ERP', color: 'bg-indigo-500/15 text-indigo-400 border-indigo-500/20', items: ['Salesforce', 'SAP', 'Odoo', 'HubSpot', 'MS Dynamics'] },
];

const WHY_BENEFITS = [
  {
    icon: Layers,
    title: 'Seamless Cross-Stack Cohesion',
    description:
      'When your web platform, mobile app, AI layer, and backend share the same engineering team, integration is intentional — not an afterthought. No API mismatches, no finger-pointing between vendors.',
  },
  {
    icon: Shield,
    title: 'Single Point of Accountability',
    description:
      'One contract, one contact, one SLA. We own the entire outcome — from infrastructure uptime to feature velocity — so you never waste time mediating between three specialist agencies.',
  },
  {
    icon: Zap,
    title: 'Faster Delivery, Lower Total Cost',
    description:
      'Shared context across services means onboarding time is zero for adjacent projects. Reused components, shared design systems, and unified DevOps pipelines cut time-to-market by 30–45%.',
  },
];

const serviceSchema = SERVICES.map((s) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: s.name,
  description: s.description,
  provider: { '@type': 'Organization', name: COMPANY.name, url: COMPANY.siteUrl },
  url: `${COMPANY.siteUrl}/services/${s.slug}`,
}));

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: COMPANY.siteUrl },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${COMPANY.siteUrl}/services` },
  ],
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={breadcrumbSchema} />

      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden section-padding" style={{ background: '#08080F' }}>
        <div className="absolute inset-0 bg-dot-grid opacity-40 pointer-events-none" />
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full gradient-orb gradient-orb-orange pointer-events-none" />
        <div className="section-container relative z-10">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="max-w-3xl">
            <Breadcrumbs crumbs={[{ name: 'Services', href: '/services' }]} />
            <div className="section-badge mt-6">
              <Zap className="w-4 h-4" />
              Full-Spectrum Technology Services
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-black text-slate-100 mt-4 mb-6 leading-[1.08]">
              Our <span className="gradient-text">Services</span>
            </h1>
            <p className="text-xl text-slate-400 leading-relaxed max-w-2xl">
              From enterprise web platforms to autonomous AI agents and factory-floor automation — Abstriq delivers end-to-end technology services that move businesses from vision to production at speed.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── SERVICE CARDS ────────────────────────────────────────── */}
      <section className="section-padding" style={{ background: '#08080F' }}>
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {SERVICES.map((svc, i) => {
              const Icon = svc.icon;
              return (
                <motion.div
                  key={svc.slug}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-60px' }}
                  variants={fadeUp}
                  className={`glass-card p-5 sm:p-8 border ${svc.border} flex flex-col gap-4 sm:gap-6 card-hover gradient-border-animated`}
                >
                  <div className="flex items-start gap-5">
                    <div className={`w-14 h-14 rounded-2xl ${svc.color} flex items-center justify-center shrink-0`}>
                      <Icon className="w-7 h-7" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-display font-bold text-slate-100 mb-2">{svc.name}</h2>
                      <p className="text-slate-400 leading-relaxed text-[0.95rem]">{svc.description}</p>
                    </div>
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {svc.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-slate-300">
                        <CheckCircle className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/services/${svc.slug}`}
                    className="cta-primary self-start text-sm"
                  >
                    Explore {svc.name} <ArrowRight className="w-4 h-4" />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── WHY ONE PARTNER ──────────────────────────────────────── */}
      <section className="section-padding" style={{ background: '#0C0C1A' }}>
        <div className="section-container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center max-w-2xl mx-auto mb-14"
          >
            <div className="section-badge">
              <Shield className="w-4 h-4" />
              The Integrated Advantage
            </div>
            <h2 className="text-4xl font-display font-black text-slate-100 mt-4 mb-4">
              Why One Partner <span className="gradient-text">for Everything?</span>
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed">
              Vendor fragmentation is a silent project killer. Misaligned APIs, competing priorities, and accountability gaps between agencies cost companies millions in rework annually. Abstriq eliminates that risk.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WHY_BENEFITS.map((b, i) => {
              const Icon = b.icon;
              return (
                <motion.div
                  key={b.title}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  className="glass-card p-5 sm:p-8"
                >
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-orange-500/15 flex items-center justify-center mb-4 sm:mb-5">
                    <Icon className="w-6 h-6 text-orange-500" />
                  </div>
                  <h3 className="text-xl font-display font-bold text-slate-100 mb-3">{b.title}</h3>
                  <p className="text-slate-400 leading-relaxed text-sm">{b.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── TECHNOLOGY STACK ─────────────────────────────────────── */}
      <section className="section-padding" style={{ background: '#08080F' }}>
        <div className="section-container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center max-w-xl mx-auto mb-14"
          >
            <div className="section-badge">
              <Layers className="w-4 h-4" />
              Technology Arsenal
            </div>
            <h2 className="text-4xl font-display font-black text-slate-100 mt-4">
              Our <span className="gradient-text">Technology Stack</span>
            </h2>
          </motion.div>
          <div className="space-y-8">
            {TECH_STACK.map((group, i) => (
              <motion.div
                key={group.category}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="flex flex-wrap items-center gap-4"
              >
                <span className="text-sm font-semibold text-slate-500 w-28 shrink-0">{group.category}</span>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold border ${group.color}`}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}
