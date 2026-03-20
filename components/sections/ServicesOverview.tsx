'use client';

import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  Globe, Smartphone, Brain, Factory, ShoppingCart, BarChart3,
  ArrowRight, FileText, Zap, ShoppingBag, Monitor, Layers,
  Code, LayoutDashboard, RefreshCw, Database, Cpu, Wifi,
  MessageSquare, Workflow, Lightbulb, Cog, Network, GitBranch,
  ClipboardList, Activity, Wrench, Store, CreditCard, Package,
  TrendingUp, Users, Building, Settings, GitMerge, BarChart,
} from 'lucide-react';

const SERVICES = [
  {
    icon: Globe,
    name: 'Web Development',
    slug: 'web-development',
    description: 'Comprehensive web solutions for modern businesses',
    accentColor: 'text-blue-400',
    accentBg: 'bg-blue-500/15',
    accentBgHover: 'group-hover:bg-blue-500',
    accentBorder: 'hover:border-blue-500/30',
    topBar: 'from-blue-400 to-cyan-400',
    glow: 'hover:shadow-blue-500/15',
    subServices: [
      { icon: FileText, label: 'Static Web Applications' },
      { icon: Zap, label: 'Dynamic Web Applications' },
      { icon: ShoppingBag, label: 'E-Commerce Web Applications' },
      { icon: Layers, label: 'Content Management Systems' },
      { icon: Monitor, label: 'Custom Softwares' },
      { icon: Globe, label: 'Progressive Web Applications' },
      { icon: LayoutDashboard, label: 'Single Page Applications' },
      { icon: Building, label: 'Enterprise Web Applications' },
      { icon: Code, label: 'CRM / ERP / LMS Development' },
      { icon: Database, label: 'Data driven Web Applications' },
    ],
  },
  {
    icon: Smartphone,
    name: 'Mobile App Development',
    slug: 'app-development',
    description: 'Native and cross-platform mobile solutions',
    accentColor: 'text-purple-400',
    accentBg: 'bg-purple-500/15',
    accentBgHover: 'group-hover:bg-purple-500',
    accentBorder: 'hover:border-purple-500/30',
    topBar: 'from-violet-400 to-purple-500',
    glow: 'hover:shadow-purple-500/15',
    subServices: [
      { icon: Smartphone, label: 'Native Android App (Kotlin)' },
      { icon: Smartphone, label: 'Native iOS App (Swift)' },
      { icon: Layers, label: 'Cross-Platform App (Flutter)' },
      { icon: Globe, label: 'Hybrid App (React Native)' },
      { icon: Monitor, label: 'Desktop App (Electron)' },
      { icon: Zap, label: 'Web-to-App (PWA & TWA)' },
      { icon: Brain, label: 'AI / ML-Based App' },
      { icon: Cpu, label: 'Game App (Unity, Unreal)' },
      { icon: Activity, label: 'Real-Time App (Socket.io)' },
      { icon: Wifi, label: 'IoT App (MQTT, BLE, Zigbee)' },
    ],
  },
  {
    icon: Brain,
    name: 'Agentic AI Solutions',
    slug: 'agentic-ai-solutions',
    description: 'Intelligent AI agents and automation systems',
    accentColor: 'text-orange-400',
    accentBg: 'bg-orange-500/15',
    accentBgHover: 'group-hover:bg-orange-500',
    accentBorder: 'hover:border-orange-500/30',
    topBar: 'from-orange-400 to-red-500',
    glow: 'hover:shadow-orange-500/15',
    subServices: [
      { icon: Users, label: 'Personal AI Assistants' },
      { icon: Building, label: 'Enterprise AI Agents' },
      { icon: MessageSquare, label: 'Chat & Voice Agents' },
      { icon: Workflow, label: 'Autonomous Workflow Agents' },
      { icon: Layers, label: 'Multi-Agent Systems' },
      { icon: Database, label: 'Knowledge & Research Agents' },
      { icon: ShoppingBag, label: 'E-commerce & Retail AI Agents' },
      { icon: TrendingUp, label: 'Finance & FinTech AI Agents' },
      { icon: Activity, label: 'Healthcare & MedTech Agents' },
      { icon: Lightbulb, label: 'Education & Learning Agents' },
    ],
  },
  {
    icon: Factory,
    name: 'Industrial Automation',
    slug: 'industrial-automation',
    description: 'Smart automation systems for modern industries',
    accentColor: 'text-teal-400',
    accentBg: 'bg-teal-500/15',
    accentBgHover: 'group-hover:bg-teal-500',
    accentBorder: 'hover:border-teal-500/30',
    topBar: 'from-slate-400 to-teal-500',
    glow: 'hover:shadow-teal-500/15',
    subServices: [
      { icon: Settings, label: 'Process Automation Systems' },
      { icon: Factory, label: 'Factory Automation' },
      { icon: Cog, label: 'Mechatronics Automation' },
      { icon: Cpu, label: 'PLC / DCS Control Systems' },
      { icon: Building, label: 'Building Automation Systems' },
      { icon: Wifi, label: 'Industrial IoT' },
      { icon: BarChart, label: 'Industrial Data Analytics' },
      { icon: Wrench, label: 'Asset Management Automation' },
      { icon: Layers, label: 'Environmental Automation' },
      { icon: Zap, label: 'Energy & Utility Automation' },
    ],
  },
  {
    icon: ShoppingCart,
    name: 'E-commerce Development',
    slug: 'ecommerce-development',
    description: 'Complete online store solutions that convert',
    accentColor: 'text-rose-400',
    accentBg: 'bg-rose-500/15',
    accentBgHover: 'group-hover:bg-rose-500',
    accentBorder: 'hover:border-rose-500/30',
    topBar: 'from-pink-400 to-rose-500',
    glow: 'hover:shadow-rose-500/15',
    subServices: [
      { icon: Store, label: 'Custom E-commerce Platforms' },
      { icon: ShoppingCart, label: 'Shopify Development' },
      { icon: Globe, label: 'WooCommerce Development' },
      { icon: Building, label: 'Magento / Adobe Commerce' },
      { icon: Layers, label: 'Headless Commerce' },
      { icon: CreditCard, label: 'Payment Gateway Integration' },
      { icon: Smartphone, label: 'E-commerce Mobile Apps' },
      { icon: TrendingUp, label: 'E-commerce SEO & CRO' },
      { icon: Package, label: 'Inventory Management Systems' },
      { icon: RefreshCw, label: 'Marketplace Integrations' },
    ],
  },
  {
    icon: BarChart3,
    name: 'CRM/ERP Development',
    slug: 'crm-erp-development',
    description: 'Enterprise resource and relationship management',
    accentColor: 'text-indigo-400',
    accentBg: 'bg-indigo-500/15',
    accentBgHover: 'group-hover:bg-indigo-500',
    accentBorder: 'hover:border-indigo-500/30',
    topBar: 'from-indigo-400 to-blue-500',
    glow: 'hover:shadow-indigo-500/15',
    subServices: [
      { icon: Users, label: 'Custom CRM Development' },
      { icon: Building, label: 'Custom ERP Development' },
      { icon: Settings, label: 'Salesforce Customization' },
      { icon: Database, label: 'SAP Implementation' },
      { icon: Cog, label: 'Odoo Implementation' },
      { icon: Network, label: 'HubSpot Integration' },
      { icon: BarChart3, label: 'Microsoft Dynamics 365' },
      { icon: GitMerge, label: 'Data Migration & Integration' },
      { icon: GitBranch, label: 'Workflow Automation' },
      { icon: ClipboardList, label: 'Reporting & Analytics Dashboards' },
    ],
  },
];

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const cardVariant = {
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function ServicesOverview() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      ref={ref}
      className="section-padding relative overflow-hidden"
      style={{ background: '#0C0C1A' }}
      aria-labelledby="services-heading"
    >
      {/* Background texture */}
      <div className="absolute inset-0 bg-dot-grid opacity-40" />
      <div className="absolute top-0 right-0 w-96 h-96 gradient-orb gradient-orb-blue opacity-20" />
      <div className="absolute bottom-0 left-0 w-80 h-80 gradient-orb gradient-orb-orange opacity-15" />

      <div className="section-container relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="section-badge mb-4">What We Do</div>
          <h2 id="services-heading" className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-slate-100 mb-4">
            Full-Spectrum Technology
            <span className="block gradient-text">Services & Solutions</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            From concept to deployment — enterprise-grade technology solutions
            across six core practice areas, all under one roof.
          </p>
        </motion.div>

        {/* Services grid */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {SERVICES.map((service) => (
            <motion.div
              key={service.slug}
              variants={cardVariant}
              className={`relative flex flex-col rounded-2xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-sm overflow-hidden group cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:border-white/[0.15] hover:shadow-2xl ${service.glow}`}
            >
              {/* Coloured top accent bar */}
              <div className={`h-0.5 w-full bg-gradient-to-r ${service.topBar} opacity-60 group-hover:opacity-100 transition-opacity`} />

              {/* Card body */}
              <div className="flex flex-col flex-1 p-6 relative">
                {/* Watermark icon */}
                <div className="absolute bottom-4 right-4 opacity-[0.04] group-hover:opacity-[0.08] transition-opacity duration-300 pointer-events-none">
                  <service.icon className="w-24 h-24" />
                </div>

                {/* Icon + title */}
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className={`w-12 h-12 rounded-2xl ${service.accentBg} flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 ${service.accentBgHover} group-hover:text-white`}
                  >
                    <service.icon className={`w-6 h-6 ${service.accentColor} group-hover:text-white transition-colors`} />
                  </div>
                  <h3 className="font-display font-bold text-slate-200 text-base leading-snug group-hover:text-white transition-colors">
                    {service.name}
                  </h3>
                </div>

                {/* Description */}
                <p className="text-sm text-slate-500 mb-4 leading-relaxed">{service.description}</p>

                {/* Sub-services list */}
                <ul className="flex-1 space-y-1.5 mb-5">
                  {service.subServices.map(({ icon: Icon, label }) => (
                    <li key={label} className="flex items-center gap-2 text-sm text-slate-500 group-hover:text-slate-400 transition-colors duration-200">
                      <Icon className={`w-3.5 h-3.5 ${service.accentColor} shrink-0`} />
                      <span>{label}</span>
                    </li>
                  ))}
                </ul>

                {/* Know more */}
                <Link
                  href={`/services/${service.slug}`}
                  className={`mt-auto inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl border border-white/[0.08] text-sm font-semibold text-slate-400 hover:text-white hover:border-white/20 hover:bg-white/[0.06] transition-all duration-200`}
                >
                  Know more
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <div className="text-center mt-10">
          <Link href="/services" className="cta-secondary inline-flex">
            View All Services <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
