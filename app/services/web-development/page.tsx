'use client';

import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import {
  Globe, Code2, Layers, Zap, Shield, Search, Smartphone, BarChart3,
  ChevronDown, CheckCircle2, ArrowRight, Monitor, Database, Cloud,
  TestTube, Palette, Server, Star, Brain, Factory, ShoppingCart,
} from 'lucide-react';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import CTABand from '@/components/sections/CTABand';

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="glass-card overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-left"
        aria-expanded={open}
      >
        <span className="font-display font-semibold text-slate-100 pr-4 text-sm sm:text-base">{q}</span>
        <ChevronDown
          className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-300 ${open ? 'rotate-180 text-orange-500' : ''}`}
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 border-t border-white/[0.06]">
              <p className="text-slate-400 text-sm leading-relaxed pt-3">{a}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const whatWeBuild = [
  {
    icon: Monitor,
    title: 'Corporate & Business Websites',
    desc: 'Professional web presences that convert visitors into clients with clear messaging and strategic CTAs.',
    features: ['Brand-aligned design', 'Lead generation forms', 'Multi-language support'],
  },
  {
    icon: Layers,
    title: 'SaaS Platforms & Web Apps',
    desc: 'Full-featured web applications with user auth, dashboards, billing, and scalable cloud architecture.',
    features: ['Role-based access control', 'Subscription & billing flows', 'Real-time data sync'],
  },
  {
    icon: Smartphone,
    title: 'Progressive Web Apps',
    desc: 'App-like experiences in the browser — offline support, push notifications, and home screen installation.',
    features: ['Offline-first architecture', 'Push notifications', 'Native-like performance'],
  },
  {
    icon: Zap,
    title: 'Landing Pages & Marketing Sites',
    desc: 'High-converting landing pages built for campaigns, product launches, and demand generation.',
    features: ['A/B testing ready', 'Lighthouse 95+ scores', 'Analytics integration'],
  },
  {
    icon: BarChart3,
    title: 'Portal & Dashboard Development',
    desc: 'Data-rich internal portals and analytics dashboards for enterprise teams and customer-facing products.',
    features: ['Interactive data viz', 'CSV / PDF exports', 'Customizable widgets'],
  },
  {
    icon: Database,
    title: 'API Development & Integration',
    desc: 'RESTful and GraphQL APIs with auto-generated docs, rate limiting, and third-party integration layers.',
    features: ['OpenAPI documentation', 'Webhook support', 'Rate limiting & auth'],
  },
  {
    icon: Code2,
    title: 'Website Redesign & Migration',
    desc: 'Performance-focused redesigns that retain SEO equity while modernising outdated codebases.',
    features: ['301 redirect mapping', 'Performance benchmarking', 'Zero-downtime deployment'],
  },
  {
    icon: Globe,
    title: 'Headless CMS & JAMstack',
    desc: 'Decoupled architectures using Sanity, Contentful, or Strapi with Next.js for blazing-fast delivery.',
    features: ['CDN-cached pages', 'Visual content editing', 'ISR & SSG support'],
  },
];

const techStack = [
  {
    label: 'Frontend',
    icon: Monitor,
    items: ['React 19', 'Next.js 15', 'Vue 3 / Nuxt', 'Angular 17', 'Svelte 5', 'Astro'],
  },
  {
    label: 'CSS & UI',
    icon: Palette,
    items: ['Tailwind CSS', 'Styled Components', 'Radix UI', 'shadcn/ui', 'Framer Motion'],
  },
  {
    label: 'Backend',
    icon: Server,
    items: ['Node.js / Express', 'NestJS', 'FastAPI', 'Laravel', 'Ruby on Rails', 'Go (Fiber)'],
  },
  {
    label: 'CMS',
    icon: Layers,
    items: ['Sanity', 'Contentful', 'Strapi', 'WordPress', 'Payload CMS'],
  },
  {
    label: 'Hosting',
    icon: Cloud,
    items: ['Vercel', 'Netlify', 'AWS (ECS/Lambda)', 'Cloudflare Pages', 'Railway'],
  },
  {
    label: 'Testing',
    icon: TestTube,
    items: ['Jest', 'Vitest', 'Cypress', 'Playwright', 'Storybook'],
  },
];

const processSteps = [
  {
    num: '01',
    title: 'Requirement Analysis',
    detail:
      'We begin with structured discovery sessions to understand your business goals, target audience, and technical constraints. Our team produces a detailed requirements document covering functional specs, user personas, and success metrics. This phase typically takes 3–5 business days and forms the contract baseline for the engagement.',
  },
  {
    num: '02',
    title: 'Information Architecture & Wireframing',
    detail:
      'We map out sitemap, navigation flows, and content hierarchy using tools like FigJam and Miro. Low-fidelity wireframes are presented for each key page type. User flow diagrams ensure every conversion path is intentional and friction-free before a single line of code is written.',
  },
  {
    num: '03',
    title: 'UI/UX Design',
    detail:
      'High-fidelity Figma prototypes are crafted with your brand guidelines, design tokens, and a component library. We include responsive breakpoints (mobile, tablet, desktop), micro-interaction specs, and accessibility annotations. Design reviews include up to 3 iteration rounds.',
  },
  {
    num: '04',
    title: 'Development',
    detail:
      'Agile sprints of 1–2 weeks deliver working increments you can review. We follow atomic commit practices, code review via pull requests, and maintain a staging environment that mirrors production. TypeScript strict mode, ESLint, and Prettier enforce code quality throughout.',
  },
  {
    num: '05',
    title: 'QA & Testing',
    detail:
      'Automated test suites cover unit, integration, and end-to-end scenarios. Manual QA covers cross-browser compatibility (Chrome, Firefox, Safari, Edge), device testing on iOS/Android, screen reader checks, and Lighthouse performance audits — targeting scores above 90 across all categories.',
  },
  {
    num: '06',
    title: 'Deployment & Support',
    detail:
      'CI/CD pipelines via GitHub Actions deploy to staging and production with zero-downtime strategies (blue-green or canary). Post-launch, we monitor error rates, Core Web Vitals, and uptime. All projects include a 30-day warranty period and optional ongoing maintenance plans.',
  },
];

const qualityStandards = [
  { icon: Star, title: 'Lighthouse 90+', desc: 'Performance, accessibility, best practices, and SEO scores above 90 on every page.' },
  { icon: Zap, title: 'Core Web Vitals', desc: 'LCP under 2.5 s, INP under 200 ms, and CLS below 0.1 on all key pages.' },
  { icon: Shield, title: 'WCAG 2.1 AA', desc: 'Accessible to users with disabilities — colour contrast, ARIA labels, keyboard nav.' },
  { icon: Globe, title: '99.9% Uptime SLA', desc: 'Redundant infrastructure and automated health checks with on-call alerting.' },
  { icon: Search, title: 'SEO-Optimised', desc: 'Semantic HTML, structured data, canonical tags, and meta generation built in.' },
  { icon: Smartphone, title: 'Mobile-First', desc: 'Designed and tested on smallest screens first; fluid layout scales up gracefully.' },
];

const faqs = [
  {
    q: 'How long does a typical website project take?',
    a: 'Timelines vary by scope. A marketing website takes 4–6 weeks; a full SaaS platform can take 12–20 weeks. We provide a detailed project timeline during the scoping phase so you have a predictable delivery schedule.',
  },
  {
    q: 'Which CMS do you recommend?',
    a: "For content-heavy sites with a non-technical team, we typically recommend Sanity or Contentful for their excellent editing experience. For smaller budgets, Strapi (self-hosted) or WordPress works well. We match the CMS to your team's workflow, not to our preferred tooling.",
  },
  {
    q: 'Do you provide ongoing maintenance after launch?',
    a: 'Yes. We offer tiered maintenance plans starting at a basic package (security patches, dependency updates, uptime monitoring) up to a full retainer that includes new feature development, performance tuning, and priority support.',
  },
  {
    q: 'How do you handle SEO in your builds?',
    a: 'SEO is baked into the architecture: semantic HTML5 elements, server-side rendering for crawlability, dynamic meta tags, JSON-LD structured data, sitemap.xml generation, and image optimisation with descriptive alt text. We also set up Google Search Console and Analytics during handover.',
  },
  {
    q: "What's your pricing model?",
    a: 'We offer fixed-price contracts for well-defined scopes, and time-and-materials engagements for projects where requirements evolve. Both models include milestone-based billing so you never pay for work that hasn\'t been delivered.',
  },
  {
    q: 'Can you redesign our existing website without losing SEO rankings?',
    a: 'Absolutely. Our migration process includes a full URL audit, 301 redirect mapping, pre- and post-launch crawl comparisons, and monitoring of keyword rankings for 60 days post-launch. We have a strong track record of maintaining or improving rankings through redesigns.',
  },
  {
    q: 'Do you build custom web applications beyond marketing sites?',
    a: 'Yes. SaaS dashboards, internal tools, customer portals, marketplace platforms — we have shipped over 80 production web applications across industries. We are a full-stack team capable of architecting multi-tenant systems, real-time features, and complex data pipelines.',
  },
  {
    q: 'How do you ensure the security of the websites you build?',
    a: 'We follow OWASP Top 10 mitigation practices, enforce HTTPS everywhere, implement CSP headers, conduct dependency vulnerability scanning with Snyk, and use parameterised queries to prevent SQL injection. Sensitive projects also receive a third-party penetration test before launch.',
  },
  {
    q: 'Will my website be mobile-responsive?',
    a: 'Every project we deliver is mobile-first by default. We design from the smallest breakpoint upward, test on real iOS and Android devices, and include touch-friendly UI elements. Responsive design is not an add-on — it is part of our standard delivery.',
  },
  {
    q: 'Do you offer hosting and cloud infrastructure management?',
    a: 'Yes. We can provision, configure, and manage cloud infrastructure on Vercel, AWS, or Cloudflare on your behalf. This includes environment variables management, CDN configuration, SSL certificate renewal, and monitoring via Datadog or similar observability platforms.',
  },
];

const relatedServices = [
  { name: 'App Development', slug: 'app-development', icon: Smartphone, desc: 'iOS, Android & cross-platform mobile apps' },
  { name: 'Agentic AI', slug: 'agentic-ai-solutions', icon: Brain, desc: 'LLM agents, RAG systems & AI automation' },
  { name: 'Industrial Automation', slug: 'industrial-automation', icon: Factory, desc: 'PLC, SCADA, IoT & Industry 4.0' },
  { name: 'E-commerce', slug: 'ecommerce-development', icon: ShoppingCart, desc: 'Shopify, headless commerce & CRO' },
  { name: 'CRM & ERP', slug: 'crm-erp-development', icon: BarChart3, desc: 'Salesforce, Odoo & custom systems' },
];

export default function WebDevelopmentPage() {
  const heroRef = useRef<HTMLElement>(null);
  const overviewRef = useRef<HTMLElement>(null);
  const buildRef = useRef<HTMLElement>(null);
  const stackRef = useRef<HTMLElement>(null);
  const processRef = useRef<HTMLElement>(null);
  const qualityRef = useRef<HTMLElement>(null);
  const faqRef = useRef<HTMLElement>(null);
  const relatedRef = useRef<HTMLElement>(null);

  const overviewInView = useInView(overviewRef, { once: true, margin: '-80px' });
  const buildInView = useInView(buildRef, { once: true, margin: '-80px' });
  const stackInView = useInView(stackRef, { once: true, margin: '-80px' });
  const processInView = useInView(processRef, { once: true, margin: '-80px' });
  const qualityInView = useInView(qualityRef, { once: true, margin: '-80px' });
  const faqInView = useInView(faqRef, { once: true, margin: '-80px' });
  const relatedInView = useInView(relatedRef, { once: true, margin: '-80px' });

  const [openStep, setOpenStep] = useState<number | null>(0);

  return (
    <main>
      {/* ── HERO ── */}
      <section
        ref={heroRef}
        className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24"
        style={{ background: 'linear-gradient(135deg, #08080F 0%, #0C0C1A 50%, #08080F 100%)' }}
      >
        <div className="absolute inset-0 bg-dot-grid opacity-50" />
        <div className="absolute -top-24 -right-24 w-[500px] h-[500px] rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-[400px] h-[400px] rounded-full bg-orange-500/10 blur-3xl pointer-events-none" />

        <div className="section-container relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mb-8">
            <Breadcrumbs crumbs={[{ name: 'Services', href: '/services' }, { name: 'Web Development', href: '/services/web-development' }]} />
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
                <span className="section-badge mb-5"><Globe className="w-4 h-4" /> Web Development Services</span>
              </motion.div>
              <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-black text-slate-100 mb-5 leading-tight">
                Web Development{' '}<span className="gradient-text">That Performs</span>
              </motion.h1>
              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}
                className="text-lg text-slate-400 mb-8 leading-relaxed">
                From pixel-perfect marketing sites to enterprise SaaS platforms, we engineer web experiences that load fast,
                rank high, and convert visitors into customers — using modern full-stack TypeScript, React, and cloud-native architectures.
              </motion.p>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }}
                className="flex flex-col sm:flex-row gap-4 mb-10">
                <Link href="/contact" className="cta-primary">Start Your Web Project <ArrowRight className="w-4 h-4" /></Link>
                <Link href="/case-studies" className="cta-secondary">View Case Studies <ArrowRight className="w-4 h-4" /></Link>
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.55 }}
                className="flex flex-wrap gap-8 pt-6 border-t border-white/[0.06]">
                {[{ value: '200+', label: 'Projects Shipped' }, { value: '93', label: 'Avg Lighthouse Score' }, { value: '91%', label: 'Client Retention' }, { value: '7+', label: 'Years Experience' }].map((m) => (
                  <div key={m.label}>
                    <div className="text-2xl font-display font-black gradient-text">{m.value}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{m.label}</div>
                  </div>
                ))}
              </motion.div>
            </div>

            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.3 }}
              className="relative hidden lg:flex items-center justify-center h-72">
              <div className="absolute inset-0 border-2 border-dashed border-blue-500/20 rounded-full scale-90 opacity-70" />
              <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="w-32 h-32 rounded-3xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-2xl shadow-blue-500/20 z-10">
                <Globe className="w-16 h-16 text-white" />
              </motion.div>
              <motion.div animate={{ y: [0, -7, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0 }}
                className="absolute top-0 right-8 glass-card px-4 py-3 text-center shadow-lg">
                <div className="text-xl font-black gradient-text">200+</div>
                <div className="text-xs text-slate-500 font-medium">Projects</div>
              </motion.div>
              <motion.div animate={{ y: [0, -7, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
                className="absolute top-4 left-0 glass-card px-4 py-3 text-center shadow-lg">
                <div className="text-xl font-black gradient-text">93</div>
                <div className="text-xs text-slate-500 font-medium">Lighthouse</div>
              </motion.div>
              <motion.div animate={{ y: [0, -7, 0] }} transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 1.4 }}
                className="absolute bottom-4 right-4 glass-card px-4 py-3 text-center shadow-lg">
                <div className="text-xl font-black gradient-text">91%</div>
                <div className="text-xs text-slate-500 font-medium">Retention</div>
              </motion.div>
              <motion.div animate={{ y: [0, -7, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
                className="absolute bottom-8 left-4 glass-card px-4 py-3 text-center shadow-lg">
                <div className="text-xl font-black gradient-text">7+</div>
                <div className="text-xs text-slate-500 font-medium">Years Exp.</div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── CLIENT OUTCOMES ── */}
      <section className="py-10 bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700">
        <div className="section-container">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-white text-center">
            {[
              { value: '3.4%', label: 'Avg Conversion Rate Achieved', sub: 'up from 1.9% baseline' },
              { value: '68k', label: 'Concurrent Users Handled', sub: 'zero downtime on sale day' },
              { value: '3×', label: 'Feature Velocity Increase', sub: 'post-design system delivery' },
              { value: '14 wk', label: 'Fastest Full Platform Launch', sub: 'MVP to production' },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-3xl sm:text-4xl font-display font-black mb-1">{s.value}</div>
                <div className="text-sm font-semibold text-blue-100 mb-0.5">{s.label}</div>
                <div className="text-xs text-blue-200/70">{s.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── OVERVIEW ── */}
      <section ref={overviewRef} className="section-padding" style={{ background: '#08080F' }}>
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={overviewInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <span className="section-badge mb-4">
                <Code2 className="w-4 h-4" /> Our Approach
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-100 mb-6">
                Engineering-First Web Development
              </h2>
              <div className="space-y-4 text-slate-400 leading-relaxed">
                <p>
                  At Abstriq, we treat web development as a product-engineering discipline, not a design handoff exercise.
                  Every project begins with thorough requirements analysis, moves through structured design and architecture
                  phases, and is delivered with automated test coverage, CI/CD pipelines, and production monitoring in place
                  from day one.
                </p>
                <p>
                  We build on a component-based architecture — whether React, Vue, or Svelte — that lets your product scale
                  without accumulating technical debt. Design systems and shared UI libraries mean your codebase stays
                  consistent as your team and feature set grow.
                </p>
                <p>
                  Performance is never an afterthought. Our builds target Lighthouse scores above 90 across all categories,
                  implement server-side rendering or static generation where appropriate, and use aggressive image and
                  bundle optimisation to achieve sub-2-second LCP on real mobile connections.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={overviewInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <h3 className="text-lg font-display font-bold text-slate-200 mb-5">Technologies We Master</h3>
              <div className="flex flex-wrap gap-2">
                {[
                  'React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'NestJS',
                  'PostgreSQL', 'MongoDB', 'Redis', 'GraphQL', 'tRPC', 'Prisma',
                  'Docker', 'AWS', 'Vercel', 'Cloudflare', 'GitHub Actions', 'Playwright',
                ].map((tech) => (
                  <span key={tech} className="tech-badge">{tech}</span>
                ))}
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4">
                {[
                  { label: 'Projects Shipped', value: '200+' },
                  { label: 'Avg Lighthouse Score', value: '93' },
                  { label: 'Client Retention', value: '91%' },
                  { label: 'Years of Experience', value: '7+' },
                ].map((stat) => (
                  <div key={stat.label} className="glass-card p-4 text-center">
                    <div className="text-2xl font-display font-black gradient-text">{stat.value}</div>
                    <div className="text-xs text-slate-500 mt-1 font-medium">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── WHAT WE BUILD ── */}
      <section ref={buildRef} className="section-padding" style={{ background: '#0C0C1A' }}>
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={buildInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="section-badge mb-4">
              <Layers className="w-4 h-4" /> What We Build
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-100 mb-4">
              Every Type of Web Product
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              Whether you need a simple landing page or a complex multi-tenant SaaS platform, our full-stack team has the
              depth to deliver it.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {whatWeBuild.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                animate={buildInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="glass-card card-hover gradient-border-animated p-6"
              >
                <div className="service-icon mb-4">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-slate-100 mb-2 text-sm sm:text-base">{item.title}</h3>
                <p className="text-slate-500 text-xs leading-relaxed mb-4">{item.desc}</p>
                <ul className="space-y-1">
                  {item.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-xs text-slate-400">
                      <CheckCircle2 className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TECH STACK ── */}
      <section ref={stackRef} className="section-padding" style={{ background: '#08080F' }}>
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={stackInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="section-badge mb-4">
              <Code2 className="w-4 h-4" /> Technology Stack
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-100 mb-4">
              Modern, Battle-Tested Tools
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              We stay on the leading edge of the web ecosystem while choosing stable, well-supported tools for production
              systems.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {techStack.map((group, i) => (
              <motion.div
                key={group.label}
                initial={{ opacity: 0, y: 30 }}
                animate={stackInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card p-6"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="service-icon">
                    <group.icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-slate-100">{group.label}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span key={item} className="tech-badge text-xs">{item}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section ref={processRef} className="section-padding" style={{ background: '#0C0C1A' }}>
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={processInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="section-badge mb-4">
              <Zap className="w-4 h-4" /> How We Work
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-100 mb-4">
              Our Development Process
            </h2>
            <p className="text-slate-500 max-w-xl mx-auto">
              Six structured phases that take you from idea to a live, monitored production website.
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-3">
            {processSteps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                animate={processInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="glass-card overflow-hidden"
              >
                <button
                  onClick={() => setOpenStep(openStep === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left"
                  aria-expanded={openStep === i}
                >
                  <div className="flex items-center gap-4">
                    <span className="text-2xl font-display font-black gradient-text">{step.num}</span>
                    <span className="font-display font-bold text-slate-100">{step.title}</span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-300 ${openStep === i ? 'rotate-180 text-orange-500' : ''}`}
                  />
                </button>
                <AnimatePresence>
                  {openStep === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 border-t border-white/[0.06]">
                        <p className="text-slate-400 text-sm leading-relaxed pt-3">{step.detail}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── QUALITY STANDARDS ── */}
      <section ref={qualityRef} className="section-padding" style={{ background: '#08080F' }}>
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={qualityInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="section-badge mb-4">
              <Shield className="w-4 h-4" /> Quality Standards
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-100 mb-4">
              Our Non-Negotiable Benchmarks
            </h2>
            <p className="text-slate-500 max-w-xl mx-auto">
              Every site we ship is measured against these standards before it goes live.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {qualityStandards.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                animate={qualityInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card card-hover p-6"
              >
                <div className="service-icon mb-4">
                  <item.icon className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-slate-100 mb-2">{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section ref={faqRef} className="section-padding" style={{ background: '#0C0C1A' }}>
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={faqInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="section-badge mb-4">
              <Globe className="w-4 h-4" /> FAQ
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-100 mb-4">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-3">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={faqInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <FAQItem q={faq.q} a={faq.a} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── RELATED SERVICES ── */}
      <section ref={relatedRef} className="section-padding" style={{ background: '#08080F' }}>
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={relatedInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <h2 className="text-2xl sm:text-3xl font-display font-black text-slate-100 mb-3">Related Services</h2>
            <p className="text-slate-500">Explore more of what Abstriq offers</p>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-4">
            {relatedServices.map((svc, i) => (
              <motion.div
                key={svc.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={relatedInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <Link
                  href={`/services/${svc.slug}`}
                  className="glass-card card-hover flex items-center gap-3 px-5 py-4 min-w-[200px]"
                >
                  <div className="service-icon w-10 h-10">
                    <svc.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-display font-bold text-slate-100 text-sm">{svc.name}</div>
                    <div className="text-xs text-slate-500">{svc.desc}</div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BAND ── */}
      <CTABand
        title="Let's Build Your Next Website"
        subtitle="From concept to deployment — we engineer web experiences your customers will love and your team can maintain."
        primaryText="Start Your Project"
        primaryHref="/contact"
        secondaryText="See Our Work"
        secondaryHref="/case-studies"
      />
    </main>
  );
}
